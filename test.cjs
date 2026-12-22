const fs = require("fs"),
  assert = require("assert/strict"),
  base = "http://127.0.0.1:" + (process.env.PORT || 4173) + "/api/";
const cookies = {};
async function call(role, path, b = {}, error = false) {
  let file = path.startsWith("file?"),
    r = await fetch(base + path, {
      headers: {
        "Content-Type": "application/json",
        cookie: cookies[role] || "",
      },
      ...(file ? {} : { method: "POST", body: JSON.stringify(b) }),
      signal: AbortSignal.timeout(9000),
    });
  if (error) {
    assert(!r.ok);
    return;
  }
  if (!r.ok) throw Error(path + " " + (await r.text()));
  if (r.headers.get("set-cookie"))
    cookies[role] = r.headers.get("set-cookie").split(";")[0];
  return file ? Buffer.from(await r.arrayBuffer()) : r.json();
}
async function test() {
  for (let row of fs
    .readFileSync("local/Logins.txt", "utf8")
    .trim()
    .split(/\r?\n/)) {
    let [role, email, password] = row.split(/ +/);
    await call(role, "login", { email, password });
  }
  let email = Date.now() + "@preview.test",
    password = "LongTestPass1";
  await call("new", "register", {
    name: "New Student",
    email,
    password,
    mobile: "0000000000",
  });
  await call("new", "login", { email, password });
  let { fees } = await call("new", "home"),
    academic = {
      name: "Ananya Raman",
      register: "EXAMPLE011",
      college: "Sample College",
      programme: "MCA",
      passing: "2025-05",
      purpose: "Employment",
    };
  let docs = fees
    .slice(0, 2)
    .map((f, i) => ({
      ...f,
      number: "SAMPLE-00" + (i + 1),
      data: fs.readFileSync("samples/" + (i + 1) + ".pdf").toString("base64"),
    }));
  let { code } = await call("student", "apply", { academic, docs });
  await call("new", "detail", { code }, true);
  await call("staff", "detail", { code }, true);
  let v = 0,
    act = (r, p, b = {}) => call(r, p, { code, version: v++, ...b });
  await call("student", "pay", { code, version: 0, fail: true });
  await act("student", "pay");
  await call("student", "pay", { code, version: 0 }, true);
  await call("new", "file?kind=receipt&code=" + code, {}, true);
  assert(
    (await call("student", "file?kind=receipt&code=" + code)).length > 500,
  );
  console.log(
    "PASS registration, privacy, combined payment, failure, duplicate prevention, receipt",
  );
  await act("staff", "claim");
  let detail = () => call("student", "detail", { code });
  let {
    docs: [a, b],
  } = await detail();
  assert(
    (await call("staff", "file?code=" + code + "&id=" + a.id)).toString(
      "base64",
    ) === docs[0].data,
  );
  await act("staff", "review", {
    results: { [a.id]: "Verified", [b.id]: "Correction" },
    note: "Upload a legible copy.",
  });
  await act("student", "correct", {
    academic,
    docs: [{ ...docs[1], id: b.id }],
  });
  await act("staff", "claim");
  await act("staff", "review", {
    results: { [a.id]: "Verified", [b.id]: "Verified" },
  });
  await call("staff", "issue", { code, version: v }, true);
  await act("admin", "issue");
  let { a: app } = await detail(),
    serial = app.serial;
  let buf = await call("student", "file?kind=certificate&code=" + code);
  let proof = await call("public", "verify", { serial });
  assert.equal(
    proof.checksum,
    require("crypto").createHash("sha256").update(buf).digest("hex"),
  );
  let [, start, end] = buf
    .toString("latin1")
    .match(/ByteRange \[0 (\d+) (\d+) (\d+)\]/);
  let sig = Buffer.from(buf.subarray(+start + 1, +end - 1).toString(), "hex");
  fs.writeFileSync(
    "local/signed.bin",
    Buffer.concat([buf.subarray(0, +start), buf.subarray(+end)]),
  );
  require("child_process").execFileSync(
    process.env.OPENSSL || "C:/Program Files/Git/mingw64/bin/openssl.exe",
    [
      "cms",
      "-verify",
      "-binary",
      "-inform",
      "DER",
      "-content",
      "local/signed.bin",
      "-noverify",
    ],
    { input: sig },
  );
  console.log(
    "PASS correction, staff re-review, admin approval, signed PDF, registry hash",
  );
  await act("admin", "revoke", { note: "Test complete" });
  assert.equal((await call("public", "verify", { serial })).state, "Revoked");
  await call("student", "file?kind=certificate&code=" + code, {}, true);
  console.log("PASS revocation");
}
test().catch((e) => {
  console.error(e);
  process.exitCode = 1;
});
