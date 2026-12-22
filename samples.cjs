const PDF = require("pdfkit"),
  fs = require("fs");
fs.mkdirSync("samples", { recursive: true });
for (let i of [1, 2]) {
  let d = new PDF({ size: "A4" });
  d.pipe(fs.createWriteStream("samples/" + i + ".pdf"));
  d.rect(35, 35, 525, 770)
    .stroke("#0a665f")
    .fillColor("#0a665f")
    .fontSize(13)
    .text("FICTIONAL RECORD     /     FOR SOFTWARE TESTING ONLY", 70, 90);
  d.fillColor("#112d40")
    .font("Times-Bold")
    .fontSize(32)
    .text(i === 1 ? "Degree Certificate" : "Provisional Certificate", 70, 180);
  d.font("Helvetica")
    .fontSize(15)
    .text(
      "Ananya Raman\n\nRegister number     EXAMPLE011\n\nProgramme             MCA\n\nCollege                    Sample College\n\nMonth of passing    May 2025\n\nDocument no.         SAMPLE-00" +
        i,
      70,
      270,
    );
  d.fillColor("#ae552f").text(
    "SAMPLE ONLY   /   NO ACADEMIC VALIDITY",
    70,
    730,
  );
  d.end();
}
