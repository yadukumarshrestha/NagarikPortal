import { jsPDF } from "jspdf";

const PAGE_W_MM = 210;
const PAGE_H_MM = 297;
const PX_PER_MM = 8; // 203 DPI crisp A4 canvas (1680 x 2376 px)
const LEFT = 20;
const RIGHT = 190;

function createCanvas() {
  const canvas = document.createElement("canvas");
  canvas.width = PAGE_W_MM * PX_PER_MM;
  canvas.height = PAGE_H_MM * PX_PER_MM;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return { canvas, ctx };
}

function createHelpers(ctx, fontFamily) {
  const mm = (v) => v * PX_PER_MM;

  const setFont = (sizePt = 10.5, weight = "normal", style = "normal") => {
    const px = ((sizePt * 25.4) / 72) * PX_PER_MM;
    ctx.font = `${style} ${weight} ${px.toFixed(2)}px ${fontFamily}`;
  };

  const text = (str, xMm, yMm, opts = {}) => {
    if (!str) return 0;
    const {
      size = 10.5,
      weight = "normal",
      color = "#111827",
      align = "left",
      underline = false,
    } = opts;
    setFont(size, weight);
    ctx.fillStyle = color;
    ctx.textAlign = align;
    ctx.textBaseline = "alphabetic";
    ctx.fillText(str, mm(xMm), mm(yMm));
    const widthMm = ctx.measureText(str).width / PX_PER_MM;
    if (underline) {
      let startX = xMm;
      if (align === "center") startX = xMm - widthMm / 2;
      else if (align === "right") startX = xMm - widthMm;
      ctx.strokeStyle = color;
      ctx.lineWidth = mm(0.28);
      ctx.beginPath();
      ctx.moveTo(mm(startX), mm(yMm + 1.0));
      ctx.lineTo(mm(startX + widthMm), mm(yMm + 1.0));
      ctx.stroke();
    }
    return widthMm;
  };

  const drawDottedLineWithText = (x1, x2, yMm, val = "", fontSize = 10.2) => {
    ctx.save();
    ctx.strokeStyle = "#374151";
    ctx.lineWidth = mm(0.3);
    ctx.setLineDash([mm(0.55), mm(1.0)]);
    ctx.beginPath();
    ctx.moveTo(mm(x1), mm(yMm));
    ctx.lineTo(mm(x2), mm(yMm));
    ctx.stroke();
    ctx.restore();

    if (val) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(mm(x1), mm(yMm - 6), mm(x2 - x1), mm(6.5));
      ctx.clip();
      text(String(val), x1 + 1.2, yMm - 1.1, {
        size: fontSize,
        weight: "500",
        color: "#000000",
      });
      ctx.restore();
    }
  };

  const drawNinBoxes = (xStart, yTop, nin = "", count = 10, cellW = 5.4, cellH = 6.4) => {
    const clean = String(nin || "").replace(/[^0-9०-९a-zA-Z]/g, "").slice(0, count);
    for (let i = 0; i < count; i += 1) {
      const cx = xStart + i * cellW;
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = mm(0.32);
      ctx.strokeRect(mm(cx), mm(yTop), mm(cellW), mm(cellH));
      const ch = clean[i];
      if (ch) {
        setFont(10.5, "600");
        ctx.fillStyle = "#000000";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ch, mm(cx + cellW / 2), mm(yTop + cellH / 2 + 0.3));
      }
    }
    return count * cellW;
  };

  return { mm, text, drawDottedLineWithText, drawNinBoxes };
}

