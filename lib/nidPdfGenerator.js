import { jsPDF } from "jspdf";

const PAGE_W_MM = 210;
const PAGE_H_MM = 297;
const PX_PER_MM = 8; // 203 DPI crisp A4 rendering (1680 x 2376 px)
const LEFT = 16;
const RIGHT = 194;

const CITIZENSHIP_TYPES = [
  "जन्मसिद्ध",
  "जन्मको आधारमा",
  "वंशज",
  "सम्मानार्थ",
  "अंगीकृत",
  "वैवाहिक अंगीकृत",
];

const MARITAL_STATUSES = ["विवाहित", "अविवाहित", "अन्य"];

const OFFICIAL_DOCS = [
  "(क) नेपाली नागरिकताको प्रमाणपत्रको सक्कल ।",
  "(ख) बाबु/आमाको नागरिकताको प्रतिलिपि उपलब्ध भएसम्म ।",
  "(ग) नागरिकताको प्रमाणपत्रमा जन्ममिति नखुलेको हकमा सो खुल्ने प्रमाण पत्र वा गाउँपालिका/नगरपालिकाको सिफारिस ।",
  "(घ) राहदानी लिएको भए सोको सक्कल वा प्रतिलिपि ।",
  "(ङ) बसाइँ-सराइ गरेकाहरूको हकमा बसाइसराई प्रमाणपत्र ।",
  "(च) विवाहितको हकमा नागरिकतामा पति/पत्नीको नाम उल्लेख नभएमा विवाह दर्ता प्रमाणपत्र अनिवार्य ।",
];

const DATE_PH = ["Y", "Y", "Y", "Y", "M", "M", "D", "D"];

