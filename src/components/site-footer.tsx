import Image from "next/image";
import Link from "next/link";

import robot from "@/app/icon.svg";

const linkClassName = "text-muted-foreground hover:text-foreground";

export function SiteFooter() {
  return (
    <footer className="mt-auto border-t">
      <div className="mx-auto flex w-full max-w-3xl flex-col gap-4 px-6 py-6 text-sm sm:flex-row sm:items-start sm:justify-between">
        <div className="flex flex-col gap-1 text-muted-foreground">
          <div className="flex items-center gap-2">
            <Image src={robot} alt="" width={20} height={20} />
            <span className="font-heading font-semibold text-foreground">
              WorkBot
            </span>
          </div>
          <p>AI assistant and workflow engine</p>
          <p>© 2026 WorkBot</p>
        </div>
        <nav aria-label="Footer" className="flex gap-4">
          <Link href="/" className={linkClassName}>
            Home
          </Link>
          <Link href="/settings" className={linkClassName}>
            Settings
          </Link>
          <a
            href="https://github.com/kenharmon16/plank-fde-training"
            className={linkClassName}
          >
            GitHub
          </a>
        </nav>
      </div>
    </footer>
  );
}
