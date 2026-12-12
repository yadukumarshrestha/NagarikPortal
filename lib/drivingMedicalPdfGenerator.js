import { jsPDF } from "jspdf";

const PAGE_W_MM = 210;
const PAGE_H_MM = 297;
const PX_PER_MM = 8; // 203 DPI crisp A4 canvas (1680 x 2376 px)
const LEFT = 18;
const RIGHT = 192;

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

  const setFont = (sizePt = 10.2, weight = "normal", style = "normal") => {
    const px = ((sizePt * 25.4) / 72) * PX_PER_MM;
    ctx.font = `${style} ${weight} ${px.toFixed(2)}px ${fontFamily}`;
  };

  const text = (str, xMm, yMm, opts = {}) => {
    if (!str) return 0;
    const {
      size = 10.2,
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

  const drawLineWithText = (x1, x2, yMm, val = "", fontSize = 10) => {
    ctx.save();
    ctx.strokeStyle = "#374151";
    ctx.lineWidth = mm(0.28);
    ctx.setLineDash([mm(0.55), mm(0.95)]);
    ctx.beginPath();
    ctx.moveTo(mm(x1), mm(yMm));
    ctx.lineTo(mm(x2), mm(yMm));
    ctx.stroke();
    ctx.restore();

    if (val) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(mm(x1), mm(yMm - 5.5), mm(x2 - x1), mm(6.2));
      ctx.clip();
      text(String(val), x1 + 1.2, yMm - 1.0, {
        size: fontSize,
        weight: "500",
        color: "#000000",
      });
      ctx.restore();
    }
  };

  const drawCheckbox = (xMm, yTopMm, checked, label = "", sizeMm = 4.2) => {
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = mm(0.32);
    ctx.strokeRect(mm(xMm), mm(yTopMm), mm(sizeMm), mm(sizeMm));
    if (checked) {
      setFont(9.5, "bold");
      ctx.fillStyle = "#000000";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("✓", mm(xMm + sizeMm / 2), mm(yTopMm + sizeMm / 2 + 0.2));
    }
    if (label) {
      return text(label, xMm + sizeMm + 1.6, yTopMm + sizeMm - 0.5, { size: 9.6 });
    }
    return 0;
  };

  return { mm, text, drawLineWithText, drawCheckbox };
}