function createSheetHelpers(ctx, fontFamily) {
  const mm = (v) => v * PX_PER_MM;

  const setFont = (sizePt = 9.8, weight = "normal", style = "normal") => {
    const px = (sizePt * 25.4) / 72 * PX_PER_MM;
    ctx.font = `${style} ${weight} ${px.toFixed(2)}px ${fontFamily}`;
  };

  const text = (str, xMm, yMm, opts = {}) => {
    if (!str) return 0;
    const {
      size = 9.8,
      weight = "normal",
      style = "normal",
      color = "#111827",
      align = "left",
      underline = false,
    } = opts;
    setFont(size, weight, style);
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
      ctx.lineWidth = mm(0.25);
      ctx.beginPath();
      ctx.moveTo(mm(startX), mm(yMm + 0.8));
      ctx.lineTo(mm(startX + widthMm), mm(yMm + 0.8));
      ctx.stroke();
    }
    return widthMm;
  };

  const drawInputBox = (xMm, yTopMm, wMm, hMm, val = "") => {
    ctx.strokeStyle = "#374151";
    ctx.lineWidth = mm(0.28);
    ctx.strokeRect(mm(xMm), mm(yTopMm), mm(wMm), mm(hMm));
    if (val) {
      ctx.save();
      ctx.beginPath();
      ctx.rect(mm(xMm + 0.6), mm(yTopMm), mm(wMm - 1.2), mm(hMm));
      ctx.clip();
      setFont(9.5, "500");
      ctx.fillStyle = "#000000";
      ctx.textAlign = "left";
      ctx.textBaseline = "middle";
      ctx.fillText(String(val), mm(xMm + 1.4), mm(yTopMm + hMm / 2 + 0.3));
      ctx.restore();
    }
  };

  const drawDateBoxes = (xMm, yTopMm, val = "", cellW = 4.4, cellH = 5.0) => {
    const clean = String(val || "").replace(/[^0-9०-९]/g, "").slice(0, 8);
    for (let i = 0; i < 8; i += 1) {
      const cx = xMm + i * cellW;
      ctx.strokeStyle = "#374151";
      ctx.lineWidth = mm(0.26);
      ctx.strokeRect(mm(cx), mm(yTopMm), mm(cellW), mm(cellH));

      const ch = clean[i];
      if (ch) {
        setFont(9.2, "600");
        ctx.fillStyle = "#000000";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(ch, mm(cx + cellW / 2), mm(yTopMm + cellH / 2 + 0.25));
      } else {
        setFont(7.2, "normal");
        ctx.fillStyle = "#9ca3af";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(DATE_PH[i], mm(cx + cellW / 2), mm(yTopMm + cellH / 2 + 0.2));
      }
    }
  };

  const drawCheckbox = (xMm, yTopMm, checked, label) => {
    const boxSize = 3.2;
    ctx.strokeStyle = "#1f2937";
    ctx.lineWidth = mm(0.28);
    ctx.strokeRect(mm(xMm), mm(yTopMm), mm(boxSize), mm(boxSize));
    if (checked) {
      ctx.strokeStyle = "#000000";
      ctx.lineWidth = mm(0.45);
      ctx.beginPath();
      ctx.moveTo(mm(xMm + 0.6), mm(yTopMm + 1.65));
      ctx.lineTo(mm(xMm + 1.35), mm(yTopMm + 2.55));
      ctx.lineTo(mm(xMm + 2.65), mm(yTopMm + 0.65));
      ctx.stroke();
    }
    const lblW = text(label, xMm + boxSize + 1.4, yTopMm + 2.8, { size: 9.4 });
    return boxSize + 1.4 + lblW;
  };

  const drawPairRow = (yBase, leftLabel, leftVal, rightLabel, rightVal, opts = {}) => {
    const {
      leftLabelX = LEFT,
      leftColonX = 42,
      leftBoxX = 44.5,
      leftBoxW = 50,
      rightLabelX = 112,
      rightColonX = 138,
      rightBoxX = 140.5,
      rightBoxW = 53.5,
      showRight = true,
      rightDate = false,
      leftDate = false,
    } = opts;

    if (leftLabel) text(leftLabel, leftLabelX, yBase, { size: 9.6 });
    text(":", leftColonX, yBase, { size: 9.6 });
    if (leftDate) {
      drawDateBoxes(leftBoxX, yBase - 3.7, leftVal);
    } else {
      drawInputBox(leftBoxX, yBase - 3.7, leftBoxW, 5.0, leftVal);
    }

    if (showRight) {
      if (rightLabel) text(rightLabel, rightLabelX, yBase, { size: 9.5 });
      text(":", rightColonX, yBase, { size: 9.5 });
      if (rightDate) {
        drawDateBoxes(rightBoxX, yBase - 3.7, rightVal);
      } else {
        drawInputBox(rightBoxX, yBase - 3.7, rightBoxW, 5.0, rightVal);
      }
    }
  };

  const drawAddressBlock = (yStart, prefixData, diffNote = true) => {
    let y = yStart;
    if (diffNote) {
      const w = text("ठेगाना", LEFT, y, { size: 9.6, weight: "bold", underline: true });
      text(" (आवेदकको ठेगाना भन्दा फरक ठेगाना भएमा मात्र भर्नुहोस् ।)", LEFT + w, y, {
        size: 9.2,
        style: "italic",
      });
      y += 6.0;
    }

    drawPairRow(y, "प्रदेश", prefixData.province, "जिल्ला", prefixData.district, {
      rightColonX: 128,
      rightBoxX: 130.5,
      rightBoxW: 63.5,
    });
    y += 6.4;
    drawPairRow(y, "गा.पा./न.पा.", prefixData.municipality, "वडा नं.", prefixData.ward, {
      rightColonX: 128,
      rightBoxX: 130.5,
      rightBoxW: 63.5,
    });
    y += 6.4;
    drawPairRow(y, "गाउँ टोल", prefixData.tole, "", "", { showRight: false });
    return y;
  };

  const measure = (str, sizePt = 9.6, weight = "normal") => {
    setFont(sizePt, weight);
    return ctx.measureText(str).width / PX_PER_MM;
  };

  return {
    mm,
    text,
    drawInputBox,
    drawDateBoxes,
    drawCheckbox,
    drawPairRow,
    drawAddressBlock,
    measure,
  };
}

function createA4Canvas() {
  const canvas = document.createElement("canvas");
  canvas.width = PAGE_W_MM * PX_PER_MM;
  canvas.height = PAGE_H_MM * PX_PER_MM;
  const ctx = canvas.getContext("2d");
  ctx.fillStyle = "#ffffff";
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  return { canvas, ctx };
}

