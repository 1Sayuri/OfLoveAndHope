import Butterfly from "./Butterfly";

const practitionerTypes = [
  "Reiki Masters",
  "Meditation Guides",
  "Sound Healers",
  "Yoga & Movement Teachers",
  "Energy Workers",
  "Massage & Bodywork",
  "Life & Wellness Coaches",
  "Dance & Music Instructors",
];

function Community() {
  return (
    <section
      id="community"
      className="relative bg-cream px-6 py-24 overflow-hidden"
    >
      <Butterfly
        size={44}
        color="#93A97F"
        className="absolute top-10 right-[6%] animate-float hidden md:block"
      />
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-14">
          <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-terracotta font-semibold font-body">
            Berry Hill, Nashville
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-forest mt-2">
            A Community of Holistic Practitioners
          </h2>
          <p className="mt-5 max-w-2xl mx-auto font-body text-forest/80 text-lg leading-relaxed">
            Of Love and Hope is rooted in Berry Hill, one of Nashville's quiet,
            creative corners. We're building a home here for healers and
            holistic practitioners of all kinds to gather, collaborate, and grow
            a heart-centered community together.
          </p>
        </div>

        <div className="grid sm:grid-cols-2 md:grid-cols-4 gap-4 mb-14">
          {practitionerTypes.map((type) => (
            <div
              key={type}
              className="bg-blush/30 border border-blush rounded-xl px-4 py-5 text-center font-body text-forest font-medium"
            >
              {type}
            </div>
          ))}
        </div>

        <div className="bg-forest rounded-3xl px-8 py-12 text-center text-cream">
          <h3 className="font-display text-3xl md:text-4xl mb-4">
            Are You a Holistic Practitioner?
          </h3>
          <p className="font-body max-w-xl mx-auto text-cream/85 leading-relaxed mb-8">
            If you practice with heart &mdash; and want to be part of a
            community that leads with compassion over hustle &mdash; we'd love
            to hear from you.
          </p>
          <a
            href="#connect"
            className="px-7 py-3 rounded-full bg-gold text-forest font-body font-semibold hover:bg-cream transition-colors inline-block"
          >
            Join the Community
          </a>
        </div>
      </div>
    </section>
  );
}

export default Community;
