import type { ReactNode } from "react";

interface LayoutProps {
  children: ReactNode;
}

/**
 * Full-viewport mobile portrait container.
 * No header chrome — the scorer screen owns the entire viewport.
 * Safe-area insets handled via env(safe-area-inset-*).
 */
export function Layout({ children }: LayoutProps) {
  return (
    <div
      className="flex flex-col min-h-svh w-full max-w-md mx-auto bg-background text-foreground overflow-hidden"
      style={{
        paddingTop: "env(safe-area-inset-top)",
        paddingBottom: "env(safe-area-inset-bottom)",
      }}
    >
      {children}
    </div>
  );
}
