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

  const setFont = (sizePt = 10, weight = "normal", style = "normal") => {
    const px = ((sizePt * 25.4) / 72) * PX_PER_MM;
    ctx.font = `${style} ${weight} ${px.toFixed(2)}px ${fontFamily}`;
  };

  const text = (str, xMm, yMm, opts = {}) => {
    if (!str) return 0;
    const {
      size = 10,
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

  const drawLineWithText = (x1, x2, yMm, val = "", { dotted = true, fontSize = 9.8 } = {}) => {
    ctx.save();
    ctx.strokeStyle = "#1f2937";
    ctx.lineWidth = mm(0.28);
    if (dotted) {
      ctx.setLineDash([mm(0.55), mm(0.95)]);
    }
    ctx.beginPath();
    ctx.moveTo(mm(x1), mm(yMm));
    ctx.lineTo(mm(x2), mm(yMm));
    ctx.stroke();
    ctx.restore();

    if (val) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(mm(x1), mm(yMm - 5.5), mm(x2 - x1), mm(6));
      ctx.clip();
      text(String(val), x1 + 1.2, yMm - 1.0, {
        size: fontSize,
        weight: "500",
        color: "#000000",
      });
      ctx.restore();
    }
  };

  const drawNinBoxes = (xStart, yTop, nin = "", count = 10, cellW = 5.0, cellH = 5.8) => {
    const clean = String(nin || "").replace(/[^0-9०-९a-zA-Z]/g, "").slice(0, count);
    for (let i = 0; i < count; i += 1) {
      const cx = xStart + i * cellW;
      ctx.strokeStyle = "#111827";
      ctx.lineWidth = mm(0.3);
      ctx.strokeRect(mm(cx), mm(yTop), mm(cellW), mm(cellH));
      const ch = clean[i];
      if (ch) {
        setFont(10.0, "600");
        ctx.fillStyle = "#000000";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ch, mm(cx + cellW / 2), mm(yTop + cellH / 2 + 0.25));
      }
    }
    return count * cellW;
  };

  const drawCheckbox = (xMm, yTopMm, checked, size = 4.0) => {
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = mm(0.3);
    ctx.strokeRect(mm(xMm), mm(yTopMm), mm(size), mm(size));
    if (checked) {
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = mm(0.48);
      ctx.beginPath();
      ctx.moveTo(mm(xMm + 0.7), mm(yTopMm + size * 0.54));
      ctx.lineTo(mm(xMm + size * 0.42), mm(yTopMm + size * 0.8));
      ctx.lineTo(mm(xMm + size * 0.82), mm(yTopMm + size * 0.22));
      ctx.stroke();
    }
  };

  return { mm, text, drawLineWithText, drawNinBoxes, drawCheckbox };
}

