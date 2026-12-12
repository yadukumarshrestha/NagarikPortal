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

function renderDrivingApplicationSheet(form, fontFamily) {
  const { canvas, ctx } = createCanvas();
  const h = createHelpers(ctx, fontFamily);

  // Header
  h.text("सवारी तथा यातायात व्यवस्था ऐन, २०४९ र नियमावली, २०५४ बमोजिम", PAGE_W_MM / 2, 19, {
    size: 9.6,
    align: "center",
    color: "#374151",
  });
  h.text("सवारी चालक अनुमतिपत्र नवीकरण / वर्ग थप / प्रतिलिपि दरखास्त फाराम", PAGE_W_MM / 2, 27, {
    size: 13.2,
    weight: "bold",
    align: "center",
    color: "#000000",
  });
  h.text("(Driving Licence Renewal, Category Add & Replacement Application)", PAGE_W_MM / 2, 33, {
    size: 9.8,
    weight: "600",
    align: "center",
    underline: true,
    color: "#111827",
  });

  // Top salutation + Date + Photo Box
  const photoW = 27;
  const photoH = 33;
  const photoX = RIGHT - photoW;
  const photoY = 39;
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.35);
  ctx.strokeRect(h.mm(photoX), h.mm(photoY), h.mm(photoW), h.mm(photoH));
  h.text("फोटो", photoX + photoW / 2, photoY + 17.5, { size: 9, align: "center", color: "#4b5563" });

  h.text("श्री कार्यालय प्रमुख ज्यू,", LEFT, 44, { size: 10.4, weight: "600" });
  const offW = h.text("यातायात व्यवस्था कार्यालय,", LEFT, 52, { size: 10.2 });
  h.drawLineWithText(LEFT + offW + 2, photoX - 8, 52, form.officeName, 10);
  const distW = h.text("जिल्ला/स्थान:", LEFT, 60, { size: 10 });
  h.drawLineWithText(LEFT + distW + 2, 118, 60, form.officeDistrict, 10);
  const mitiW = h.text("मिति:", 122, 60, { size: 10 });
  h.drawLineWithText(122 + mitiW + 2, photoX - 8, 60, form.date, 10);

  // Subject
  h.text(
    "विषयः सवारी चालक अनुमतिपत्र नवीकरण / सवारी वर्ग थप / प्रतिलिपि पाउँ ।",
    PAGE_W_MM / 2,
    78,
    { size: 11.2, weight: "bold", align: "center", underline: true, color: "#000000" }
  );

  // Application Type Box
  const typeY = 83;
  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(LEFT), h.mm(typeY), h.mm(RIGHT - LEFT), h.mm(12));
  h.text("निवेदनको प्रकार:", LEFT + 4, typeY + 7.5, { size: 10, weight: "bold" });
  const appTypes = [
    ["renewal", "नवीकरण (Renewal)"],
    ["category-add", "सवारी वर्ग थप (Category Add)"],
    ["replacement", "हराएको / बिग्रिएको प्रतिलिपि"],
  ];
  let tx = LEFT + 38;
  appTypes.forEach(([key, lbl]) => {
    const lw = h.drawCheckbox(tx, typeY + 3.8, form.appType === key, lbl, 4.0);
    tx += lw + 9;
  });

  // Body Text
  h.text("महोदय,", LEFT, 104, { size: 10.2 });
  h.text(
    "मेरो नाममा जारी भएको देहायको सवारी चालक अनुमतिपत्र नियमानुसार नवीकरण / वर्ग थप / प्रतिलिपि",
    LEFT + 10,
    111,
    { size: 9.8 }
  );
  h.text(
    "उपलब्ध गराइदिनु हुन आवश्यक कागजात तथा राजस्व शुल्क रसिद सहित यो निवेदन पेश गरेको छु ।",
    LEFT,
    118,
    { size: 9.8 }
  );

  // Section 1: Licence Details
  h.text("१. हालको सवारी चालक अनुमतिपत्र र आवेदन विवरण", LEFT, 129, {
    size: 10.4,
    weight: "bold",
    underline: true,
    color: "#000000",
  });

  const licW = h.text("लाइसेन्स नं.:", LEFT, 138, { size: 10 });
  h.drawLineWithText(LEFT + licW + 2, 104, 138, form.licenceNo, 9.8);
  const edW = h.text("EDLVRS दर्ता/टोकन नं.:", 108, 138, { size: 10 });
  h.drawLineWithText(108 + edW + 2, RIGHT, 138, form.edlvrsRefNo, 9.8);

  const issW = h.text("जारी मिति:", LEFT, 146.5, { size: 10 });
  h.drawLineWithText(LEFT + issW + 2, 104, 146.5, form.issueDate, 9.8);
  const expW = h.text("म्याद सकिने मिति:", 108, 146.5, { size: 10 });
  h.drawLineWithText(108 + expW + 2, RIGHT, 146.5, form.expiryDate, 9.8);

  const curCatW = h.text("भएको सवारी वर्ग:", LEFT, 155, { size: 10 });
  h.drawLineWithText(LEFT + curCatW + 2, 104, 155, form.existingCategories, 9.8);
  const reqCatW = h.text("चाहेको / थप वर्ग:", 108, 155, { size: 10 });
  h.drawLineWithText(108 + reqCatW + 2, RIGHT, 155, form.requestedCategory, 9.8);

  // Section 2: Applicant Details
  h.text("२. निवेदकको व्यक्तिगत विवरण", LEFT, 167, {
    size: 10.4,
    weight: "bold",
    underline: true,
    color: "#000000",
  });

  const nameW = h.text("पूरा नाम/थर:", LEFT, 176, { size: 10 });
  h.drawLineWithText(LEFT + nameW + 2, 114, 176, form.applicantName, 9.8);
  const citW = h.text("नागरिकता नं.:", 118, 176, { size: 10 });
  h.drawLineWithText(118 + citW + 2, RIGHT, 176, form.citizenshipNo, 9.8);

  const fatW = h.text("बुबा/पतिको नाम:", LEFT, 184.5, { size: 10 });
  h.drawLineWithText(LEFT + fatW + 2, 114, 184.5, form.fatherName, 9.8);
  const phW = h.text("सम्पर्क मोबाइल:", 118, 184.5, { size: 10 });
  h.drawLineWithText(118 + phW + 2, RIGHT, 184.5, form.phone, 9.8);

  const addrW = h.text("स्थायी/हालको ठेगाना:", LEFT, 193, { size: 10 });
  h.drawLineWithText(LEFT + addrW + 2, RIGHT, 193, form.address, 9.8);

  const rsnW = h.text("प्रतिलिपि/आवेदन कारण:", LEFT, 201.5, { size: 10 });
  h.drawLineWithText(LEFT + rsnW + 2, RIGHT, 201.5, form.reasonNote, 9.8);

  // Section 3: Documents Attached Checklist
  h.text("३. संलग्न कागजातहरू (संलग्न गरिएकामा ✓ लगाउनुहोस्)", LEFT, 213, {
    size: 10.2,
    weight: "bold",
    underline: true,
    color: "#000000",
  });
  const docs = form.attachedDocs || {};
  h.drawCheckbox(LEFT, 217, Boolean(docs.citizenship), "सक्कल नेपाली नागरिकता प्रमाणपत्र र प्रतिलिपि");
  h.drawCheckbox(
    LEFT + 92,
    217,
    Boolean(docs.oldLicence),
    "पुरानो लाइसेन्स / हराएकोमा ट्राफिक प्रहरी सिफारिस"
  );
  h.drawCheckbox(LEFT, 224.5, Boolean(docs.medical), "स्वास्थ्य परीक्षण तथा रक्त समूह प्रमाणपत्र");
  h.drawCheckbox(
    LEFT + 92,
    224.5,
    Boolean(docs.receipt),
    "EDLVRS अनलाइन स्लिप र राजस्व शुल्क रसिद"
  );

  // Bottom Applicant Signature & Office Verification Boxes
  const boxY = 236;
  const boxH = 44;
  const leftW = 86;
  const rightX = RIGHT - 82;
  const rightW = 82;

  ctx.strokeStyle = "#111827";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(LEFT), h.mm(boxY), h.mm(leftW), h.mm(boxH));
  h.text("निवेदकको दस्तखत र औंठाछाप", LEFT + 4, boxY + 7, {
    size: 9.8,
    weight: "bold",
    underline: true,
  });
  h.text("दस्तखत:", LEFT + 4, boxY + 16, { size: 9.4 });
  h.drawLineWithText(LEFT + 19, LEFT + leftW - 4, boxY + 16, "");
  ctx.strokeRect(h.mm(LEFT + 14), h.mm(boxY + 20.5), h.mm(21), h.mm(19));
  ctx.strokeRect(h.mm(LEFT + 46), h.mm(boxY + 20.5), h.mm(21), h.mm(19));
  h.text("दायाँ", LEFT + 24.5, boxY + 42.5, { size: 8, align: "center" });
  h.text("बायाँ", LEFT + 56.5, boxY + 42.5, { size: 8, align: "center" });

  ctx.strokeRect(h.mm(rightX), h.mm(boxY), h.mm(rightW), h.mm(boxH));
  h.text("कार्यालय प्रयोजनको लागि", rightX + rightW / 2, boxY + 7, {
    size: 9.8,
    weight: "bold",
    align: "center",
    underline: true,
  });
  [
    ["रसिद नं. / शुल्क:", 16],
    ["रुजु गर्ने कर्मचारी:", 25],
    ["स्वीकृत गर्ने अधिकारी:", 34],
    ["मिति र कार्यालय छाप:", 41.5],
  ].forEach(([lbl, dy]) => {
    const lw = h.text(lbl, rightX + 4, boxY + dy, { size: 9.1 });
    h.drawLineWithText(rightX + 5.5 + lw, rightX + rightW - 4, boxY + dy, "");
  });

  return canvas;
}

