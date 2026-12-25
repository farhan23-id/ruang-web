import { NAV_ITEMS } from "@/lib/nav-items";
import { Menu } from "lucide-react";
import Link from "next/link";
import { Button } from "../ui/button";
import { Sheet, SheetClose, SheetContent, SheetTitle, SheetTrigger } from "../ui/sheet";
import SearchBar from "./search-bar";

function MobileMenu() {
  return (
    <Sheet>
      <SheetTrigger
        render={<Button variant="ghost" size="icon" className="lg:hidden" />}
        aria-label="Buka menu"
      >
        <Menu />
      </SheetTrigger>
      <SheetContent side="left">
        <SheetTitle className="sr-only">Menu</SheetTitle>
        <div className="px-4 pt-14">
          <SearchBar />
          <nav className="mt-6 flex flex-col">
            {NAV_ITEMS.map((item) => (
              <SheetClose
                key={item.href}
                nativeButton={false}
                render={<Link href={item.href} />}
                className="px-2 py-2.5 text-sm text-muted-foreground hover:text-foreground"
              >
                {item.label}
              </SheetClose>
            ))}
          </nav>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MobileMenu;
