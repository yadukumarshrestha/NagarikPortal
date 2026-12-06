import Link from "next/link";
import { lp } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="detail">
      <div className="container prose">
        <h1 className="page-title">पृष्ठ भेटिएन</h1>
        <p>तपाईंले खोज्नुभएको पृष्ठ उपलब्ध छैन वा सारिएको हुन सक्छ।</p>
        <p>
          <Link href={lp("np", "/")} className="btn btn-primary">
            गृहपृष्ठमा जानुहोस्
          </Link>
        </p>
      </div>
    </div>
  );
}