function renderReplacementSheet(form, fontFamily) {
  const { canvas, ctx } = createCanvas();
  const h = createHelpers(ctx, fontFamily);

  // Header matching the official Card Replacement Form
  h.text("राष्ट्रिय परिचयपत्रको लागि दरखास्त फाराम", PAGE_W_MM / 2, 22, {
    size: 17.5,
    weight: "bold",
    align: "center",
    color: "#000000",
  });
  h.text("(कार्डको प्रतिलिपि फाराम)", PAGE_W_MM / 2, 29.5, {
    size: 11.2,
    weight: "600",
    align: "center",
    color: "#111827",
  });
  h.text("(Card Replacement Form)", PAGE_W_MM / 2, 35.5, {
    size: 10.2,
    weight: "bold",
    align: "center",
    color: "#000000",
  });

  // Top Date (right) & Salutation (left)
  const mitiW = h.text("मिति:", 148, 43, { size: 10.2 });
  h.drawLineWithText(148 + mitiW + 1.5, RIGHT, 43, form.date, { dotted: true, fontSize: 9.8 });

  h.text("श्रीमान् महानिर्देशकज्यू", LEFT, 46, { size: 10.4 });
  h.text("राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग", LEFT, 52, { size: 10.4 });
  h.text("सिंहदरबार, काठमाडौँ ।", LEFT, 58, { size: 10.4 });

  // Subject
  const subjPrefix = "विषयः- ";
  const subjBody = "राष्ट्रिय परिचयपत्रको प्रतिलिपि पाउँ ।";
  const prefW = h.text(subjPrefix, -1000, -1000, { size: 11, weight: "bold" });
  const bodyW = h.text(subjBody, -1000, -1000, { size: 11, weight: "bold" });
  const subjX = PAGE_W_MM / 2 - (prefW + bodyW) / 2;
  h.text(subjPrefix, subjX, 67, { size: 11, weight: "bold", color: "#000000" });
  h.text(subjBody, subjX + prefW, 67, {
    size: 11,
    weight: "bold",
    color: "#000000",
    underline: true,
  });

  // Body with 10 NIN boxes
  h.text("महोदय,", LEFT, 77, { size: 10.4 });
  let bx = LEFT + 10;
  bx += h.text("मेरो", bx, 84.5, { size: 10.3 }) + 2;
  bx += h.drawNinBoxes(bx, 79.8, form.nin, 10, 5.0, 5.8) + 2;
  h.text("नम्बरको राष्ट्रिय परिचयपत्र कार्ड निम्न कारणले प्रतिलिपि लिनुपर्ने भएको हुँदा", bx, 84.5, {
    size: 10.2,
  });
  h.text("प्रतिलिपि उपलब्ध गराई दिनुहुन अनुरोध गर्दछु ।", LEFT, 91.5, { size: 10.3 });

  // Two-column Checkbox Section
  h.text("प्रतिलिपि लिनुपर्ने कारण", LEFT, 102.5, {
    size: 10.5,
    weight: "600",
    underline: true,
    color: "#000000",
  });
  h.text("यो भन्दा पहिला प्रतिलिपि लिएको", 112, 102.5, {
    size: 10.5,
    weight: "600",
    underline: true,
    color: "#000000",
  });

  const reasonRows = [
    ["१.", "हराएको", "lost"],
    ["२.", "चोरी भएको", "stolen"],
    ["३.", "विवरण फरक परेको", "mismatch"],
    ["४.", "कार्ड बिग्रिएको", "damaged"],
  ];
  reasonRows.forEach(([num, lbl, key], idx) => {
    const ry = 110.5 + idx * 7.2;
    h.text(num, LEFT + 1, ry, { size: 10.0 });
    h.text(lbl, LEFT + 9, ry, { size: 10.0 });
    h.drawCheckbox(LEFT + 54, ry - 3.6, form.reason === key, 4.0);
  });

  h.text("५.", LEFT + 1, 139.5, { size: 10.0 });
  const otherLblW = h.text("अन्य (उल्लेख गर्नुहोस)", LEFT + 9, 139.5, { size: 10.0 });
  h.drawLineWithText(
    LEFT + 10 + otherLblW,
    LEFT + 76,
    139.5,
    form.otherReason,
    { dotted: true, fontSize: 9.6 }
  );

  const prevRows = [
    ["१.", "एक पटक", "1"],
    ["२.", "दुई पटक", "2"],
    ["३.", "तीन पटक", "3"],
    ["४.", "तीन पटक भन्दा बढी", "4+"],
  ];
  prevRows.forEach(([num, lbl, key], idx) => {
    const ry = 110.5 + idx * 7.2;
    h.text(num, 113, ry, { size: 10.0 });
    h.text(lbl, 121, ry, { size: 10.0 });
    h.drawCheckbox(166, ry - 3.6, form.previousCount === key, 4.0);
  });

  // First Comparison Block: विवरण फरक परेको भएमा
  h.text("विवरण फरक परेको भएमा", LEFT, 151, {
    size: 10.6,
    weight: "600",
    underline: true,
    color: "#000000",
  });

  h.text("फरक परेको विवरण", LEFT, 158.5, { size: 10.2, weight: "600", underline: true });
  h.text("हुनुपर्ने विवरण", 112, 158.5, { size: 10.2, weight: "600", underline: true });

  const wrongVals = [form.wrong1, form.wrong2, form.wrong3];
  const rightVals = [form.correct1, form.correct2, form.correct3];
  ["१.", "२.", "३."].forEach((num, idx) => {
    const ry = 166 + idx * 7.2;
    h.text(num, LEFT + 1, ry, { size: 10.0 });
    h.drawLineWithText(LEFT + 8, LEFT + 68, ry, wrongVals[idx], { dotted: true, fontSize: 9.6 });

    h.text(num, 113, ry, { size: 10.0 });
    h.drawLineWithText(120, 180, ry, rightVals[idx], { dotted: true, fontSize: 9.6 });
  });

  // Mid Instruction Paragraph + Second Comparison Block
  h.text(
    "कार्ड जारी भएको समय र हाल प्रतिलिपि लिन आउँदाको समय बीचमा आफ्नो अन्य कुनै विवरण अद्यावधिक गर्नुपर्ने भए सो",
    LEFT,
    191,
    { size: 10.1 }
  );
  h.text("समेत उल्लेख गर्नुहोस् ।", LEFT, 197, { size: 10.1 });

  h.text("पुरानो कार्डमा भएको विवरण", LEFT, 205, {
    size: 10.2,
    weight: "600",
    underline: true,
  });
  h.text("अद्यावधिक हुनुपर्ने विवरण", 112, 205, {
    size: 10.2,
    weight: "600",
    underline: true,
  });

  const oldVals = [form.oldDetail1, form.oldDetail2, form.oldDetail3];
  const updVals = [form.updatedDetail1, form.updatedDetail2, form.updatedDetail3];
  ["१.", "२.", "३."].forEach((num, idx) => {
    const ry = 212.5 + idx * 7.2;
    h.text(num, LEFT + 1, ry, { size: 10.0 });
    h.drawLineWithText(LEFT + 8, LEFT + 68, ry, oldVals[idx], { dotted: true, fontSize: 9.6 });

    h.text(num, 113, ry, { size: 10.0 });
    h.drawLineWithText(120, 180, ry, updVals[idx], { dotted: true, fontSize: 9.6 });
  });

  // Bottom Boxes: Left = निवेदक, Right = रुजु/प्रमाणित गर्ने अधिकारी
  const boxY = 236.5;
  const boxH = 43.5;
  const leftBoxW = 82;
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(LEFT), h.mm(boxY), h.mm(leftBoxW), h.mm(boxH));

  h.text("निवेदक", LEFT + 3.5, boxY + 6.8, {
    size: 10.4,
    weight: "600",
    underline: true,
    color: "#000000",
  });

  [
    ["नाम/थर", form.applicantName, 15.5],
    ["ठेगाना", form.applicantAddress, 24],
    ["सही", "", 32.5],
    ["सम्पर्क नं.", form.applicantPhone, 40.5],
  ].forEach(([lbl, val, dy]) => {
    const fy = boxY + dy;
    h.text(lbl, LEFT + 3.5, fy, { size: 10.0 });
    h.text(":", LEFT + 21, fy, { size: 10.0 });
    h.drawLineWithText(LEFT + 24, LEFT + leftBoxW - 4, fy, val, {
      dotted: false,
      fontSize: 9.6,
    });
  });

  const offBoxX = 112;
  const offBoxW = RIGHT - offBoxX;
  ctx.strokeRect(h.mm(offBoxX), h.mm(boxY), h.mm(offBoxW), h.mm(boxH));

  h.text("रुजु/प्रमाणित गर्ने अधिकारी", offBoxX + 4, boxY + 6.8, {
    size: 10.4,
    weight: "600",
    underline: true,
    color: "#000000",
  });

  [
    ["पद", 16.5],
    ["दस्तखत", 27.5],
    ["मिति", 38.5],
  ].forEach(([lbl, dy]) => {
    const fy = boxY + dy;
    h.text(lbl, offBoxX + 4, fy, { size: 10.0 });
    h.text(":", offBoxX + 20.5, fy, { size: 10.0 });
    h.drawLineWithText(offBoxX + 23.5, offBoxX + offBoxW - 4, fy, "", { dotted: false });
  });

  return canvas;
}