function renderPage1(form, fontFamily) {
  const { canvas, ctx } = createA4Canvas();
  const h = createSheetHelpers(ctx, fontFamily);

  // Header
  h.text("राष्ट्रिय परिचयपत्रको लागि निवेदन फाराम", PAGE_W_MM / 2, 22, {
    size: 15,
    weight: "bold",
    align: "center",
    color: "#000000",
  });
  h.text("(नेपाली नागरिकता प्राप्त व्यक्तिको लागि मात्र)", PAGE_W_MM / 2, 27.5, {
    size: 9.5,
    align: "center",
  });

  // Salutation
  h.text("श्रीमान् महानिर्देशकज्यू,", LEFT, 33.5, { size: 9.8 });
  h.text("राष्ट्रिय परिचयपत्र तथा पञ्जीकरण विभाग,", LEFT, 38.5, { size: 9.8 });
  h.text("सिंहदरबार, काठमाडौँ ।", LEFT, 43.5, { size: 9.8 });
  h.text("विषयः- नेपाली राष्ट्रिय परिचयपत्र पाऊँ ।", PAGE_W_MM / 2, 49.5, {
    size: 10.5,
    weight: "bold",
    align: "center",
    underline: true,
    color: "#000000",
  });
  h.text("महोदय,", LEFT, 55, { size: 9.8 });
  h.text(
    "म नेपाली नागरिक भएकोले देहायको विवरण खोली राष्ट्रिय परिचयपत्र पाउनको लागि यो निवेदन पेश गरेको छु । मैले यसअघि",
    LEFT + 11,
    60.5,
    { size: 9.6 }
  );
  h.text("राष्ट्रिय परिचयपत्र लिएको छैन ।", LEFT, 65.3, { size: 9.6 });

  // १. राष्ट्रिय परिचय नं.
  const ninW = h.text("१.राष्ट्रिय परिचय नं./National Identity Number(NIN)", LEFT, 71.5, {
    size: 10,
    weight: "bold",
    color: "#000000",
  });
  h.drawInputBox(LEFT + ninW + 2.5, 67.6, 54, 5.2, form.nin);

  // २. आवेदकको व्यक्तिगत विवरण
  h.text("२.आवेदकको व्यक्तिगत विवरण", LEFT, 78.2, {
    size: 10,
    weight: "bold",
    color: "#000000",
  });
  h.drawPairRow(84.2, "पहिलो नाम", form.npFirstName, "First Name", form.enFirstName);
  h.drawPairRow(90.6, "बीचको नाम", form.npMiddleName, "Middle Name", form.enMiddleName);
  h.drawPairRow(97.0, "थर", form.npLastName, "Last Name", form.enLastName);
  h.drawPairRow(103.4, "जन्म मिति (वि.सं.)", form.dobBs, "Date of Birth (AD)", form.dobAd, {
    leftDate: true,
    rightDate: true,
  });

  // Citizenship row
  let cx = LEFT;
  cx += h.text("नागरिकता प्रमाणपत्र नं.", cx, 110.2, { size: 9.5 }) + 1.5;
  h.drawInputBox(cx, 106.5, 31, 5.0, form.citNo);
  cx += 33;
  cx += h.text("नागरिकता जारी मिति :", cx, 110.2, { size: 9.5 }) + 1.5;
  h.drawDateBoxes(cx, 106.5, form.citIssueDate, 4.2, 5.0);
  cx += 8 * 4.2 + 2.5;
  cx += h.text("जारी जिल्ला:", cx, 110.2, { size: 9.5 }) + 1.5;
  h.drawInputBox(cx, 106.5, Math.max(18, RIGHT - cx), 5.0, form.citIssueDistrict);

  // Citizenship Type Checkboxes
  const ctW = h.text("नागरिकताको किसिम:", LEFT, 117.2, { size: 9.5 });
  let cbx = LEFT + ctW + 3;
  for (const type of CITIZENSHIP_TYPES) {
    const used = h.drawCheckbox(cbx, 114.2, form.citType === type, type);
    cbx += used + 4.5;
  }

  // Birth Place
  const bpW = h.text("जन्म स्थानः", LEFT, 123.6, { size: 9.5 });
  h.drawInputBox(LEFT + bpW + 2, 119.9, 88, 5.0, form.birthPlace);

  // Previous Nationality Row
  let px = LEFT;
  px +=
    h.text("(पहिले अन्य देशको नागरिक भएमा) अघिल्लो नागरिकता त्याग मितिः", px, 130.2, {
      size: 9.2,
    }) + 1.5;
  h.drawDateBoxes(px, 126.5, form.prevCitRenounceDate, 4.0, 5.0);
  px += 8 * 4.0 + 2.5;
  px += h.text("अघिल्लो राष्ट्रियता (देशको नाम):", px, 130.2, { size: 9.2 }) + 1.5;
  h.drawInputBox(px, 126.5, Math.max(15, RIGHT - px), 5.0, form.prevNationality);

  // ३. ठेगाना
  h.text("३.ठेगाना", LEFT, 137.2, { size: 10, weight: "bold", color: "#000000" });
  h.text("स्थायी", 68, 137.2, { size: 9.8, weight: "bold", align: "center" });
  h.text("अस्थायी (स्थायी ठेगाना भन्दा फरक भएमा मात्र भर्नुहोस् ।)", 110, 137.2, {
    size: 9.5,
    weight: "bold",
  });

  const addrRows = [
    ["प्रदेश", form.permProvince, "", form.tempProvince],
    ["जिल्ला", form.permDistrict, "", form.tempDistrict],
    ["गा.पा./न.पा.", form.permMunicipality, "", form.tempMunicipality],
    ["वडा नं.", form.permWard, "", form.tempWard],
    ["गाउँ टोल", form.permTole, "", form.tempTole],
    ["फोन नं.", form.permPhone, "मोवाइल नं.", form.tempMobile],
  ];
  addrRows.forEach(([lLbl, lVal, rLbl, rVal], idx) => {
    const y = 143.5 + idx * 6.4;
    h.drawPairRow(y, lLbl, lVal, rLbl, rVal, {
      rightLabelX: 112,
      rightColonX: 132,
      rightBoxX: 134.5,
      rightBoxW: 59.5,
    });
  });

  // ४. अन्य विवरण
  h.text("४.अन्य विवरण", LEFT, 182.8, { size: 10, weight: "bold", color: "#000000" });

  h.text("जात", LEFT, 188.8, { size: 9.5 });
  h.text(":", 42, 188.8, { size: 9.5 });
  h.drawInputBox(44.5, 185.1, 35, 5.0, form.caste);

  h.text("लिङ्ग :", 95, 188.8, { size: 9.5 });
  h.drawInputBox(107, 185.1, 32, 5.0, form.gender);

  h.text("धर्म :", 148, 188.8, { size: 9.5 });
  h.drawInputBox(158, 185.1, 36, 5.0, form.religion);

  h.drawPairRow(195.2, "शैक्षिक योग्यता", form.education, "पेशा", form.occupation, {
    rightLabelX: 100,
    rightColonX: 110,
    rightBoxX: 112.5,
    rightBoxW: 36,
  });

  h.text("वैवाहिक स्थिति", LEFT, 201.6, { size: 9.5 });
  h.text(":", 42, 201.6, { size: 9.5 });
  let mx = 45;
  for (const m of MARITAL_STATUSES) {
    const used = h.drawCheckbox(mx, 198.6, form.maritalStatus === m, m);
    mx += used + 8;
  }

  const gW = h.text("पितृत्वको ठेगान नभएको हकमा संरक्षकको नामः", LEFT, 208.2, { size: 9.5 });
  h.drawInputBox(LEFT + gW + 2, 204.5, 62, 5.0, form.guardianName);

  // ५. बाबु/पिताको विवरण
  h.text("५.बाबु/पिताको विवरण", LEFT, 215.2, { size: 10, weight: "bold", color: "#000000" });

  let fx = LEFT;
  fx += h.text("नागरिकता प्रमाणपत्र नं.:", fx, 221.4, { size: 9.5 }) + 1.5;
  h.drawInputBox(fx, 217.7, 32, 5.0, form.fatherCitNo);
  fx += 34;
  fx += h.text("जारी मितिः", fx, 221.4, { size: 9.5 }) + 1.5;
  h.drawDateBoxes(fx, 217.7, form.fatherCitIssueDate, 4.2, 5.0);
  fx += 8 * 4.2 + 2.5;
  fx += h.text("जारी जिल्लाः", fx, 221.4, { size: 9.5 }) + 1.5;
  h.drawInputBox(fx, 217.7, Math.max(18, RIGHT - fx), 5.0, form.fatherCitDistrict);

  const fNinW = h.text("राष्ट्रिय परिचय नं./NIN:", LEFT, 227.8, { size: 9.5 });
  h.drawInputBox(LEFT + fNinW + 2, 224.1, 44, 5.0, form.fatherNin);

  h.drawPairRow(234.4, "पहिलो नाम", form.fatherNpFirst, "First Name", form.fatherEnFirst);
  h.drawPairRow(240.8, "बीचको नाम", form.fatherNpMiddle, "Middle Name", form.fatherEnMiddle);
  h.drawPairRow(247.2, "थर", form.fatherNpLast, "Last Name", form.fatherEnLast);

  const afterFatherAddrY = h.drawAddressBlock(253.8, {
    province: form.fatherProvince,
    district: form.fatherDistrict,
    municipality: form.fatherMunicipality,
    ward: form.fatherWard,
    tole: form.fatherTole,
  });

  const fForW = h.text("बाबु विदेशी भए बाबु नागरिक रहेको मुलुकको नाम :", LEFT, afterFatherAddrY + 7.2, {
    size: 9.5,
  });
  h.drawInputBox(
    LEFT + fForW + 2.5,
    afterFatherAddrY + 3.5,
    Math.max(30, RIGHT - (LEFT + fForW + 2.5)),
    5.0,
    form.fatherForeignCountry
  );

  return canvas;
}

