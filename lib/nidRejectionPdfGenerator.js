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
      ctx.moveTo(mm(startX), mm(yMm + 0.9));
      ctx.lineTo(mm(startX + widthMm), mm(yMm + 0.9));
      ctx.stroke();
    }
    return widthMm;
  };

  const drawLineWithText = (x1, x2, yMm, val = "", fontSize = 10.2) => {
    ctx.strokeStyle = "#1f2937";
    ctx.lineWidth = mm(0.28);
    ctx.beginPath();
    ctx.moveTo(mm(x1), mm(yMm));
    ctx.lineTo(mm(x2), mm(yMm));
    ctx.stroke();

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

  const drawNinBoxes = (xStart, yTop, nin = "", count = 10, cellW = 5.4, cellH = 6.2) => {
    const clean = String(nin || "").replace(/[^0-9०-९a-zA-Z]/g, "").slice(0, count);
    for (let i = 0; i < count; i += 1) {
      const cx = xStart + i * cellW;
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = mm(0.3);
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

  const drawCheckbox = (xMm, yTopMm, checked, size = 4.2) => {
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = mm(0.3);
    ctx.strokeRect(mm(xMm), mm(yTopMm), mm(size), mm(size));
    if (checked) {
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = mm(0.5);
      ctx.beginPath();
      ctx.moveTo(mm(xMm + 0.8), mm(yTopMm + size * 0.54));
      ctx.lineTo(mm(xMm + size * 0.42), mm(yTopMm + size * 0.8));
      ctx.lineTo(mm(xMm + size * 0.82), mm(yTopMm + size * 0.22));
      ctx.stroke();
    }
  };

  return { mm, text, drawLineWithText, drawNinBoxes, drawCheckbox };
}

function renderRejectionSheet(form, fontFamily) {
  const { canvas, ctx } = createCanvas();
  const h = createHelpers(ctx, fontFamily);

  // Header matching the official Card Rejection Form
  h.text("राष्ट्रिय परिचयपत्र कार्ड परिवर्तन फाराम", PAGE_W_MM / 2, 28, {
    size: 18,
    weight: "bold",
    align: "center",
    color: "#000000",
  });
  h.text(
    "(राष्ट्रिय परिचयपत्र बनेको तर सम्बन्धित व्यक्तिलाई जारी नगरिसकेको अवस्थामा कार्डको",
    PAGE_W_MM / 2,
    36.5,
    { size: 10.5, align: "center" }
  );
  h.text("विवरण संशोधन गरी नयाँ कार्ड जारी गर्नुपरेमा)", PAGE_W_MM / 2, 42.5, {
    size: 10.5,
    align: "center",
  });
  h.text("(Card Rejection Form)", PAGE_W_MM / 2, 48.5, {
    size: 10.5,
    weight: "bold",
    align: "center",
    color: "#000000",
  });

  // Salutation
  h.text("श्रीमान् महानिर्देशकज्यू", LEFT, 60, { size: 10.8 });
  h.text("राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग", LEFT, 66, { size: 10.8 });
  h.text("सिंहदरबार, काठमाडौँ ।", LEFT, 72, { size: 10.8 });

  // Subject (विषयः- + underlined)
  const subjPrefix = "विषयः- ";
  const subjUnderlined = "विवरण सच्याई नयाँ परिचयपत्र पाउँ ।";
  const prefixW = h.text(subjPrefix, -1000, -1000, { size: 11, weight: "bold" });
  const bodyW = h.text(subjUnderlined, -1000, -1000, { size: 11, weight: "bold" });
  const totalSubjW = prefixW + bodyW;
  const subjStartX = PAGE_W_MM / 2 - totalSubjW / 2;
  h.text(subjPrefix, subjStartX, 85, { size: 11, weight: "bold", color: "#000000" });
  h.text(subjUnderlined, subjStartX + prefixW, 85, {
    size: 11,
    weight: "bold",
    color: "#000000",
    underline: true,
  });

  // Body with 10 NIN boxes
  h.text("महोदय,", LEFT, 98, { size: 10.8 });

  let bx = LEFT + 12;
  bx += h.text("मेरो", bx, 106, { size: 10.8 }) + 2;
  bx += h.drawNinBoxes(bx, 100.8, form.nin, 10, 5.4, 6.4) + 2;
  h.text("नम्बरको राष्ट्रिय परिचयपत्र निम्न कारणले गर्दा देहाय अनुसारको विवरण", bx, 106, {
    size: 10.8,
  });
  h.text("फरक परेको हुँदा सो सच्याई यो कार्ड रद्द गरी नयाँ कार्डको लागि निवेदन गर्दछु ।", LEFT, 113.5, {
    size: 10.8,
  });

  // Two-column Mismatched vs Correct Details
  const leftColX = LEFT + 6;
  const rightColX = 111;

  h.text("फरक परेको विवरण", leftColX, 130, { size: 10.8, weight: "600", underline: true });
  h.text("हुनुपर्ने विवरण", rightColX, 130, { size: 10.8, weight: "600", underline: true });

  const rowNums = ["१.", "२.", "३."];
  const wrongVals = [form.wrong1, form.wrong2, form.wrong3];
  const rightVals = [form.correct1, form.correct2, form.correct3];

  rowNums.forEach((num, idx) => {
    const ry = 141 + idx * 12.5;
    h.text(num, leftColX + 1.5, ry, { size: 10.5 });
    h.drawLineWithText(leftColX + 8, leftColX + 66, ry, wrongVals[idx]);

    h.text(num, rightColX + 1.5, ry, { size: 10.5 });
    h.drawLineWithText(rightColX + 8, rightColX + 66, ry, rightVals[idx]);
  });

  // Right-aligned Applicant (निवेदक) Box
  const appBoxX = 109;
  const appBoxY = 179;
  const appBoxW = RIGHT - appBoxX; // 81mm
  const appBoxH = 44;
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(appBoxX), h.mm(appBoxY), h.mm(appBoxW), h.mm(appBoxH));

  h.text("निवेदक", appBoxX + 3, appBoxY + 6.5, {
    size: 10.8,
    weight: "600",
    underline: true,
    color: "#000000",
  });

  const appFields = [
    ["नाम/थर", form.applicantName],
    ["ठेगाना", form.applicantAddress],
    ["सही", ""],
    ["सम्पर्क नं.", form.applicantPhone],
  ];
  appFields.forEach(([lbl, val], idx) => {
    const fy = appBoxY + 15 + idx * 8.2;
    h.text(lbl, appBoxX + 3, fy, { size: 10.4 });
    h.text(":", appBoxX + 20.5, fy, { size: 10.4 });
    h.drawLineWithText(appBoxX + 23.5, appBoxX + appBoxW - 4, fy, val, 10.0);
  });

  // Bottom Row: Left = कर्मचारीले भर्ने, Right = रुजु/प्रमाणित गर्ने अधिकारी
  const botY = 238;

  // Left: Staff Section
  h.text("कर्मचारीले भर्ने:", LEFT, botY + 4, {
    size: 10.5,
    weight: "600",
    underline: true,
  });
  h.text("विवरण फरक पर्नुको कारण", LEFT, botY + 12, {
    size: 10.8,
    weight: "600",
    underline: true,
    color: "#000000",
  });

  h.text("१.  आफैले गलत विवरण दिएको", LEFT + 1.5, botY + 21.5, { size: 10.4 });
  h.drawCheckbox(LEFT + 61, botY + 17.6, form.reason === "applicant", 4.4);

  h.text("२.  कर्मचारीले गलत प्रविष्टि गरेको", LEFT + 1.5, botY + 30.5, { size: 10.4 });
  h.drawCheckbox(LEFT + 61, botY + 26.6, form.reason === "staff", 4.4);

  h.text("३.  अन्य", LEFT + 1.5, botY + 39.5, { size: 10.4 });
  if (form.reason === "other" || form.otherReason) {
    h.drawCheckbox(LEFT + 61, botY + 35.6, form.reason === "other", 4.4);
    if (form.otherReason) {
      h.drawLineWithText(LEFT + 18, LEFT + 58, botY + 39.5, form.otherReason, 9.8);
    }
  }

  // Right: Officer Verification Box
  const offBoxX = 109;
  const offBoxY = botY;
  const offBoxW = RIGHT - offBoxX;
  const offBoxH = 42;
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(offBoxX), h.mm(offBoxY), h.mm(offBoxW), h.mm(offBoxH));

  h.text("रुजु/प्रमाणित गर्ने अधिकारी", offBoxX + 3, offBoxY + 6.5, {
    size: 10.5,
    weight: "600",
    underline: true,
    color: "#000000",
  });
  h.text("पद", offBoxX + 3, offBoxY + 16, { size: 10.4 });
  h.text(":", offBoxX + 20.5, offBoxY + 16, { size: 10.4 });
  h.text("दस्तखत", offBoxX + 3, offBoxY + 26, { size: 10.4 });
  h.text(":", offBoxX + 20.5, offBoxY + 26, { size: 10.4 });
  h.text("मिति", offBoxX + 3, offBoxY + 36, { size: 10.4 });
  h.text(":", offBoxX + 20.5, offBoxY + 36, { size: 10.4 });

  return canvas;
}

