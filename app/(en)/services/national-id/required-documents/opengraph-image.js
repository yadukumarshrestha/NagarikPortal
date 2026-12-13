import { ImageResponse } from "next/og";

export const alt =
  "National ID required documents in Nepal: citizenship, marriage, migration and date-of-birth proof checklist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const documentCards = [
  { icon: "ID", title: "Citizenship", detail: "Original certificate", tint: "#E8F0FF" },
  { icon: "MR", title: "Marriage", detail: "If your status requires it", tint: "#FFF0E8" },
  { icon: "MS", title: "Migration", detail: "If your address changed", tint: "#E7F7F3" },
  { icon: "DOB", title: "Date of birth", detail: "If proof is needed", tint: "#FFF7DF" },
];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          padding: "52px 56px 42px",
          boxSizing: "border-box",
          background: "linear-gradient(135deg, #F7FAFC 0%, #EAF3F4 100%)",
          color: "#0E2A47",
          fontFamily: "Arial, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div
              style={{
                width: 48,
                height: 48,
                borderRadius: 14,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                background: "#0F766E",
                color: "#FFFFFF",
                fontSize: 25,
                fontWeight: 800,
              }}
            >
              N
            </div>
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={{ fontSize: 24, fontWeight: 800, color: "#0E2A47" }}>NagarikPortal</div>
              <div style={{ fontSize: 15, color: "#587085" }}>Independent citizen guide · Nepal</div>
            </div>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              padding: "10px 18px",
              borderRadius: 999,
              background: "#DDF3EE",
              color: "#0F766E",
              fontSize: 17,
              fontWeight: 800,
            }}
          >
            DOCUMENT CHECKLIST
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", marginTop: 35 }}>
          <div style={{ fontSize: 54, lineHeight: 1.08, fontWeight: 800, color: "#0E2A47" }}>
            National ID Required
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 14, marginTop: 6 }}>
            <div style={{ fontSize: 54, lineHeight: 1.08, fontWeight: 800, color: "#0F766E" }}>
              Documents in Nepal
            </div>
          </div>
          <div style={{ fontSize: 22, color: "#49657B", marginTop: 12 }}>
            Know what to prepare before your registration visit.
          </div>
        </div>

        <div style={{ display: "flex", gap: 15, marginTop: 30, flex: 1 }}>
          {documentCards.map((card) => (
            <div
              key={card.title}
              style={{
                display: "flex",
                flexDirection: "column",
                justifyContent: "space-between",
                flex: 1,
                padding: "20px 18px",
                borderRadius: 18,
                background: "#FFFFFF",
                border: "2px solid #D7E2EA",
                boxShadow: "0 8px 18px rgba(14,42,71,0.08)",
              }}
            >
              <div
                style={{
                  width: 48,
                  height: 48,
                  borderRadius: 14,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  background: card.tint,
                  color: "#0E2A47",
                  fontSize: 17,
                  fontWeight: 800,
                }}
              >
                {card.icon}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
                <div style={{ fontSize: 23, fontWeight: 800, color: "#0E2A47" }}>{card.title}</div>
                <div style={{ fontSize: 16, lineHeight: 1.25, color: "#587085" }}>{card.detail}</div>
              </div>
              <div style={{ display: "flex", alignItems: "center", gap: 8, color: "#0F766E", fontSize: 15, fontWeight: 800 }}>
                <div style={{ width: 11, height: 11, borderRadius: 20, background: "#0F766E" }} />
                CHECK IF NEEDED
              </div>
            </div>
          ))}
        </div>

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginTop: 20,
            paddingTop: 16,
            borderTop: "2px solid #D6E3E8",
            color: "#49657B",
            fontSize: 17,
          }}
        >
          <div>Citizenship is mandatory · Additional proof depends on your details</div>
          <div style={{ color: "#0F766E", fontWeight: 800 }}>yadukumarshrestha.com.np</div>
        </div>
      </div>
    ),
    { ...size }
  );
}
