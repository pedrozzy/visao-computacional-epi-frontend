import Image from "next/image";
import Link from "next/link";

export const Logo = () => {
  return (
    <Link href="/dashboard" title="Página inicial">
      <Image className="p-2" src="/img/logo.svg" alt="Logo site" width={200} height={50} />
    </Link>
  );
};
