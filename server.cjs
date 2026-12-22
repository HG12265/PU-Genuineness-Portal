const http = require("http"),
  crypto = require("crypto"),
  fs = require("fs"),
  mysql = require("mysql2/promise"),
  pdf = require("./pdf.cjs");
const env = process.env,
  port = Number(env.PORT || 4173),
  origin = env.PUBLIC_URL || "http://127.0.0.1:" + port;
const pool = mysql.createPool({
  host: env.DB_HOST || "127.0.0.1",
  port: +env.DB_PORT || 3306,
  user: env.DB_USER,
  password: env.DB_PASSWORD,
  database: env.DB_NAME || "pu_preview",
  charset: "utf8mb4",
  maxIdle: 2,
  connectionLimit: 8,
});
const token = (n = 16) => crypto.randomBytes(n).toString("hex"),
  hash = (b) => crypto.createHash("sha256").update(b).digest("hex");
function check(ok, msg = "Please check your details.", code = 400) {
  if (!ok) throw Object.assign(Error(msg), { codeNum: code });
}
function str(s, n = 80) {
  check(
    typeof s === "string" &&
      s.trim() &&
      s.length <= n &&
      !/[\x00-\x1f]/.test(s),
  );
  return s.trim();
}
async function pw(s, salt = token()) {
  check(
    typeof s === "string" && s.length >= 10 && s.length <= 128,
    "Password must have 10 to 128 characters.",
  );
  return (
    salt +
    ":" +
    (await require("util").promisify(crypto.scrypt)(s, salt, 48)).toString(
      "hex",
    )
  );
}
let tries = new Map();
const query = async (c, s, ...v) => (await c.execute(s, v))[0];
async function setup() {
  for (let s of fs.readFileSync("schema.sql", "utf8").split(";"))
    if (s.trim()) await pool.query(s);
  let c = await pool.getConnection();
  try {
    await c.beginTransaction();
    if (!(await query(c, "SELECT id FROM users LIMIT 1")).length) {
      let logins = [];
      for (let [role, name] of [
        ["admin", "Portal Administrator"],
        ["staff", "Verification Officer"],
        ["student", "Ananya Raman"],
      ]) {
        let password = token(7),
          email = role + "@preview.test";
        await query(
          c,
          "INSERT INTO users(role,name,email,password) VALUES(?,?,?,?)",
          role,
          name,
          email,
          await pw(password),
        );
        logins.push(role + "   " + email + "   " + password);
      }
      fs.writeFileSync("local/Logins.txt", logins.join("\r\n"));
      await query(
        c,
        "INSERT INTO fees(title,amount) VALUES ('Degree Certificate',500),('Provisional Certificate',350),('Consolidated Mark Statement',400),('Semester Mark Statement',200)",
      );
    }
    await c.commit();
  } finally {
    c.release();
  }
  if (fs.existsSync("local/Logins.txt"))
    console.log(
      "\nPrivate presentation logins (also in local/Logins.txt)\n" +
        fs.readFileSync("local/Logins.txt", "utf8"),
    );
}
async function route(req, res, c, b, path) {
  const q = (...v) => query(c, ...v),
    one = async (...v) => (await q(...v))[0];
  const sid = hash(
    (req.headers.cookie || "").match(/(?:^|; *)pu=([0-9a-f]+)/)?.[1] || "",
  );
  let u = await one(
    "SELECT id,name,email,role,mobile FROM users JOIN sessions ON users.id=sessions.uid WHERE digest=? AND expires>NOW() AND active=1",
    sid,
  );
  const audit = (code, event, note = "") =>
    q(
      "INSERT INTO events(uid,code,event,note) VALUES(?,?,?,?)",
      u.id,
      code,
      event,
      note,
    );
  const cookie = (t) =>
    res.setHeader(
      "Set-Cookie",
      "pu=" +
        t +
        "; Path=/; HttpOnly; SameSite=Strict; Max-Age=" +
        (t ? 28800 : 0) +
        (origin.startsWith("https:") ? "; Secure" : ""),
    );
  const fees = () => q("SELECT * FROM fees ORDER BY id");
  if (path === "verify") {
    let a = await one(
      "SELECT serial,issued,state,checksum FROM applications WHERE serial=? AND state IN ('Issued','Revoked')",
      str(b.serial, 50),
    );
    check(a, "No matching certificate in this preview registry.", 404);
    return a;
  }
  if (path === "home" && !u) return { fees: await fees() };
  if (["login", "register"].includes(path)) {
    let email = str(b.email, 140).toLowerCase();
    check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email), "Enter a valid email.");
    let key = req.socket.remoteAddress + Math.floor(Date.now() / 60000);
    if (tries.size > 200) tries.clear();
    tries.set(key, (tries.get(key) || 0) + 1);
    check(tries.get(key) < 40, "Try again in a minute.", 429);
    if (path === "register") {
      check(/^[0-9]{10}$/.test(b.mobile), "Enter a ten-digit mobile number.");
      await q(
        "INSERT INTO users(role,name,email,mobile,password) VALUES('student',?,?,?,?)",
        str(b.name),
        email,
        b.mobile,
        await pw(b.password),
      );
      return {};
    }
    u = await one("SELECT * FROM users WHERE email=? AND active=1", email);
    check(
      u && (await pw(b.password, u.password.split(":")[0])) === u.password,
      "Incorrect email or password.",
      401,
    );
    const t = token(32);
    await q("DELETE FROM sessions WHERE digest=? OR expires<NOW()", sid);
    await q(
      "INSERT INTO sessions VALUES(?,?,NOW()+INTERVAL 8 HOUR)",
      hash(t),
      u.id,
    );
    cookie(t);
    await audit(null, "Signed in");
    return {};
  }
  check(u, "Please sign in again.", 401);
  const admin = u.role === "admin",
    student = u.role === "student",
    staff = u.role === "staff";
  const allow = (ok) => check(ok, "Access denied.", 403);
  if (path === "logout") {
    await q("DELETE FROM sessions WHERE digest=?", sid);
    cookie("");
    return {};
  }
  if (path === "password") {
    const old = (await one("SELECT password FROM users WHERE id=?", u.id))
      .password;
    check(
      (await pw(b.old, old.split(":")[0])) === old,
      "Current password is incorrect.",
    );
    await q(
      "UPDATE users SET password=? WHERE id=?",
      await pw(b.password),
      u.id,
    );
    await q("DELETE FROM sessions WHERE uid=? AND digest<>?", u.id, sid);
    await audit(null, "Changed password");
    return {};
  }
  if (path === "home") {
    let apps = await q(
      "SELECT a.code,a.uid,a.academic,a.total,a.state,a.tx,a.created,a.issued,a.serial,a.owner,a.version,u.name,u.email,s.name officer FROM applications a JOIN users u ON a.uid=u.id LEFT JOIN users s ON s.id=a.owner WHERE " +
        (student ? "a.uid=?" : "a.state<>'Payment pending'") +
        " ORDER BY a.created DESC,a.code DESC",
      ...(student ? [u.id] : []),
    );
    return {
      u,
      apps,
      fees: await fees(),
      team: admin
        ? await q("SELECT id,email,name,active FROM users WHERE role='staff'")
        : [],
      logs: admin
        ? await q(
            "SELECT e.*,u.name FROM events e JOIN users u ON e.uid=u.id ORDER BY e.id DESC LIMIT 300",
          )
        : [],
    };
  }
  if (path === "team") {
    allow(admin);
    if (b.id) {
      await q(
        "UPDATE users SET active=1-active WHERE role='staff' AND id=?",
        +b.id,
      );
      await q("DELETE FROM sessions WHERE uid=?", +b.id);
      await q(
        "UPDATE applications SET owner=NULL,state='Submitted',version=version+1 WHERE owner=? AND state='In review'",
        +b.id,
      );
    } else {
      check(/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email));
      await q(
        "INSERT INTO users(role,name,email,password) VALUES('staff',?,?,?)",
        str(b.name),
        str(b.email, 140).toLowerCase(),
        await pw(b.password),
      );
    }
    await audit(null, "Staff access changed", String(b.id || b.email));
    return {};
  }
  if (path === "fee") {
    allow(admin);
    check(Number.isInteger(+b.amount) && +b.amount > 0 && +b.amount <= 100000);
    if (b.id)
      await q(
        "UPDATE fees SET amount=?,active=? WHERE id=?",
        +b.amount,
        +!!b.active,
        +b.id,
      );
    else
      await q(
        "INSERT INTO fees(title,amount) VALUES(?,?)",
        str(b.title, 50),
        +b.amount,
      );
    await audit(
      null,
      "Fee schedule updated",
      String(b.id || b.title) +
        " / INR " +
        b.amount +
        " / " +
        (b.active === false ? "disabled" : "enabled"),
    );
    return {};
  }
  function academic() {
    let data = {};
    for (let k of [
      "name",
      "register",
      "college",
      "programme",
      "passing",
      "purpose",
    ])
      data[k] = str(b.academic?.[k], k === "register" ? 32 : 80);
    check(
      /^\d{4}-(0[1-9]|1[0-2])$/.test(data.passing),
      "Choose a passing month.",
    );
    return JSON.stringify(data);
  }
  function file(d) {
    let bytes = Buffer.from(str(d.data, 7100000), "base64");
    let mime =
      bytes.subarray(0, 5).toString() === "%PDF-"
        ? "application/pdf"
        : bytes.subarray(0, 8).toString("hex") === "89504e470d0a1a0a"
          ? "image/png"
          : bytes.subarray(0, 3).toString("hex") === "ffd8ff"
            ? "image/jpeg"
            : null;
    check(
      mime && bytes.length <= 5242880,
      "Upload a PDF, JPG or PNG up to 5 MB.",
    );
    return [mime, bytes];
  }
  if (path === "apply") {
    allow(student);
    check(Array.isArray(b.docs) && b.docs.length > 0 && b.docs.length <= 6);
    let code = "PU-" + token(5).toUpperCase(),
      total = 0,
      items = [],
      list = await fees();
    for (let d of b.docs) {
      let f = list.find((x) => x.id === +d.id && x.active);
      check(
        f && f.amount === +d.amount,
        "Fees changed. Refresh before applying.",
      );
      total += f.amount;
      items.push([code, f.title, str(d.number, 36), f.amount, ...file(d)]);
    }
    await q(
      "INSERT INTO applications(code,uid,academic,total,state) VALUES(?,?,?,?,'Payment pending')",
      code,
      u.id,
      academic(),
      total,
    );
    for (let row of items)
      await q(
        "INSERT INTO documents(code,title,number,amount,mime,content) VALUES(?,?,?,?,?,?)",
        ...row,
      );
    await audit(code, "Application saved");
    return { code };
  }

  let code = str(b.code, 20),
    a = await one(
      "SELECT code,academic,state,uid,total,owner,version,tx,paid,serial,issued FROM applications WHERE code=? FOR UPDATE",
      code,
    );
  allow(a && (student ? a.uid === u.id : a.state !== "Payment pending"));
  let docs = await q(
    "SELECT id,title,number,amount,mime,decision FROM documents WHERE code=? ORDER BY id",
    code,
  );
  if (path === "detail")
    return {
      a,
      docs,
      events: await q(
        "SELECT event,note,created FROM events WHERE code=? ORDER BY id DESC",
        code,
      ),
    };
  if (path === "file") {
    if (b.kind === "certificate") {
      check(a.state === "Issued");
      return {
        bytes: (
          await one("SELECT certificate FROM applications WHERE code=?", code)
        ).certificate,
      };
    }
    if (b.kind === "receipt") {
      check(a.tx);
      return { bytes: await pdf(a, docs, origin, true) };
    }
    let d = await one(
      "SELECT content,mime FROM documents WHERE code=? AND id=?",
      code,
      +b.id,
    );
    allow(d);
    return { bytes: d.content, mime: d.mime };
  }
  check(
    a.version === b.version,
    "This record changed. Refresh and try again.",
    409,
  );
  let state,
    note = "";
  if (path === "pay") {
    allow(student && a.state === "Payment pending");
    if (b.fail) {
      await audit(code, "Simulated payment failed");
      return {};
    }
    await q(
      "UPDATE applications SET tx=?,paid=NOW() WHERE code=?",
      "TEST-" + token(6).toUpperCase(),
      code,
    );
    state = "Submitted";
    note = "Simulated payment successful";
  } else if (path === "claim") {
    allow(staff && a.state === "Submitted");
    await q("UPDATE applications SET owner=? WHERE code=?", u.id, code);
    state = "In review";
  } else if (path === "release") {
    allow(admin && a.state === "In review");
    state = "Submitted";
    await q("UPDATE applications SET owner=NULL WHERE code=?", code);
  } else if (path === "review") {
    allow(staff && a.state === "In review" && a.owner === u.id);
    let results = docs.map((d) => b.results?.[d.id]);
    check(
      results.every((r) => ["Verified", "Correction", "Rejected"].includes(r)),
      "Review each document.",
    );
    state = results.includes("Correction")
      ? "Correction requested"
      : results.includes("Verified")
        ? "Verified"
        : "Rejected";
    note = results.every((r) => r === "Verified")
      ? String(b.note || "").slice(0, 500)
      : str(b.note, 500);
    for (let [i, d] of docs.entries())
      await q("UPDATE documents SET decision=? WHERE id=?", results[i], d.id);
  } else if (path === "correct") {
    allow(student && a.state === "Correction requested");
    for (let d of docs)
      if (d.decision === "Correction") {
        let newDoc = b.docs?.find((v) => v.id === d.id);
        check(newDoc, "Replace each returned document.");
        await q(
          "UPDATE documents SET mime=?,content=?,number=? WHERE id=?",
          ...file(newDoc),
          str(newDoc.number, 36),
          d.id,
        );
      }
    await q(
      "UPDATE applications SET academic=?,owner=NULL WHERE code=?",
      academic(),
      code,
    );
    await q("UPDATE documents SET decision=NULL WHERE code=?", code);
    state = "Submitted";
    note = "Corrections resubmitted";
  } else if (path === "issue") {
    allow(admin && a.state === "Verified");
    a.serial = "DEMO-" + token(10).toUpperCase();
    a.issued = new Date();
    let bytes = await pdf(
      a,
      docs.filter((d) => d.decision === "Verified"),
      origin,
    );
    await q(
      "UPDATE applications SET serial=?,issued=?,certificate=?,checksum=? WHERE code=?",
      a.serial,
      a.issued,
      bytes,
      hash(bytes),
      code,
    );
    state = "Issued";
  } else if (path === "revoke" || path === "return") {
    allow(
      admin &&
        (path === "revoke" ? a.state === "Issued" : a.state === "Verified"),
    );
    note = str(b.note, 500);
    state = path === "revoke" ? "Revoked" : "Submitted";
    if (path === "return") {
      await q("UPDATE applications SET owner=NULL WHERE code=?", code);
      await q("UPDATE documents SET decision=NULL WHERE code=?", code);
    }
  } else check(false, "Unknown operation.");
  await q(
    "UPDATE applications SET state=?,version=version+1 WHERE code=?",
    state,
    code,
  );
  await audit(code, state, note);
  return {};
}
module.exports = async function () {
  await setup();
  const server = http.createServer(async (req, res) => {
    res.setHeader("Cache-Control", "no-store");
    res.setHeader("X-Content-Type-Options", "nosniff");
    res.setHeader("Referrer-Policy", "no-referrer");
    res.setHeader(
      "Content-Security-Policy",
      "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; frame-ancestors 'none'; object-src 'none'; base-uri 'none'",
    );
    let c;
    try {
      let url = new URL(req.url, origin);
      check(
        req.headers.host === new URL(origin).host ||
          req.headers.host === "localhost:" + port,
        "Invalid host",
      );
      const staticFiles = {
        "/": "text/html; charset=utf-8",
        "/main.js": "text/javascript",
        "/style.css": "text/css",
        "/pu-logo.png": "image/png",
        "/periyar-sketch.jpg": "image/jpeg",
        "/campus-hero.jpg": "image/jpeg",
      };
      if (req.method === "GET" && staticFiles[url.pathname]) {
        res.setHeader("Content-Type", staticFiles[url.pathname]);
        if (url.pathname.endsWith(".png") || url.pathname.endsWith(".jpg"))
          res.setHeader("Cache-Control", "public, max-age=86400");
        return res.end(
          fs.readFileSync(
            "public/" +
              (url.pathname === "/" ? "index.html" : url.pathname.slice(1)),
          ),
        );
      }
      check(url.pathname.startsWith("/api/"), "Not found", 404);
      let path = url.pathname.slice(5),
        b;
      if (req.method === "GET" && path === "file")
        b = Object.fromEntries(url.searchParams);
      else {
        check(
          req.method === "POST" &&
            req.headers["content-type"] === "application/json" &&
            (!req.headers.origin ||
              [origin, "http://localhost:" + port].includes(
                req.headers.origin,
              )),
          "Invalid request.",
          403,
        );
        let chunks = [],
          size = 0;
        for await (let chunk of req) {
          size += chunk.length;
          check(size <= 43000000, "Files too large.");
          chunks.push(chunk);
        }
        b = JSON.parse(Buffer.concat(chunks));
      }
      c = await pool.getConnection();
      await c.beginTransaction();
      let out = await route(req, res, c, b, path);
      await c.commit();
      res.setHeader(
        "Content-Type",
        out.bytes ? out.mime || "application/pdf" : "application/json",
      );
      if (out.bytes)
        res.setHeader(
          "Content-Disposition",
          'inline; filename="' +
            (b.kind === "receipt"
              ? "Receipt"
              : b.kind === "certificate"
                ? "Genuineness-preview"
                : "Upload") +
            "-" +
            b.code +
            "." +
            (out.mime?.split("/")[1] || "pdf") +
            '"',
        );
      res.end(out.bytes || JSON.stringify(out));
    } catch (e) {
      if (c) await c.rollback();
      if (!e.codeNum) console.error(e.code || e.message);
      res.writeHead(e.codeNum || 400, { "Content-Type": "application/json" });
      res.end(
        JSON.stringify({
          error: e.codeNum
            ? e.message
            : e.code === "ER_DUP_ENTRY"
              ? "This entry already exists."
              : "Unable to complete this action. Check the server console.",
        }),
      );
    } finally {
      c?.release();
    }
  });
  server.listen(port, env.BIND || "127.0.0.1", () =>
    console.log("Ready at " + origin + "  |  Ctrl+C to stop"),
  );
};