function renderDrivingMedicalSheet(form, fontFamily) {
  const { canvas, ctx } = createCanvas();
  const h = createHelpers(ctx, fontFamily);

  // Outer clean header
  h.text("सवारी तथा यातायात व्यवस्था नियमावली अनुसार", PAGE_W_MM / 2, 19, {
    size: 9.8,
    align: "center",
    color: "#374151",
  });
  h.text("सवारी चालक स्वास्थ्य परीक्षण तथा रक्त समूह प्रमाणपत्र फाराम", PAGE_W_MM / 2, 27, {
    size: 13.8,
    weight: "bold",
    align: "center",
    color: "#000000",
  });
  h.text("(Driving Licence Medical, Vision & Blood Group Fitness Form)", PAGE_W_MM / 2, 33.5, {
    size: 10.2,
    weight: "600",
    align: "center",
    underline: true,
    color: "#111827",
  });

  // Top photo box (right) + office / date (left)
  const photoW = 28;
  const photoH = 34;
  const photoX = RIGHT - photoW;
  const photoY = 39;
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.35);
  ctx.strokeRect(h.mm(photoX), h.mm(photoY), h.mm(photoW), h.mm(photoH));
  h.text("हालसालै खिचेको", photoX + photoW / 2, photoY + 15, {
    size: 8.5,
    align: "center",
    color: "#4b5563",
  });
  h.text("पासपोर्ट साइज फोटो", photoX + photoW / 2, photoY + 20, {
    size: 8.5,
    align: "center",
    color: "#4b5563",
  });

  const officeMaxX = photoX - 8;
  h.text("श्री यातायात व्यवस्था कार्यालय,", LEFT, 45, { size: 10.2, weight: "600" });
  const offLblW = h.text("कार्यालय स्थान:", LEFT, 54, { size: 10 });
  h.drawLineWithText(LEFT + offLblW + 2, officeMaxX, 54, form.officeName, 9.8);

  const dateW = h.text("परीक्षण मिति:", LEFT, 63, { size: 10 });
  h.drawLineWithText(LEFT + dateW + 2, LEFT + 70, 63, form.date, 9.8);
  const tokenW = h.text("दर्ता/टोकन नं.:", LEFT + 74, 63, { size: 10 });
  h.drawLineWithText(LEFT + 74 + tokenW + 2, officeMaxX, 63, form.edlvrsNo, 9.8);

  // Section 1: Applicant Details
  h.text("१. निवेदक (आवेदक) को विवरण", LEFT, 80, {
    size: 10.6,
    weight: "bold",
    underline: true,
    color: "#000000",
  });

  const nameW = h.text("पूरा नाम/थर:", LEFT, 89.5, { size: 10 });
  h.drawLineWithText(LEFT + nameW + 2, 128, 89.5, form.applicantName, 9.8);
  const ageW = h.text("उमेर/लिङ्ग:", 131, 89.5, { size: 10 });
  h.drawLineWithText(131 + ageW + 2, RIGHT, 89.5, form.ageSex, 9.8);

  const citW = h.text("नागरिकता नं.:", LEFT, 98.5, { size: 10 });
  h.drawLineWithText(LEFT + citW + 2, 102, 98.5, form.citizenshipNo, 9.8);
  const phW = h.text("सम्पर्क मोबाइल:", 106, 98.5, { size: 10 });
  h.drawLineWithText(106 + phW + 2, RIGHT, 98.5, form.phone, 9.8);

  const addrW = h.text("स्थायी/हालको ठेगाना:", LEFT, 107.5, { size: 10 });
  h.drawLineWithText(LEFT + addrW + 2, RIGHT, 107.5, form.address, 9.8);

  // Vehicle Category & Blood Group row
  h.text("आवेदन सवारी वर्ग (Category):", LEFT, 117.5, { size: 10, weight: "600" });
  const cats = Array.isArray(form.categories) ? form.categories : [];
  const catOptions = [
    ["A", "A (बाइक)"],
    ["K", "K (स्कुटर)"],
    ["B", "B (कार/जिप)"],
    ["Heavy", "C/D/E/F (हेभी)"],
  ];
  let cx = LEFT + 53;
  catOptions.forEach(([key, lbl]) => {
    const lw = h.drawCheckbox(cx, 113.5, cats.includes(key), lbl);
    cx += lw + 9.5;
  });

  // Highlighted Blood Group box
  const bgY = 124;
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(LEFT), h.mm(bgY), h.mm(RIGHT - LEFT), h.mm(12));
  h.text("रक्त समूह (Blood Group):", LEFT + 4, bgY + 7.5, { size: 10.2, weight: "bold" });
  const bgGroups = ["A+", "A-", "B+", "B-", "O+", "O-", "AB+", "AB-"];
  let gx = LEFT + 52;
  bgGroups.forEach((bg) => {
    const lw = h.drawCheckbox(gx, bgY + 3.8, form.bloodGroup === bg, bg, 3.8);
    gx += lw + 7.6;
  });

  // Section 2: Doctor Examination Table
  h.text("२. चिकित्सकद्वारा गरिने स्वास्थ्य तथा दृष्टि परीक्षण विवरण (Medical Check-up)", LEFT, 147, {
    size: 10.6,
    weight: "bold",
    underline: true,
    color: "#000000",
  });

  const tblX = LEFT;
  const tblY = 151.5;
  const tblW = RIGHT - LEFT; // 174mm
  const col1W = 86;
  const col2W = 30;
  const col3W = 32;
  const col4W = tblW - col1W - col2W - col3W; // 26mm

  const rows = [
    {
      key: "vision",
      label: "१. आँखाको दृष्टि परीक्षण (Visual Acuity / Sight)",
      sub: "दायाँ र बायाँ आँखा टाढा/नजिक स्पष्ट देख्ने",
    },
    {
      key: "color",
      label: "२. रङ पहिचान परीक्षण (Colour Blindness)",
      sub: "रातो, हरियो र पहेंलो ट्राफिक बत्ती छुट्याउने क्षमता",
    },
    {
      key: "hearing",
      label: "३. श्रवण तथा शारीरिक सन्तुलन (Hearing & Limbs)",
      sub: "सामान्य आवाज सुन्ने तथा हात-खुट्टाको सन्तुलन",
    },
    {
      key: "general",
      label: "४. रक्तचाप, मानसिक सन्तुलन र छारेरोग जाँच",
      sub: "उच्च/न्यून रक्तचाप वा सवारी चलाउन असर गर्ने रोग",
    },
  ];

  // Table header
  const headH = 10;
  ctx.fillStyle = "#f3f4f6";
  ctx.fillRect(h.mm(tblX), h.mm(tblY), h.mm(tblW), h.mm(headH));
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(tblX), h.mm(tblY), h.mm(tblW), h.mm(headH));

  [col1W, col1W + col2W, col1W + col2W + col3W].forEach((offset) => {
    ctx.beginPath();
    ctx.moveTo(h.mm(tblX + offset), h.mm(tblY));
    ctx.lineTo(h.mm(tblX + offset), h.mm(tblY + headH));
    ctx.stroke();
  });

  h.text("परीक्षणको विषय", tblX + 3, tblY + 6.5, { size: 9.6, weight: "bold" });
  h.text("सामान्य / योग्य", tblX + col1W + col2W / 2, tblY + 6.5, {
    size: 9.2,
    weight: "bold",
    align: "center",
  });
  h.text("चस्मा सहित योग्य", tblX + col1W + col2W + col3W / 2, tblY + 6.5, {
    size: 9.0,
    weight: "bold",
    align: "center",
  });
  h.text("अयोग्य", tblX + col1W + col2W + col3W + col4W / 2, tblY + 6.5, {
    size: 9.2,
    weight: "bold",
    align: "center",
  });

  const rowH = 15;
  rows.forEach((row, idx) => {
    const ry = tblY + headH + idx * rowH;
    ctx.strokeStyle = "#111827";
    ctx.lineWidth = h.mm(0.3);
    ctx.strokeRect(h.mm(tblX), h.mm(ry), h.mm(tblW), h.mm(rowH));
    [col1W, col1W + col2W, col1W + col2W + col3W].forEach((offset) => {
      ctx.beginPath();
      ctx.moveTo(h.mm(tblX + offset), h.mm(ry));
      ctx.lineTo(h.mm(tblX + offset), h.mm(ry + rowH));
      ctx.stroke();
    });

    h.text(row.label, tblX + 3, ry + 6.2, { size: 9.4, weight: "600" });
    h.text(row.sub, tblX + 3, ry + 11.4, { size: 8.3, color: "#4b5563" });

    const val = form.exams?.[row.key] || "";
    h.drawCheckbox(tblX + col1W + col2W / 2 - 2.1, ry + 5.3, val === "fit", "", 4.2);
    h.drawCheckbox(tblX + col1W + col2W + col3W / 2 - 2.1, ry + 5.3, val === "glasses", "", 4.2);
    h.drawCheckbox(tblX + col1W + col2W + col3W + col4W / 2 - 2.1, ry + 5.3, val === "unfit", "", 4.2);
  });

  // Remarks line
  const remY = tblY + headH + rows.length * rowH + 11;
  const remLblW = h.text("चिकित्सकको सिफारिस / कैफियत:", LEFT, remY, { size: 9.8, weight: "600" });
  h.drawLineWithText(LEFT + remLblW + 2, RIGHT, remY, form.remarks, 9.6);

  // Applicant Declaration + Thumbprints & Doctor Stamp Boxes
  const declY = remY + 10;
  h.text(
    "स्व-घोषणा: माथि उल्लिखित मेरो व्यक्तिगत विवरण तथा स्वास्थ्य अवस्था सत्य छन्, कुनै रोग लुकाएको छैन ।",
    LEFT,
    declY,
    { size: 9.2, color: "#1f2937" }
  );

  const boxY = declY + 6;
  const boxH = 44;
  const leftBoxW = 82;
  const rightBoxX = RIGHT - 84;
  const rightBoxW = 84;

  // Applicant box
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(LEFT), h.mm(boxY), h.mm(leftBoxW), h.mm(boxH));
  h.text("निवेदकको दस्तखत र औंठाछाप", LEFT + 4, boxY + 7, {
    size: 9.8,
    weight: "bold",
    underline: true,
  });
  h.text("दस्तखत:", LEFT + 4, boxY + 16.5, { size: 9.4 });
  h.drawLineWithText(LEFT + 19, LEFT + leftBoxW - 4, boxY + 16.5, "");

  // Right / Left Thumbprint boxes
  const tpW = 20;
  const tpH = 19;
  ctx.strokeRect(h.mm(LEFT + 14), h.mm(boxY + 21), h.mm(tpW), h.mm(tpH));
  ctx.strokeRect(h.mm(LEFT + 44), h.mm(boxY + 21), h.mm(tpW), h.mm(tpH));
  h.text("दायाँ", LEFT + 24, boxY + 42.8, { size: 8, align: "center" });
  h.text("बायाँ", LEFT + 54, boxY + 42.8, { size: 8, align: "center" });

  // Doctor Certificate box
  ctx.strokeRect(h.mm(rightBoxX), h.mm(boxY), h.mm(rightBoxW), h.mm(boxH));
  h.text("जाँच गर्ने चिकित्सकको प्रमाणीकरण", rightBoxX + rightBoxW / 2, boxY + 7, {
    size: 9.8,
    weight: "bold",
    align: "center",
    underline: true,
  });

  const docFields = [
    ["चिकित्सकको नाम:", form.doctorName, 16],
    ["NMC दर्ता नं.:", form.nmcNo, 25],
    ["दस्तखत र मिति:", "", 34],
    ["कार्यालय/क्लिनिक छाप:", "", 41.5],
  ];
  docFields.forEach(([lbl, val, dy]) => {
    const lw = h.text(lbl, rightBoxX + 4, boxY + dy, { size: 9.1 });
    h.drawLineWithText(rightBoxX + 5.5 + lw, rightBoxX + rightBoxW - 4, boxY + dy, val, 9.0);
  });

  return canvas;
}

