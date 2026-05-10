"use client";

import { useState } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Menu, X } from "lucide-react";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 backdrop-blur-lg bg-background/80 border-b border-border/40">
      <div className="container flex items-center justify-between h-20">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-full bg-primary flex items-center justify-center">
            <span className="text-2xl font-display font-bold text-foreground">T</span>
          </div>
          <span className="font-display font-bold text-xl hidden sm:inline">TALENTA KIDS</span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          <Link href="#programmes" className="text-foreground/80 hover:text-foreground transition-colors font-semibold">
            Programmes
          </Link>
          <Link href="#about" className="text-foreground/80 hover:text-foreground transition-colors font-semibold">
            About
          </Link>
        </nav>

        <Button 
          asChild
          className="hidden md:flex bg-primary hover:bg-primary/90 text-foreground rounded-full px-8 py-6 font-semibold text-base animate-pulse-glow transition-transform hover:scale-105"
        >
          <Link href="#contact">Book a Visit</Link>
        </Button>

        <button
          onClick={() => setIsOpen(!isOpen)}
          className="md:hidden p-2"
          aria-label="Toggle menu"
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {isOpen && (
        <div className="md:hidden border-t border-border/40 bg-background/95 backdrop-blur-lg">
          <nav className="container flex flex-col gap-4 py-6">
            <Link 
              href="#programmes" 
              className="text-foreground/80 hover:text-foreground transition-colors font-semibold"
              onClick={() => setIsOpen(false)}
            >
              Programmes
            </Link>
            <Link 
              href="#about" 
              className="text-foreground/80 hover:text-foreground transition-colors font-semibold"
              onClick={() => setIsOpen(false)}
            >
              About
            </Link>
            <Button 
              asChild
              className="bg-primary hover:bg-primary/90 text-foreground rounded-full font-semibold"
            >
              <Link href="#contact" onClick={() => setIsOpen(false)}>Book a Visit</Link>
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}