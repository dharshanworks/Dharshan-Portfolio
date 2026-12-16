import Link from "next/link";
export default function Missing() {
  return (
    <div className="wrap space inner">
      <div className="label">404 / Page not found</div>
      <h1>
        Off the map<span>.</span>
      </h1>
      <Link href="/" className="button primary">
        Return home
      </Link>
    </div>
  );
}
