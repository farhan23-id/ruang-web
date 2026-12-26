import { Link } from "@/i18n/navigation";

function Logo() {
  return (
    <Link href="/" className="text-base font-semibold tracking-tight">
      RUANG<span className="text-muted-foreground">.</span>
    </Link>
  );
}

export default Logo;