function renderPage2(form, fontFamily) {
  const { canvas, ctx } = createA4Canvas();
  const h = createSheetHelpers(ctx, fontFamily);

  // ६. आमाको विवरण
  h.text("६.आमाको विवरण", LEFT, 22, { size: 10, weight: "bold", color: "#000000" });

  let mx = LEFT;
  mx += h.text("नागरिकता प्रमाणपत्र नं.:", mx, 28.2, { size: 9.5 }) + 1.5;
  h.drawInputBox(mx, 24.5, 32, 5.0, form.motherCitNo);
  mx += 34;
  mx += h.text("जारी मितिः", mx, 28.2, { size: 9.5 }) + 1.5;
  h.drawDateBoxes(mx, 24.5, form.motherCitIssueDate, 4.2, 5.0);
  mx += 8 * 4.2 + 2.5;
  mx += h.text("जारी जिल्लाः", mx, 28.2, { size: 9.5 }) + 1.5;
  h.drawInputBox(mx, 24.5, Math.max(18, RIGHT - mx), 5.0, form.motherCitDistrict);

  const mNinW = h.text("राष्ट्रिय परिचय नं./NIN:", LEFT, 34.6, { size: 9.5 });
  h.drawInputBox(LEFT + mNinW + 2, 30.9, 44, 5.0, form.motherNin);

  h.drawPairRow(41.2, "पहिलो नाम", form.motherNpFirst, "First Name", form.motherEnFirst);
  h.drawPairRow(47.6, "बीचको नाम", form.motherNpMiddle, "Middle Name", form.motherEnMiddle);
  h.drawPairRow(54.0, "थर", form.motherNpLast, "Last Name", form.motherEnLast);

  const afterMotherAddrY = h.drawAddressBlock(60.6, {
    province: form.motherProvince,
    district: form.motherDistrict,
    municipality: form.motherMunicipality,
    ward: form.motherWard,
    tole: form.motherTole,
  });

  const mForW = h.text("आमा विदेशी भए आमा नागरिक रहेको मुलुकको नाम :", LEFT, afterMotherAddrY + 7.2, {
    size: 9.5,
  });
  h.drawInputBox(
    LEFT + mForW + 2.5,
    afterMotherAddrY + 3.5,
    Math.max(30, RIGHT - (LEFT + mForW + 2.5)),
    5.0,
    form.motherForeignCountry
  );

  // ७. हजुरबुबाको विवरण
  h.text("७.हजुरबुबाको विवरण", LEFT, 93.5, { size: 10, weight: "bold", color: "#000000" });
  h.drawPairRow(99.5, "पहिलो नाम", form.gfNpFirst, "First Name", form.gfEnFirst);
  h.drawPairRow(105.9, "बीचको नाम", form.gfNpMiddle, "Middle Name", form.gfEnMiddle);
  h.drawPairRow(112.3, "थर", form.gfNpLast, "Last Name", form.gfEnLast);

  // ८. हजुरआमाको विवरण
  h.text("८.हजुरआमाको विवरण", LEFT, 119.8, { size: 10, weight: "bold", color: "#000000" });
  h.drawPairRow(125.8, "पहिलो नाम", form.gmNpFirst, "First Name", form.gmEnFirst);
  h.drawPairRow(132.2, "बीचको नाम", form.gmNpMiddle, "Middle Name", form.gmEnMiddle);
  h.drawPairRow(138.6, "थर", form.gmNpLast, "Last Name", form.gmEnLast);

  // ९. पति/पत्नीको विवरण
  h.text("९.पति/पत्नीको विवरण", LEFT, 146.0, { size: 10, weight: "bold", color: "#000000" });
  h.drawPairRow(152.0, "पहिलो नाम", form.spouseNpFirst, "First Name", form.spouseEnFirst);
  h.drawPairRow(158.4, "बीचको नाम", form.spouseNpMiddle, "Middle Name", form.spouseEnMiddle);
  h.drawPairRow(164.8, "थर", form.spouseNpLast, "Last Name", form.spouseEnLast);

  const afterSpouseAddrY = h.drawAddressBlock(171.4, {
    province: form.spouseProvince,
    district: form.spouseDistrict,
    municipality: form.spouseMunicipality,
    ward: form.spouseWard,
    tole: form.spouseTole,
  });

  // Declaration
  const declY = afterSpouseAddrY + 8.5;
  h.text("मैले माथि उल्लेख गरेको व्यहोरा साँचो हो । झुट्टा ठहरे कानून बमोजिम सहुँला बुझाउँला ।", LEFT, declY, {
    size: 9.8,
  });

  // Thumbprint, Applicant Sign, Verifying Officer
  const boxTopY = declY + 6.5;

  // Left: औँठाको छाप table
  h.text("औँठाको छाप", LEFT + 24, boxTopY - 1.5, { size: 9.4, align: "center" });
  ctx.strokeStyle = "#1f2937";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(LEFT), h.mm(boxTopY), h.mm(48), h.mm(24.5));
  ctx.beginPath();
  ctx.moveTo(h.mm(LEFT + 24), h.mm(boxTopY));
  ctx.lineTo(h.mm(LEFT + 24), h.mm(boxTopY + 24.5));
  ctx.moveTo(h.mm(LEFT), h.mm(boxTopY + 5.5));
  ctx.lineTo(h.mm(LEFT + 48), h.mm(boxTopY + 5.5));
  ctx.stroke();
  h.text("दायाँ", LEFT + 12, boxTopY + 4.0, { size: 9.0, align: "center" });
  h.text("बायाँ", LEFT + 36, boxTopY + 4.0, { size: 9.0, align: "center" });

  // Center: भवदीय
  h.text("भवदीय,", 74, boxTopY + 4.5, { size: 9.5 });
  h.text("निवेदकको दस्तखतः- .................................", 74, boxTopY + 12.5, { size: 9.5 });
  const dateLblW = h.text("मितिः", 74, boxTopY + 21.0, { size: 9.5 });
  if (form.signDate) {
    h.text(form.signDate, 74 + dateLblW + 2, boxTopY + 20.6, { size: 9.5, color: "#000000" });
    h.text("..............................................", 74 + dateLblW + 1, boxTopY + 21.4, {
      size: 9.5,
    });
  } else {
    h.text("..............................................", 74 + dateLblW + 1, boxTopY + 21.0, {
      size: 9.5,
    });
  }

  // Right: रुजु गर्ने अधिकारी box
  ctx.strokeStyle = "#1f2937";
  ctx.lineWidth = h.mm(0.32);
  ctx.strokeRect(h.mm(136), h.mm(boxTopY - 1.5), h.mm(58), h.mm(26));
  h.text("रुजु गर्ने अधिकारीः", 138.5, boxTopY + 3.2, { size: 9.4 });
  h.text("पदः................................................", 138.5, boxTopY + 9.4, { size: 9.2 });
  h.text("दस्तखतः.........................................", 138.5, boxTopY + 15.6, { size: 9.2 });
  h.text("मितिः..............................................", 138.5, boxTopY + 21.8, { size: 9.2 });

  // आवश्यक कागजातहरू (क–च)
  const docStartY = boxTopY + 31.5;
  h.text("आवश्यक कागजातहरूः", LEFT, docStartY, { size: 9.4, weight: "bold" });
  OFFICIAL_DOCS.forEach((line, idx) => {
    h.text(line, LEFT + 8, docStartY + 5.5 + idx * 5.0, { size: 9.1 });
  });

  return canvas;
}