function renderUpdateBeforePrintSheet(form, fontFamily) {
  const { canvas, ctx } = createCanvas();
  const h = createHelpers(ctx, fontFamily);

  // Header matching the official अनुसूची–८ form
  h.text("अनुसूची–८", PAGE_W_MM / 2, 27, {
    size: 14.5,
    weight: "bold",
    align: "center",
    color: "#000000",
  });
  h.text("(नियम १२ को उपनियम (२) सँग सम्बन्धित)", PAGE_W_MM / 2, 34.5, {
    size: 10.5,
    align: "center",
    color: "#111827",
  });
  h.text("राष्ट्रिय परिचयपत्रको थप विवरण अद्यावधिक गर्ने निवेदनको ढाँचा", PAGE_W_MM / 2, 44.5, {
    size: 11.8,
    weight: "600",
    align: "center",
    underline: true,
    color: "#000000",
  });

  // Top Left Salutation + Top Right Date
  const sriW = h.text("श्री", LEFT, 62, { size: 10.6 });
  h.drawDottedLineWithText(LEFT + sriW + 2, LEFT + 57, 62, form.addresseeTitle, 10.2);
  h.text("ज्यू,", LEFT + 58.5, 62, { size: 10.6 });

  h.drawDottedLineWithText(LEFT, LEFT + 58, 71.5, form.officeAddress, 10.2);
  h.text("।", LEFT + 59.5, 71.5, { size: 10.6 });

  const mitiW = h.text("मिति:", 142, 66.5, { size: 10.6 });
  h.drawDottedLineWithText(142 + mitiW + 2, RIGHT, 66.5, form.date, 10.2);

  // Centered Underlined Subject
  h.text("विषयः राष्ट्रिय परिचयपत्रको विवरण अद्यावधिक गरी पाउँ ।", PAGE_W_MM / 2, 87.5, {
    size: 12,
    weight: "bold",
    align: "center",
    underline: true,
    color: "#000000",
  });

  // Indented Body Paragraph with 10 NIN Boxes
  let bx = LEFT + 10;
  bx += h.text("मेरो", bx, 106, { size: 10.6 }) + 2;
  bx += h.drawNinBoxes(bx, 100.6, form.nin, 10, 5.6, 6.4) + 2;
  h.text("नम्बरको राष्ट्रिय परिचयपत्रमा निम्न विवरण अद्यावधिक गर्ने", bx, 106, {
    size: 10.6,
  });
  h.text("व्यवस्थाको लागि अनुरोध गर्दछु ।", LEFT, 114.5, { size: 10.6 });

  // Update Details Lines (अद्यावधिक गर्नु पर्ने विवरण)
  h.text("अद्यावधिक गर्नु पर्ने विवरण", LEFT, 134, {
    size: 10.8,
    weight: "600",
    underline: true,
    color: "#000000",
  });

  const detailVals = [form.detail1, form.detail2, form.detail3];
  ["१.", "२.", "३."].forEach((num, idx) => {
    const ry = 143 + idx * 8.6;
    h.text(num, LEFT, ry, { size: 10.5 });
    h.drawDottedLineWithText(LEFT + 7, LEFT + 104, ry, detailVals[idx], 10.0);
  });

  // Bottom Row: Left = निवेदक Box, Right = रुजु/प्रमाणित गर्ने अधिकारी Box
  const leftBoxX = LEFT;
  const leftBoxY = 179;
  const leftBoxW = 86;
  const leftBoxH = 58;
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(leftBoxX), h.mm(leftBoxY), h.mm(leftBoxW), h.mm(leftBoxH));

  h.text("निवेदक", leftBoxX + 4.5, leftBoxY + 8, {
    size: 10.6,
    weight: "600",
    underline: true,
    color: "#000000",
  });

  const applicantFields = [
    ["नाम/थर:", form.applicantName, 17.5],
    ["ठेगाना:", form.applicantAddress, 29.5],
    ["दस्तखत:", "", 41.5],
    ["सम्पर्क नं.:", form.applicantPhone, 52.5],
  ];
  applicantFields.forEach(([lbl, val, dy]) => {
    const fy = leftBoxY + dy;
    const lw = h.text(lbl, leftBoxX + 4.5, fy, { size: 10.2 });
    h.drawDottedLineWithText(leftBoxX + 6.5 + lw, leftBoxX + leftBoxW - 4.5, fy, val, 10.0);
  });

  // Right Box: रुजु/प्रमाणित गर्ने अधिकारी
  const offBoxX = 114;
  const offBoxY = 183;
  const offBoxW = RIGHT - offBoxX; // 76mm
  const offBoxH = 54;
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(offBoxX), h.mm(offBoxY), h.mm(offBoxW), h.mm(offBoxH));

  h.text("रुजु/प्रमाणित गर्ने अधिकारी", offBoxX + offBoxW / 2, offBoxY + 9, {
    size: 10.6,
    weight: "600",
    align: "center",
    underline: true,
    color: "#000000",
  });

  [
    ["पद :", 21],
    ["दस्तखत :", 34],
    ["मिति :", 47],
  ].forEach(([lbl, dy]) => {
    const fy = offBoxY + dy;
    const lw = h.text(lbl, offBoxX + 8, fy, { size: 10.2 });
    h.drawDottedLineWithText(offBoxX + 10 + lw, offBoxX + offBoxW - 8, fy, "");
  });

  return canvas;
}

export function buildUpdateBeforePrintPdfFilename(form = {}) {
  const rawName = String(form.applicantName || "").trim();
  if (!rawName) return "NID_Update_Before_Print_Form.pdf";
  const safe = rawName.replace(/[\\/:*?"<>|\s]+/g, "_").replace(/^_+|_+$/g, "");
  return safe ? `NID_Update_Before_Print_Form_${safe}.pdf` : "NID_Update_Before_Print_Form.pdf";
}

async function createUpdateBeforePrintPdf(form, { autoPrint = false, filenameOverride = "" } = {}) {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }
  const computedFont =
    typeof window !== "undefined"
      ? window.getComputedStyle(document.body).fontFamily || "sans-serif"
      : "sans-serif";

  const sheet = renderUpdateBeforePrintSheet(form, computedFont);
  const imgData = sheet.toDataURL("image/jpeg", 0.96);

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  pdf.addImage(imgData, "JPEG", 0, 0, PAGE_W_MM, PAGE_H_MM, undefined, "FAST");
  if (autoPrint) {
    pdf.autoPrint({ variant: "non-conform" });
  }

  const filename = filenameOverride || buildUpdateBeforePrintPdfFilename(form);
  return { pdf, filename };
}

export async function downloadUpdateBeforePrintA4Pdf(form) {
  const { pdf, filename } = await createUpdateBeforePrintPdf(form);
  pdf.save(filename);
  return filename;
}

export async function downloadBlankUpdateBeforePrintA4Pdf() {
  const { pdf, filename } = await createUpdateBeforePrintPdf(
    {},
    { filenameOverride: "NID_Update_Before_Print_Form_Blank.pdf" }
  );
  pdf.save(filename);
  return filename;
}

export async function downloadPrintUpdateBeforePrintPdf(form) {
  const { pdf, filename } = await createUpdateBeforePrintPdf(form, { autoPrint: true });
  pdf.save(filename);
  return filename;
}
