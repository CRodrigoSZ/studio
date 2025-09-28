import Link from 'next/link';
import { Sparkles, Instagram, Facebook, Twitter } from 'lucide-react';
import { socialLinks } from '@/lib/data';

const iconMap = {
  Instagram: Instagram,
  Facebook: Facebook,
  Twitter: Twitter,
};

export function Footer() {
  return (
    <footer className="border-t bg-card">
      <div className="container flex flex-col items-center justify-between gap-4 py-10 md:h-24 md:flex-row md:py-0">
        <div className="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
          <Link href="/" className="flex items-center gap-2">
            <Sparkles className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-bold">Ballerine Studio</span>
          </Link>
          <p className="text-center text-sm leading-loose text-muted-foreground md:text-left">
            © {new Date().getFullYear()} Ballerine Studio. All rights reserved.
          </p>
        </div>
        <div className="flex items-center gap-4">
          {socialLinks.map((link) => {
            const Icon = iconMap[link.name as keyof typeof iconMap];
            return (
              <Link
                key={link.name}
                href={link.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={link.name}
              >
                <Icon className="h-5 w-5 text-muted-foreground transition-colors hover:text-foreground" />
              </Link>
            );
          })}
        </div>
      </div>
    </footer>
  );
}
