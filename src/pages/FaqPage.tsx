import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";

export function FaqPage() {
  const faqs = [
    {
      question: "Do you deliver all over Pakistan?",
      answer: "We currently deliver our cookies, brownies, and non-perishable items across Pakistan. However, our fresh cream cakes and delicate pastries are only available for delivery within Karachi."
    },
    {
      question: "How long does delivery take?",
      answer: "For Karachi, we offer same-day delivery for orders placed before 2 PM. Standard delivery takes 1-2 working days. Nationwide delivery for dry items takes 3-5 working days depending on the city."
    },
    {
      question: "Can I customize a cake for a special occasion?",
      answer: "Yes! We specialize in custom cakes for weddings, birthdays, and corporate events. Please contact us on WhatsApp at least 3-4 days in advance to discuss your requirements."
    },
    {
      question: "Are your products eggless or gluten-free?",
      answer: "We have a specific range of eggless and gluten-free products. You can search for 'vegan' or 'gluten-free' in our menu. Please note that all our items are prepared in a facility that handles wheat, nuts, and dairy."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept Cash on Delivery (COD), Easypaisa, JazzCash, and direct Bank Transfers. You can select your preferred method during checkout."
    },
    {
      question: "How should I store the cakes and pastries?",
      answer: "Fresh cream cakes, cheesecakes, and eclairs should be refrigerated immediately and consumed within 2-3 days. Breads, cookies, and dry cakes can be kept at room temperature in an airtight container."
    }
  ];

  return (
    <div className="container mx-auto px-4 py-16 max-w-3xl min-h-[60vh]">
      <div className="text-center mb-12">
        <h1 className="font-serif text-4xl font-bold mb-4">Frequently Asked Questions</h1>
        <p className="text-muted-foreground">Find answers to common questions about our products, delivery, and services.</p>
      </div>

      <Accordion type="single" collapsible className="w-full">
        {faqs.map((faq, index) => (
          <AccordionItem key={index} value={`item-${index}`} className="border-b border-muted">
            <AccordionTrigger className="text-left font-medium hover:text-primary py-4">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-muted-foreground leading-relaxed pb-4">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>
      
      <div className="mt-16 bg-muted/30 rounded-2xl p-8 text-center border">
        <h3 className="font-serif text-2xl font-bold mb-2">Still have questions?</h3>
        <p className="text-muted-foreground mb-6">We're here to help. Reach out to us on WhatsApp.</p>
        <Button asChild>
          <a href="https://wa.me/923001234567" target="_blank" rel="noopener noreferrer">
            Contact Support
          </a>
        </Button>
      </div>
    </div>
  );
}
