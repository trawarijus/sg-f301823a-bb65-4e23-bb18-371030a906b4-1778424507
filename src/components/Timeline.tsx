import { Calendar, ClipboardCheck, Target, MessageSquareText } from "lucide-react";

export function Timeline() {
  const steps = [
    {
      number: 1,
      icon: Calendar,
      title: "Book a Visit",
      description: "Schedule a tour of our facility and meet our educators. See our methodology in action.",
    },
    {
      number: 2,
      icon: ClipboardCheck,
      title: "Child Assessment",
      description: "Our specialists evaluate your child's current skills, interests, and learning style.",
    },
    {
      number: 3,
      icon: Target,
      title: "Personalized Program",
      description: "We create a tailored development plan targeting your child's unique talents and needs.",
    },
    {
      number: 4,
      icon: MessageSquareText,
      title: "Ongoing Feedback",
      description: "Regular progress reports and parent consultations keep you informed every step of the way.",
    },
  ];

  return (
    <section className="py-20 md:py-32 bg-muted/30" id="about">
      <div className="container">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="font-display font-bold text-4xl md:text-5xl text-foreground mb-6">
            Your Journey with <span className="text-secondary">Talenta Kids</span>
          </h2>
          <p className="text-lg text-foreground/70">
            From first visit to daily progress, we partner with you every step of the way.
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="space-y-12 relative">
            <div className="absolute left-6 md:left-12 top-0 bottom-0 w-0.5 bg-border"></div>

            {steps.map((step) => (
              <div key={step.number} className="flex gap-6 relative">
                <div className="flex-shrink-0 w-12 h-12 md:w-16 md:h-16 rounded-full bg-primary flex items-center justify-center font-display font-bold text-xl md:text-2xl text-foreground z-10">
                  {step.number}
                </div>

                <div className="flex-1 bg-card rounded-[32px] p-6 md:p-8 shadow-sm">
                  <div className="flex items-start gap-4 mb-4">
                    <step.icon className="w-8 h-8 text-primary flex-shrink-0" strokeWidth={1.5} />
                    <h3 className="font-display font-bold text-2xl text-foreground">{step.title}</h3>
                  </div>
                  <p className="text-foreground/70 leading-relaxed">{step.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}