export function buildReplacementPdfFilename(form = {}) {
  const rawName = String(form.applicantName || "").trim();
  if (!rawName) return "NID_Card_Replacement_Form.pdf";
  const safe = rawName.replace(/[\\/:*?"<>|\s]+/g, "_").replace(/^_+|_+$/g, "");
  return safe ? `NID_Card_Replacement_Form_${safe}.pdf` : "NID_Card_Replacement_Form.pdf";
}

async function createReplacementPdf(form, { autoPrint = false, filenameOverride = "" } = {}) {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }
  const computedFont =
    typeof window !== "undefined"
      ? window.getComputedStyle(document.body).fontFamily || "sans-serif"
      : "sans-serif";

  const sheet = renderReplacementSheet(form, computedFont);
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

  const filename = filenameOverride || buildReplacementPdfFilename(form);
  return { pdf, filename };
}

export async function downloadReplacementA4Pdf(form) {
  const { pdf, filename } = await createReplacementPdf(form);
  pdf.save(filename);
  return filename;
}

export async function downloadBlankReplacementA4Pdf() {
  const { pdf, filename } = await createReplacementPdf(
    {},
    { filenameOverride: "NID_Card_Replacement_Form_Blank.pdf" }
  );
  pdf.save(filename);
  return filename;
}

export async function downloadPrintReplacementPdf(form) {
  const { pdf, filename } = await createReplacementPdf(form, { autoPrint: true });
  pdf.save(filename);
  return filename;
}