export function buildDrivingApplicationPdfFilename(form = {}) {
  const rawName = String(form.applicantName || "").trim();
  if (!rawName) return "Driving_Licence_Application_Form.pdf";
  const safe = rawName.replace(/[\\/:*?"<>|\s]+/g, "_").replace(/^_+|_+$/g, "");
  return safe ? `Driving_Licence_Application_Form_${safe}.pdf` : "Driving_Licence_Application_Form.pdf";
}

async function createDrivingApplicationPdf(form, { autoPrint = false, filenameOverride = "" } = {}) {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }
  const computedFont =
    typeof window !== "undefined"
      ? window.getComputedStyle(document.body).fontFamily || "sans-serif"
      : "sans-serif";

  const sheet = renderDrivingApplicationSheet(form, computedFont);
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

  const filename = filenameOverride || buildDrivingApplicationPdfFilename(form);
  return { pdf, filename };
}

export async function downloadDrivingApplicationA4Pdf(form) {
  const { pdf, filename } = await createDrivingApplicationPdf(form);
  pdf.save(filename);
  return filename;
}

export async function downloadBlankDrivingApplicationA4Pdf() {
  const { pdf, filename } = await createDrivingApplicationPdf(
    {},
    { filenameOverride: "Driving_Licence_Application_Form_Blank.pdf" }
  );
  pdf.save(filename);
  return filename;
}

export async function downloadPrintDrivingApplicationPdf(form) {
  const { pdf, filename } = await createDrivingApplicationPdf(form, { autoPrint: true });
  pdf.save(filename);
  return filename;
}
