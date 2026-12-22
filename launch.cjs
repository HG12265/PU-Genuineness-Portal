const fs = require("fs"),
  path = require("path"),
  { spawn, spawnSync } = require("child_process"),
  mysql = require("mysql2/promise");
process.chdir(__dirname);
const home = path.resolve("local"),
  data = home + "/mysql",
  exe =
    process.env.MYSQLD ||
    "C:/Program Files/MySQL/MySQL Server 8.0/bin/mysqld.exe";
fs.mkdirSync(home, { recursive: true });
let db;
async function start() {
  if (!process.env.DB_USER) {
    if (!fs.existsSync(exe))
      throw Error("Install MySQL Server 8.0 or set MYSQLD to mysqld.exe");
    const file = home + "/password",
      port = 33871;
    if (!fs.existsSync(file))
      fs.writeFileSync(file, require("crypto").randomBytes(24).toString("hex"));
    let pass = fs.readFileSync(file, "utf8").trim();
    if (!/^[a-f0-9]{48}$/.test(pass)) throw Error("Check local password file");
    let args = ["--no-defaults", "--datadir=" + data, "--console"];
    if (!fs.existsSync(data + "/mysql")) {
      console.log("Preparing a private MySQL database for this folder...");
      if (
        spawnSync(exe, [...args, "--initialize-insecure"], { stdio: "inherit" })
          .status !== 0
      )
        throw Error("MySQL initialization failed");
    }
    const init = home + "/startup.sql";
    fs.writeFileSync(
      init,
      "ALTER USER 'root'@'localhost' IDENTIFIED BY '" +
        pass +
        "';\nCREATE DATABASE IF NOT EXISTS pu_preview CHARACTER SET utf8mb4;\nCREATE USER IF NOT EXISTS 'portal'@'localhost' IDENTIFIED BY '" +
        pass +
        "';\nGRANT ALL ON pu_preview.* TO 'portal'@'localhost';\n",
    );
    db = spawn(
      exe,
      [
        ...args,
        "--port=" + port,
        "--bind-address=127.0.0.1",
        "--mysqlx=OFF",
        "--init-file=" + init,
      ],
      { stdio: "inherit" },
    );
    Object.assign(process.env, {
      DB_HOST: "127.0.0.1",
      DB_PORT: String(port),
      DB_USER: "portal",
      DB_PASSWORD: pass,
      DB_NAME: "pu_preview",
    });
    for (let i = 0; i < 100; i++) {
      await new Promise((r) => setTimeout(r, 350));
      if (db.exitCode !== null)
        throw Error("Private database stopped. Check port 33871.");
      try {
        let c = await mysql.createConnection({
          host: "127.0.0.1",
          port,
          user: "portal",
          password: pass,
          database: "pu_preview",
        });
        await c.end();
        break;
      } catch (e) {
        if (i === 99) throw e;
      }
    }
  }
  await require("./server.cjs")();
  if (!process.env.NO_BROWSER)
    spawn("explorer.exe", ["http://127.0.0.1:" + (process.env.PORT || 4173)], {
      windowsHide: true,
    });
}
process.on("exit", () => db?.kill());
process.on("SIGINT", async () => {
  if (db) {
    try {
      const c = await mysql.createConnection({
        host: "127.0.0.1",
        port: +process.env.DB_PORT,
        user: "root",
        password: process.env.DB_PASSWORD,
      });
      await c.query("SHUTDOWN");
      await new Promise((r) => setTimeout(r, 1800));
    } catch {}
  }
  process.exit();
});
start().catch((e) => {
  console.error(e);
  process.exit(1);
});