export function buildNidPdfFilename(form = {}) {
  const enParts = [form.enFirstName, form.enMiddleName, form.enLastName]
    .map((s) => String(s || "").trim())
    .filter(Boolean);
  const npParts = [form.npFirstName, form.npMiddleName, form.npLastName]
    .map((s) => String(s || "").trim())
    .filter(Boolean);

  const rawParts = enParts.length > 0 ? enParts : npParts;
  if (rawParts.length === 0) {
    return "NID_Form.pdf";
  }

  const safeName = rawParts
    .join(" ")
    .replace(/[\\/:*?"<>|\s]+/g, "_")
    .replace(/^_+|_+$/g, "");

  return safeName ? `NID_Form_${safeName}.pdf` : "NID_Form.pdf";
}

async function createNidPdfDocument(form, { autoPrint = false } = {}) {
  if (typeof document !== "undefined" && document.fonts?.ready) {
    await document.fonts.ready;
  }
  const computedFont =
    typeof window !== "undefined"
      ? window.getComputedStyle(document.body).fontFamily || "sans-serif"
      : "sans-serif";

  const p1 = renderPage1(form, computedFont);
  const p2 = renderPage2(form, computedFont);

  const page1DataUrl = p1.toDataURL("image/jpeg", 0.95);
  const page2DataUrl = p2.toDataURL("image/jpeg", 0.95);

  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "mm",
    format: "a4",
    compress: true,
  });

  pdf.addImage(page1DataUrl, "JPEG", 0, 0, PAGE_W_MM, PAGE_H_MM, undefined, "FAST");
  pdf.addPage("a4", "portrait");
  pdf.addImage(page2DataUrl, "JPEG", 0, 0, PAGE_W_MM, PAGE_H_MM, undefined, "FAST");

  if (autoPrint) {
    pdf.autoPrint({ variant: "non-conform" });
  }

  const filename = buildNidPdfFilename(form);
  return { pdf, filename, page1DataUrl, page2DataUrl };
}

export async function downloadNidA4Pdf(form) {
  const { pdf, filename } = await createNidPdfDocument(form, { autoPrint: false });
  pdf.save(filename);
  return filename;
}

export async function downloadPrintNidPdf(form) {
  const { pdf, filename, page1DataUrl, page2DataUrl } = await createNidPdfDocument(form, {
    autoPrint: true,
  });
  pdf.save(filename);
  return { filename, page1DataUrl, page2DataUrl };
}

export async function downloadBlankNidPdf(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error("Failed to fetch PDF");
  const blob = await res.blob();
  const blobUrl = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = blobUrl;
  a.download = "NID_Application_Form_Blank.pdf";
  document.body.appendChild(a);
  a.click();
  a.remove();
  setTimeout(() => URL.revokeObjectURL(blobUrl), 4000);
}
