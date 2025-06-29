import Link from "next/link";

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container mx-auto py-6 px-4 md:px-6 text-center text-sm text-muted-foreground">
        <p>
          © {new Date().getFullYear()} Rui:D. 版权所有.
        </p>
      </div>
    </footer>
  );
}
