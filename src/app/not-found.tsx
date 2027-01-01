import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap py-24">
      <h1 className="text-5xl">Bu sayfa yok</h1>
      <p className="mt-4 text-xl text-muted">Adres değişmiş ya da yanlış yazılmış olabilir.</p>
      <Link href="/" className="button button-solid mt-8">
        Ana sayfaya dön
      </Link>
    </div>
  );
}
