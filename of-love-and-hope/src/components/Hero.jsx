import Butterfly from "./Butterfly";

function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-soft-gradient pt-36 pb-28 px-6"
    >
      {/* decorative drifting butterflies */}
      <Butterfly
        size={54}
        color="#C89B5C"
        className="absolute top-24 left-[8%] animate-drift hidden sm:block"
      />
      <Butterfly
        size={36}
        color="#93A97F"
        className="absolute top-40 right-[12%] animate-drift hidden sm:block"
        style={{ animationDelay: "3s" }}
      />
      <Butterfly
        size={30}
        color="#C1795A"
        className="absolute bottom-10 left-[20%] animate-float hidden md:block"
        style={{ animationDelay: "1.5s" }}
      />

      <div className="relative max-w-4xl mx-auto text-center">
        <p className="uppercase tracking-[0.35em] text-sage-dark text-xs md:text-sm font-body mb-6">
          A Heart-Based Community &middot; Nashville, TN
        </p>
        <h1 className="font-display text-5xl md:text-7xl text-forest leading-tight text-shadow-soft">
          of Love and Hope
        </h1>
        <p className="mt-6 font-display italic text-2xl md:text-3xl text-terracotta">
          Music is healing.
        </p>
        <p className="mt-8 max-w-2xl mx-auto font-body text-forest/80 text-lg leading-relaxed">
          We are a gathering place for people who believe that love heals, that
          kindness is strength, and that compassion belongs in every part of
          life &mdash; including how we work, create, and grow. Through music,
          movement, and mindful practice, we come home to the heart.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#workshops"
            className="px-7 py-3 rounded-full bg-terracotta text-cream font-body font-semibold hover:bg-forest transition-colors shadow-sm"
          >
            Explore Workshops
          </a>
          <a
            href="#story"
            className="px-7 py-3 rounded-full border border-forest/30 text-forest font-body font-semibold hover:bg-forest/5 transition-colors"
          >
            Meet Our Founder
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;
