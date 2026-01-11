export function QuoteCard() {
  return (
    <div className="bento-no-min row-span-3 flex flex-col h-full">
      <h3 className="font-heading text-md [@media(min-width:414px)]:text-lg text-foreground mb-4">
        Business-First Vision
      </h3>
      <p className="font-body text-sm text-muted-foreground font-light leading-relaxed">
        Brilliant technology means nothing without clear business impact. Thus, our every system starts with one question: How will this move the business forward?
      </p>
    </div>
  );
}