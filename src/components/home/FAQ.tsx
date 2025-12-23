import { useState } from "react";
import AccordionItem from "@/components/ui/AccordionItem";
import { CONTENT } from "@/constants/content";

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-24 bg-background">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-3xl md:text-5xl font-sans font-light text-foreground mb-6">
            {CONTENT.faqs.title}
          </h2>
          <p className="text-muted-foreground text-lg mb-8">
            {CONTENT.faqs.subtitle}
          </p>
        </div>
        
        <div className="w-full">
          {CONTENT.faqs.items.map((item, index) => (
            <AccordionItem
              key={index}
              title={item.title}
              isOpen={openIndex === index}
              onClick={() => setOpenIndex(openIndex === index ? null : index)}
            >
              {item.content}
            </AccordionItem>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
