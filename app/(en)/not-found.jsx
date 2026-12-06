import Link from "next/link";
import { lp } from "@/lib/site";

export default function NotFound() {
  return (
    <div className="detail">
      <div className="container prose">
        <h1 className="page-title">Page not found</h1>
        <p>The page you are looking for does not exist or may have moved.</p>
        <p>
          <Link href={lp("en", "/")} className="btn btn-primary">
            Go back home
          </Link>
        </p>
      </div>
    </div>
  );
}
