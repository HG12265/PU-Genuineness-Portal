const PDF = require("pdfkit"),
  QR = require("qrcode"),
  fs = require("fs"),
  { execFileSync } = require("child_process");
const openssl =
  process.env.OPENSSL || "C:/Program Files/Git/mingw64/bin/openssl.exe";
const key = "local/key.pem",
  crt = "local/preview.pem";
function sign(buf) {
  if (!fs.existsSync(crt))
    execFileSync(
      openssl,
      [
        "req",
        "-new",
        "-x509",
        "-newkey",
        "rsa:2048",
        "-nodes",
        "-keyout",
        key,
        "-out",
        crt,
        "-days",
        "365",
        "-subj",
        "/CN=Presentation Only - No Academic Validity",
      ],
      { stdio: "pipe" },
    );
  let start = buf.indexOf("<" + "0".repeat(16384) + ">"),
    end = start + 16386,
    i = buf.indexOf("/ByteRange [0 1111111111");
  if (start < 0 || i < 0) throw Error("Signature placeholder missing");
  buf.write(
    (
      "/ByteRange [0 " +
      start +
      " " +
      end +
      " " +
      (buf.length - end) +
      "]"
    ).padEnd("/ByteRange [0 1111111111 2222222222 3333333333]".length),
    i,
    "ascii",
  );
  let input = Buffer.concat([buf.subarray(0, start), buf.subarray(end)]);
  let sig = execFileSync(
    openssl,
    [
      "cms",
      "-sign",
      "-binary",
      "-signer",
      crt,
      "-inkey",
      key,
      "-outform",
      "DER",
      "-md",
      "sha256",
    ],
    { input },
  );
  if (sig.length > 8192) throw Error("Signature too large");
  buf.write(sig.toString("hex"), start + 1, "ascii");
  return buf;
}

module.exports = async (a, docs, origin, receipt = false) => {
  let d = new PDF({
      size: "A4",
      margin: 0,
      info: { Title: receipt ? "Payment simulation" : "Genuineness preview" },
    }),
    chunks = [];
  let result = new Promise((resolve, reject) => {
    d.on("data", (b) => chunks.push(b));
    d.on("end", () => resolve(Buffer.concat(chunks)));
    d.on("error", reject);
  });
  let ink = "#102d46",
    green = "#006b61",
    gold = "#b48239";
  function t(
    v,
    x,
    y,
    size = 11,
    col = ink,
    font = "Helvetica",
    width = 490,
    align = "left",
  ) {
    d.font(font).fontSize(size);
    while (d.widthOfString(String(v)) > width && size > 6)
      d.fontSize((size -= 0.5));
    d.fillColor(col).text(String(v), x, y, { width, align, lineBreak: false });
  }
  d.rect(22, 22, 551, 798)
    .lineWidth(1)
    .stroke(ink)
    .rect(27, 27, 541, 788)
    .lineWidth(0.5)
    .stroke(gold);
  d.rect(28, 28, 539, 35).fill(ink);
  t(
    "P R E V I E W     /     N O   A C A D E M I C   V A L I D I T Y",
    28,
    41,
    9,
    "white",
    "Helvetica-Bold",
    539,
    "center",
  );
  d.circle(297, 103, 24).fill(green);
  t("PU", 272, 96, 18, "white", "Times-Bold", 50, "center");
  t("Periyar University", 28, 137, 28, ink, "Times-Bold", 539, "center");
  t(
    "SALEM   /   TAMIL NADU     •     CERTIFICATE SERVICES",
    28,
    174,
    9,
    green,
    "Helvetica-Bold",
    539,
    "center",
  );
  t(
    receipt ? "Simulated payment receipt" : "Certificate of genuineness",
    28,
    210,
    24,
    ink,
    "Times-Roman",
    539,
    "center",
  );
  t(
    receipt ? a.tx : a.serial,
    28,
    247,
    12,
    green,
    "Helvetica-Bold",
    539,
    "center",
  );
  let p = a.academic;
  for (let [i, [label, value]] of [
    ["Applicant", p.name],
    ["Register number", p.register],
    ["Programme", p.programme],
    ["College / department", p.college],
    ["Passing month", p.passing],
    ["Application", a.code],
    ["Date", new Date(receipt ? a.paid : a.issued).toLocaleDateString("en-GB")],
  ].entries()) {
    t(label, 55, 292 + i * 24, 10, green);
    t(value, 192, 292 + i * 24, 11, ink, "Helvetica-Bold", 344);
  }
  d.rect(50, 474, 495, 27).fill("#e4f2ee");
  t(
    receipt ? "SELECTED CERTIFICATES" : "VERIFIED DOCUMENTS ONLY",
    58,
    483,
    9,
    green,
    "Helvetica-Bold",
  );
  t("DOCUMENT NO.", 287, 483, 9, green);
  t(receipt ? "FEE" : "STATUS", 470, 483, 9, green);
  docs.forEach((v, i) => {
    let y = 514 + i * 22;
    t(v.title, 58, y, 10, ink, "Helvetica", 217);
    t(v.number, 287, y, 10, ink, "Helvetica", 175);
    t(receipt ? "INR " + v.amount : "Verified", 470, y, 10, green);
  });
  if (receipt) {
    t("Total    INR " + a.total, 55, 677, 18, green, "Helvetica-Bold");
    t("Payment simulation only. No funds were transferred.", 55, 722, 12);
  } else {
    let url = origin + "/?verify=" + a.serial;
    let qr = QR.create(url).modules,
      unit = 100 / (qr.size + 8);
    d.fillColor("#071927");
    for (let y = 0; y < qr.size; y++)
      for (let x = 0; x < qr.size; x++)
        if (qr.get(y, x))
          d.rect(
            54 + (4 + x) * unit,
            665 + (4 + y) * unit,
            unit + 0.04,
            unit + 0.04,
          );
    d.fill();
    t(
      "Scan to check the current preview record.",
      177,
      682,
      12,
      green,
      "Helvetica-Bold",
    );
    t("Digitally signed with a local test certificate.", 177, 709);
    t("This document has no official standing.", 177, 731);
    d.link(51, 662, 106, 106, url);
    let sig = d.ref({
      Type: "Sig",
      Filter: "Adobe.PPKLite",
      SubFilter: "adbe.pkcs7.detached",
      ByteRange: [0, 1111111111, 2222222222, 3333333333],
      Contents: Buffer.alloc(8192),
      M: new Date(),
      Name: new String("Local Preview"),
    });
    sig.end();
    let field = d.ref({
      Type: "Annot",
      Subtype: "Widget",
      FT: "Sig",
      Rect: [0, 0, 0, 0],
      T: new String("PreviewSignature"),
      V: sig,
      F: 4,
      P: d.page.dictionary,
    });
    field.end();
    d.page.annotations.push(field);
    d.initForm();
    d._root.data.AcroForm.data.Fields.push(field);
    d._root.data.AcroForm.data.SigFlags = 3;
  }
  t(
    "DEMONSTRATION ONLY    /    UNOFFICIAL SAMPLE",
    28,
    787,
    9,
    gold,
    "Helvetica-Bold",
    539,
    "center",
  );
  d.end();
  let buf = await result;
  return receipt ? buf : sign(buf);
};
