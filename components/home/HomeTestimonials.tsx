import { RatingStars } from "@/components/RatingStars";

const testimonials = [
  {
    quote: "I've been using Daremit for over a year now to send money to my family in Kinshasa. The rates are competitive and it arrives almost instantly.",
    name: "Amani K.",
    route: "Sends to DR Congo",
    avatar: "from-brand-400 to-brand-700"
  },
  {
    quote: "As someone who sends money home monthly, I appreciate how transparent Daremit is with their fees. No surprises, ever.",
    name: "Chidi O.",
    route: "Sends to Nigeria",
    avatar: "from-accent-400 to-accent-600"
  },
  {
    quote: "The customer support team at Daremit is exceptional. They walked me through my first transfer and answered every question.",
    name: "Fatou D.",
    route: "Sends to Senegal",
    avatar: "from-brand-600 to-brand-900"
  }
];

export function HomeTestimonials() {
  return (
    <section className="bg-brand-50/50 border-y border-ink/[0.06]">
      <div className="mx-auto max-w-7xl px-5 py-20 lg:py-28">
        <div className="reveal max-w-2xl mx-auto text-center">
          <span className="text-sm font-bold uppercase tracking-wider text-brand-600">Loved by senders</span>
          <h2 className="mt-3 text-3xl sm:text-5xl font-extrabold tracking-tight">Trusted by families across the world</h2>
        </div>
        <div className="mt-14 grid md:grid-cols-3 gap-6">
          {testimonials.map((testimonial, index) => (
            <figure key={testimonial.name} className="reveal rounded-3xl bg-white border border-ink/[0.07] p-7 shadow-card/50" style={index ? { transitionDelay: `${index * 0.08}s` } : undefined}>
              <RatingStars className="flex text-amber-400 mb-4" />
              <blockquote className="text-ink/75 leading-relaxed">&quot;{testimonial.quote}&quot;</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                <span className={`h-10 w-10 rounded-full bg-gradient-to-br ${testimonial.avatar}`} />
                <div><p className="font-semibold text-sm">{testimonial.name}</p><p className="text-xs text-ink/50">{testimonial.route}</p></div>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
