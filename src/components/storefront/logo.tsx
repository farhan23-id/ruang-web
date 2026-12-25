import Link from "next/link";

function Logo() {
  return (
    <Link href="/" className="text-base font-semibold tracking-tight">
      RUANG<span className="text-muted-foreground">.</span>
    </Link>
  );
}

export default Logo;
