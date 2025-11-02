import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

export default function HelpPage() {
  const faqs = [
    {
      question: "How do I place an order?",
      answer: "To place an order, browse our products, select your desired items with options like size and color, and click 'Add to Cart'. Once you're ready, open the cart by clicking the shopping cart icon in the header and proceed to checkout.",
    },
    {
      question: "What is the 'Quick View' feature?",
      answer: "The 'Quick View' button allows you to see more details about a product, choose options, and add it to your cart directly from the product grid, without leaving the page. It's a fast way to shop!",
    },
    {
      question: "How does the wishlist work?",
      answer: "Click the heart icon on any product to add it to your wishlist. This saves the item for later, so you can easily find it again. Note that for this demo, the wishlist is stored in your browser and will be cleared if you clear your browser data.",
    },
    {
      question: "Is this a real store?",
      answer: "No, Apex Emporium is a demonstration project created to showcase modern e-commerce web development techniques. You cannot actually purchase items here.",
    },
     {
      question: "Who developed this website?",
      answer: "This website was designed and developed by Abhinaba Roy Pradhan. It showcases skills in Next.js, React, TypeScript, and modern UI/UX design.",
    },
  ];

  return (
    <div className="container max-w-4xl py-12 md:py-20">
      <h1 className="font-headline text-4xl font-bold md:text-5xl">Help Center</h1>
      <p className="mt-4 text-lg text-muted-foreground">
        Find answers to common questions below. If you need further assistance, please don't hesitate to reach out.
      </p>

      <Accordion type="single" collapsible className="mt-12 w-full">
        {faqs.map((faq, index) => (
          <AccordionItem value={`item-${index}`} key={index}>
            <AccordionTrigger className="text-left text-lg">
              {faq.question}
            </AccordionTrigger>
            <AccordionContent className="text-base text-muted-foreground">
              {faq.answer}
            </AccordionContent>
          </AccordionItem>
        ))}
      </Accordion>

      <div className="mt-16 rounded-lg border bg-card p-8 text-center">
        <h2 className="text-2xl font-semibold">Still need help?</h2>
        <p className="mt-2 text-muted-foreground">
          Contact our support team for any technical issues or questions about the project.
        </p>
        <div className="mt-4">
          <p className="font-medium">Abhinaba Roy Pradhan</p>
          <a href="mailto:abhinabapradhan@gmail.com" className="text-primary hover:underline">
            abhinabapradhan@gmail.com
          </a>
        </div>
      </div>
    </div>
  );
}
