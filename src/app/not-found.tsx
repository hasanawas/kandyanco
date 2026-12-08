import Link from "next/link";

export default function NotFound() {
  return (
    <section className="nf w">
      <h1>This bottle is empty.</h1>
      <p>The page you were looking for isn&apos;t here.</p>
      <Link href="/" className="btn">Back to home</Link>
    </section>
  );
}
