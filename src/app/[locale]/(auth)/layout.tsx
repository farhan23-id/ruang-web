import { ThemeToggle } from "@/components/shared/theme-toggle";

export default function AuthLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <main className="flex min-h-dvh items-center justify-center bg-muted/50 px-4 py-8 dark:bg-card">
      <div className="w-full max-w-sm">
        <div className="mb-6 flex items-center justify-between">
          <span className="font-semibold">RUANG</span>
          <ThemeToggle />
        </div>
        {children}
      </div>
    </main>
  );
}
