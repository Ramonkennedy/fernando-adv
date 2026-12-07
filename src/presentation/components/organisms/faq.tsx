"use client";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../atoms/accordion";
import { office } from "@/lib/office";
export function Faq() {
  return (
    <Accordion type="single" collapsible className="faq-accordion">
      {office.faq.map((item, i) => (
        <AccordionItem value={`faq-${i}`} key={item.question}>
          <AccordionTrigger>{item.question}</AccordionTrigger>
          <AccordionContent className="faq-answer">{item.answer}</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
