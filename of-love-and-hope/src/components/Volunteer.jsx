import { useState } from "react";
import Butterfly from "./Butterfly";

// Front-end only interest form for now — no backend is wired up yet.
// To go live, connect the form submit handler to an email service
// (e.g. Formspree, a mailto link, or your own API endpoint).
function Volunteer() {
  const [submitted, setSubmitted] = useState(false);
  const [name, setName] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <section id="volunteer" className="relative bg-sage-light/30 px-6 py-24">
      <div className="max-w-3xl mx-auto text-center">
        <span className="inline-block text-xs font-body font-semibold uppercase tracking-[0.3em] text-terracotta bg-blush/40 rounded-full px-4 py-1 mb-5">
          New &middot; Coming Soon
        </span>
        <Butterfly
          size={40}
          color="#C1795A"
          className="mx-auto mb-4 animate-flutter"
        />
        <h2 className="font-display text-4xl md:text-5xl text-forest">
          Volunteer With Us
        </h2>
        <p className="mt-5 font-body text-forest/80 text-lg leading-relaxed max-w-xl mx-auto">
          We're growing a volunteer program for people who want to give their
          time and heart to this community &mdash; helping at workshops,
          welcoming newcomers, and supporting events around Berry Hill. Leave
          your name below and we'll reach out as this feature comes to life.
        </p>

        {submitted ? (
          <p className="mt-8 font-display italic text-2xl text-forest">
            Thank you, {name || "friend"} &mdash; we'll be in touch. 🦋
          </p>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="mt-8 flex flex-col sm:flex-row gap-3 justify-center max-w-md mx-auto"
          >
            <input
              type="text"
              required
              placeholder="Your name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="flex-1 rounded-full px-5 py-3 border border-sage-dark/30 bg-cream font-body text-forest focus:outline-none focus:ring-2 focus:ring-terracotta"
            />
            <input
              type="email"
              required
              placeholder="Your email"
              className="flex-1 rounded-full px-5 py-3 border border-sage-dark/30 bg-cream font-body text-forest focus:outline-none focus:ring-2 focus:ring-terracotta"
            />
            <button
              type="submit"
              className="rounded-full px-6 py-3 bg-terracotta text-cream font-body font-semibold hover:bg-forest transition-colors"
            >
              Notify Me
            </button>
          </form>
        )}
      </div>
    </section>
  );
}

export default Volunteer;
