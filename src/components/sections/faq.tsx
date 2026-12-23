import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faq } from "@/content/site";

export function Faq() {
  return (
    <section id="faq" className="section-y bg-muted">
      <div className="container-page max-w-[760px]">
        <h2 className="text-h2 text-ink">{faq.heading}</h2>
        <Accordion type="single" collapsible className="mt-10 w-full" defaultValue={faq.items[0].q}>
          {faq.items.map((item) => (
            <AccordionItem key={item.q} value={item.q} className="border-border">
              <AccordionTrigger className="text-base font-semibold text-ink">
                {item.q}
              </AccordionTrigger>
              <AccordionContent className="text-[15px] leading-relaxed text-subtle">
                {item.a}
              </AccordionContent>
            </AccordionItem>
          ))}
        </Accordion>
      </div>
    </section>
  );
}