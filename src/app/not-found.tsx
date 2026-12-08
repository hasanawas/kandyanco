import Link from "next/link";

export default function NotFound() {
  return (
    <section className="bg-milk pt-[200px] pb-32 text-center">
      <div className="wrap">
        <p className="label text-gilt">404</p>
        <h1 className="display mt-6 text-[clamp(44px,7vw,96px)] font-light">
          This bottle is <em>empty.</em>
        </h1>
        <Link href="/" className="btn btn-ink mt-10">
          Back to home
        </Link>
      </div>
    </section>
  );
}
