import { Brain, Lightbulb, Puzzle, Hand, Palette, MessageCircle, Users2, Heart, Activity, Music } from "lucide-react";

export function TalentGrid() {
  const talents = [
    { icon: Brain, label: "Focus & Attention", color: "bg-primary/10 hover:bg-primary/20" },
    { icon: Lightbulb, label: "Memory Building", color: "bg-secondary/10 hover:bg-secondary/20" },
    { icon: Puzzle, label: "Logic & Problem Solving", color: "bg-accent/10 hover:bg-accent/20" },
    { icon: Hand, label: "Motor Skills", color: "bg-primary/10 hover:bg-primary/20" },
    { icon: Palette, label: "Creativity & Art", color: "bg-secondary/10 hover:bg-secondary/20" },
    { icon: MessageCircle, label: "Language Development", color: "bg-accent/10 hover:bg-accent/20" },
    { icon: Users2, label: "Social Skills", color: "bg-primary/10 hover:bg-primary/20" },
    { icon: Heart, label: "Emotional Intelligence", color: "bg-secondary/10 hover:bg-secondary/20" },
    { icon: Activity, label: "Physical Development", color: "bg-accent/10 hover:bg-accent/20" },
    { icon: Music, label: "Music & Rhythm", color: "bg-primary/10 hover:bg-primary/20" },
  ];

  return (
    <section className="py-20 md:py-32" id="programmes">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-6">
            10 Areas of <span className="text-primary">Natural Talent</span> Development
          </h2>
          <p className="text-lg text-foreground/70">
            Our comprehensive curriculum nurtures every aspect of your child's growth through engaging, research-backed activities.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
          {talents.map((talent) => (
            <div
              key={talent.label}
              className={`${talent.color} rounded-[32px] p-6 flex flex-col items-center gap-4 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer`}
            >
              <talent.icon className="w-12 h-12 text-foreground" strokeWidth={1.5} />
              <p className="font-semibold text-foreground text-sm md:text-base">{talent.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}