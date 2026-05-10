"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";

export function Hero() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  return (
    <section className="py-20 md:py-32">
      <div className="container">
        <div className="grid md:grid-cols-5 gap-12 items-center">
          <div className="md:col-span-3 space-y-8">
            <h1 
              className={`font-display font-bold text-4xl md:text-6xl lg:text-7xl leading-tight text-foreground transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: "0ms" }}
            >
              Help Your Child Build <span className="text-primary">Focus</span>, <span className="text-secondary">Confidence</span>, and Natural Talents
            </h1>
            
            <p 
              className={`text-lg md:text-xl text-foreground/70 max-w-2xl transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: "200ms" }}
            >
              At Talenta Kids, we blend Montessori-inspired learning with NTC methodology to nurture your child's unique abilities through daily structured activities and personalized feedback.
            </p>

            <div 
              className={`flex flex-col sm:flex-row gap-4 transition-all duration-700 ${
                isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-5"
              }`}
              style={{ transitionDelay: "400ms" }}
            >
              <Button 
                asChild
                className="bg-primary hover:bg-primary/90 text-foreground rounded-full px-8 py-6 font-semibold text-lg animate-pulse-glow transition-transform hover:scale-105"
              >
                <a href="#contact">Book a Visit</a>
              </Button>
              <Button 
                asChild
                variant="outline"
                className="rounded-full px-8 py-6 font-semibold text-lg border-2 transition-transform hover:scale-105"
              >
                <a href="#programmes">View Programmes</a>
              </Button>
            </div>
          </div>

          <div className="md:col-span-2">
            <div className="relative">
              <div className="grid grid-cols-2 gap-4">
                <div className="col-span-2 relative h-64 rounded-[32px] overflow-hidden">
                  <Image
                    src="/interior/hero-1.jpg"
                    alt="Modern learning space with yellow architectural accents"
                    fill
                    className="object-cover"
                    priority
                  />
                </div>
                <div className="relative h-48 rounded-[32px] overflow-hidden">
                  <Image
                    src="/interior/hero-2.jpg"
                    alt="Bright classroom with green walls"
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="relative h-48 rounded-[32px] overflow-hidden">
                  <Image
                    src="/interior/space-1.jpg"
                    alt="Cozy learning nook"
                    fill
                    className="object-cover"
                  />
                </div>
              </div>
              <div className="absolute -top-8 -right-8 w-32 h-32 bg-primary/20 rounded-full blur-3xl -z-10"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-secondary/20 rounded-full blur-3xl -z-10"></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}