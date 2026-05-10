import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { HelpCircle } from "lucide-react";

export function FAQ() {
  const faqs = [
    {
      question: "What age groups do you serve?",
      answer: "We welcome children aged 3 to 12 years old. Our programs are tailored to different developmental stages, ensuring age-appropriate activities and challenges that match your child's natural progression.",
    },
    {
      question: "What is the NTC (Natural Talent Cultivation) methodology?",
      answer: "NTC is our research-backed approach combining Montessori and Reggio Emilia principles. We focus on identifying and nurturing each child's natural talents through structured daily activities, while building essential skills like focus, memory, and emotional intelligence.",
    },
    {
      question: "What are your operating hours?",
      answer: "We're open Monday to Friday from 8:00 AM to 6:00 PM, and Saturday from 9:00 AM to 1:00 PM. We offer flexible scheduling options including half-day, full-day, and after-school programs to accommodate working parents.",
    },
    {
      question: "Can I visit before enrolling my child?",
      answer: "Absolutely! We encourage all parents to book a visit to tour our facility, meet our educators, and observe our programs in action. During the visit, we'll conduct an initial assessment of your child to understand their unique needs and strengths.",
    },
    {
      question: "What qualifications do your educators have?",
      answer: "All our educators hold degrees in Early Childhood Education or related fields, with additional Montessori/Reggio Emilia certifications. They undergo continuous professional development to stay current with the latest research in child development.",
    },
    {
      question: "How do you track and communicate my child's progress?",
      answer: "We provide personalized weekly feedback reports highlighting your child's achievements, areas of growth, and recommended at-home activities. You'll also have regular parent-teacher conferences and access to our parent portal for real-time updates.",
    },
    {
      question: "What safety measures do you have in place?",
      answer: "Safety is our top priority. Our facility features secure entry systems, CCTV monitoring, child-proofed spaces, and a 1:8 educator-to-child ratio. All staff are trained in first aid and emergency response protocols.",
    },
    {
      question: "Do you offer trial periods?",
      answer: "Yes, we offer a 2-week trial period for new enrollments. This allows your child to adjust to our environment and gives you time to ensure our program is the right fit for your family before making a long-term commitment.",
    },
    {
      question: "What's included in the program fee?",
      answer: "Our fee covers all learning materials, nutritious snacks, daily structured activities, personalized progress tracking, and parent feedback sessions. Extended care and specialty workshops (art, music, language) are available at an additional cost.",
    },
    {
      question: "How do you handle children with different learning styles?",
      answer: "We celebrate neurodiversity and individualized learning. After the initial assessment, we create a personalized development plan for each child, adapting our approach to match their learning style, pace, and interests while supporting social integration.",
    },
  ];

  return (
    <section className="py-12 md:py-20 bg-gradient-to-b from-background to-muted/30">
      <div className="container max-w-4xl mx-auto px-4 md:px-6">
        <div className="text-center mb-8 md:mb-12">
          <div className="inline-flex items-center justify-center w-14 h-14 md:w-16 md:h-16 rounded-full bg-primary/10 mb-4">
            <HelpCircle className="w-7 h-7 md:w-8 md:h-8 text-primary" />
          </div>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-display font-bold text-foreground mb-3">
            Frequently Asked Questions
          </h2>
          <p className="text-base md:text-lg text-muted-foreground max-w-2xl mx-auto">
            Everything you need to know about our programs and approach
          </p>
        </div>

        <Accordion type="single" collapsible className="space-y-4">
          {faqs.map((faq, index) => (
            <AccordionItem
              key={index}
              value={`item-${index}`}
              className="bg-card border border-border rounded-[32px] px-6 md:px-8 overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-200"
            >
              <AccordionTrigger className="text-left py-5 md:py-6 hover:no-underline [&[data-state=open]]:text-primary">
                <span className="text-base md:text-lg font-semibold font-display pr-4">
                  {faq.question}
                </span>
              </AccordionTrigger>
              <AccordionContent className="text-sm md:text-base text-muted-foreground pb-5 md:pb-6 leading-relaxed">
                {faq.answer}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>

        <div className="text-center mt-10 md:mt-12">
          <p className="text-sm md:text-base text-muted-foreground mb-4">
            Still have questions?
          </p>
          <a
            href="https://wa.me/38344123456"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 text-secondary hover:text-secondary/80 font-semibold transition-colors duration-200"
          >
            <span>Chat with us on WhatsApp</span>
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}