export function buildDrivingMedicalPdfFilename(form = {}) {
  const rawName = String(form.applicantName || "").trim();
  if (!rawName) return "Driving_Licence_Medical_Form.pdf";
  const safe = rawName.replace(/[\\/:*?"<>|\s]+/g, "_").replace(/^_+|_+$/g, "");
  return safe ? `Driving_Licence_Medical_Form_${safe}.pdf` : "Driving_Licence_Medical_Form.pdf";
}

async function createDrivingMedicalPdf(form, { autoPrint = false, filenameOverride = "" } = {}) {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }
  const computedFont =
    typeof window !== "undefined"
      ? window.getComputedStyle(document.body).fontFamily || "sans-serif"
      : "sans-serif";

  const sheet = renderDrivingMedicalSheet(form, computedFont);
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

  const filename = filenameOverride || buildDrivingMedicalPdfFilename(form);
  return { pdf, filename };
}

export async function downloadDrivingMedicalA4Pdf(form) {
  const { pdf, filename } = await createDrivingMedicalPdf(form);
  pdf.save(filename);
  return filename;
}

export async function downloadBlankDrivingMedicalA4Pdf() {
  const { pdf, filename } = await createDrivingMedicalPdf(
    {},
    { filenameOverride: "Driving_Licence_Medical_Form_Blank.pdf" }
  );
  pdf.save(filename);
  return filename;
}

export async function downloadPrintDrivingMedicalPdf(form) {
  const { pdf, filename } = await createDrivingMedicalPdf(form, { autoPrint: true });
  pdf.save(filename);
  return filename;
}