export function buildRejectionPdfFilename(form = {}) {
  const rawName = String(form.applicantName || "").trim();
  if (!rawName) return "NID_Card_Rejection_Form.pdf";
  const safe = rawName.replace(/[\\/:*?"<>|\s]+/g, "_").replace(/^_+|_+$/g, "");
  return safe ? `NID_Card_Rejection_Form_${safe}.pdf` : "NID_Card_Rejection_Form.pdf";
}

async function createRejectionPdf(form, { autoPrint = false, filenameOverride = "" } = {}) {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }
  const computedFont =
    typeof window !== "undefined"
      ? window.getComputedStyle(document.body).fontFamily || "sans-serif"
      : "sans-serif";

  const sheet = renderRejectionSheet(form, computedFont);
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

  const filename = filenameOverride || buildRejectionPdfFilename(form);
  return { pdf, filename };
}

export async function downloadRejectionA4Pdf(form) {
  const { pdf, filename } = await createRejectionPdf(form);
  pdf.save(filename);
  return filename;
}

export async function downloadBlankRejectionA4Pdf() {
  const { pdf, filename } = await createRejectionPdf(
    {},
    { filenameOverride: "NID_Card_Rejection_Form_Blank.pdf" }
  );
  pdf.save(filename);
  return filename;
}

export async function downloadPrintRejectionPdf(form) {
  const { pdf, filename } = await createRejectionPdf(form, { autoPrint: true });
  pdf.save(filename);
  return filename;
}
