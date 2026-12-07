import Link from "next/link";

export default function NotFound() {
  return (
    <section className="grain py-32 text-center">
      <div className="wrap">
        <p className="eyebrow text-gilt">404</p>
        <h1 className="display mt-5 text-[clamp(44px,7vw,96px)]">
          This bottle is <em className="text-gilt">empty.</em>
        </h1>
        <p className="mx-auto mt-6 max-w-md text-lg text-cocoa/70">The page you were looking for isn&apos;t here.</p>
        <Link href="/" className="btn btn-ink mt-10">
          Back to home
        </Link>
      </div>
    </section>
  );
}
