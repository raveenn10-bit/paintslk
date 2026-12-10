import Link from "next/link";

export default function NotFound() {
  return (
    <div className="container-x py-32 text-center">
      <p className="eyebrow">404</p>
      <h1 className="display mt-3 text-4xl sm:text-6xl">This wall is blank.</h1>
      <p className="mt-4 text-mute">The page you&apos;re looking for doesn&apos;t exist.</p>
      <Link href="/shop" className="btn-ink mt-8">Go to the shop</Link>
    </div>
  );
}
