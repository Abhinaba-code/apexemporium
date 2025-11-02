import Link from "next/link";
import Logo from "./logo";

export default function Footer() {
  return (
    <footer className="w-full border-t bg-background">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Logo className="h-6 w-auto" />
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            Built by{" "}
            <a
              href="mailto:abhinabapradhan@gmail.com"
              target="_blank"
              rel="noreferrer"
              className="font-medium underline underline-offset-4"
            >
              Abhinaba Roy Pradhan
            </a>
            .
          </p>
        </div>
        <div className="flex items-center gap-4 text-sm font-medium text-muted-foreground">
            <Link href="/about" className="transition-colors hover:text-foreground">About</Link>
            <Link href="/help" className="transition-colors hover:text-foreground">Help</Link>
        </div>
      </div>
    </footer>
  );
}
