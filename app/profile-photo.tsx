import { existsSync } from "node:fs";
import { join } from "node:path";
import Image from "next/image";

const hasPhoto = existsSync(join(process.cwd(), "public", "foto.png"));

export default function ProfilePhoto() {
  if (!hasPhoto) {
    return (
      <div className="portrait-fallback" role="img" aria-label="Foto Saifullah Akbar belum tersedia">
        <span className="fallback-initials">SA</span>
        <span className="fallback-label">Foto profil</span>
      </div>
    );
  }

  return (
    <Image
      src="/foto.png"
      alt="Foto Saifullah Akbar"
      fill
      priority
      sizes="(max-width: 760px) 88vw, 42vw"
      className="portrait"
    />
  );
}
