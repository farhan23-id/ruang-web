import { Search } from "lucide-react";
import { Input } from "../ui/input";

function SearchBar() {
  return (
    <form action="/products" role="search" className="relative">
      <Search className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
      <Input
        type="search"
        name="q"
        placeholder="Cari produk..."
        aria-label="Cari produk"
        className="h-10 rounded-full bg-muted pl-9 focus-visible:ring-0"
      />
    </form>
  );
}

export default SearchBar;
