import Image from "next/image";
import Link from "next/link";
import { Instagram, Linkedin, Youtube } from "lucide-react";

const SOCIALS = [
  { icon: Instagram, href: "https://instagram.com/jeesociety", label: "Instagram" },
  { icon: Youtube, href: "https://youtube.com/@jeesociety", label: "YouTube" },
  { icon: Linkedin, href: "https://linkedin.com/company/jeesociety", label: "LinkedIn" },
];

export function Footer() {
  return (
    <footer className="relative border-t border-border py-12">
      <div className="container flex flex-col items-center justify-between gap-6 sm:flex-row">
        <div className="flex items-center gap-2">
          <Image src="/logo.png" alt="JEEsociety" width={28} height={28} className="rounded-lg" />
          <span className="font-display text-sm font-semibold text-foreground">
            JEEsociety <span className="font-normal text-muted">© {new Date().getFullYear()}</span>
          </span>
        </div>

        <div className="flex items-center gap-5">
          {SOCIALS.map((social) => (
            <a
              key={social.label}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={social.label}
              className="text-muted transition-colors hover:text-brand-accent"
            >
              <social.icon className="h-4 w-4" />
            </a>
          ))}
        </div>

        <Link href="/admin/login" className="text-xs text-muted/60 transition-colors hover:text-muted">
          Admin
        </Link>
      </div>
    </footer>
  );
}
