import Link from "next/link";
import { Instagram, Facebook } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border/40 py-12">
      <div className="container">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
              <span className="text-2xl font-display font-bold text-foreground">T</span>
            </div>
            <span className="font-display font-bold text-xl">TALENTA KIDS</span>
          </div>

          <p className="text-foreground/60 text-center">
            Prishtina, Kosovo · © {new Date().getFullYear()} Talenta Kids. All rights reserved.
          </p>

          <div className="flex items-center gap-4">
            <Link 
              href="https://instagram.com" 
              target="_blank"
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary transition-colors"
              aria-label="Instagram"
            >
              <Instagram className="w-5 h-5" />
            </Link>
            <Link 
              href="https://facebook.com" 
              target="_blank"
              className="w-10 h-10 rounded-full bg-muted flex items-center justify-center hover:bg-primary transition-colors"
              aria-label="Facebook"
            >
              <Facebook className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}