const workshops = [
  {
    title: "Meditation",
    desc: "Guided sittings to quiet the noise, soften the nervous system, and reconnect with the present moment.",
    icon: "🌿",
  },
  {
    title: "Energy Work",
    desc: "Gentle practices to notice, move, and clear the energy we carry, making room for more ease and flow.",
    icon: "✨",
  },
  {
    title: "Reiki",
    desc: "Hands-on and hands-off healing sessions that invite deep relaxation and restore natural balance.",
    icon: "🤲",
  },
  {
    title: "Chakra Balancing",
    desc: "Working through all seven centers, always returning to and leading with the heart.",
    icon: "💗",
  },
  {
    title: "Compassion Practice",
    desc: "Simple, repeatable ways to bring more kindness and love toward ourselves, and out into the world.",
    icon: "🦋",
  },
];

function Workshops() {
  return (
    <section id="workshops" className="bg-sage-light/30 px-6 py-24">
      <div className="max-w-6xl mx-auto text-center">
        <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-terracotta font-semibold font-body">
          Workshops
        </p>
        <h2 className="font-display text-4xl md:text-5xl text-forest mt-2">
          Healing Practices for the Heart
        </h2>
        <p className="mt-5 max-w-2xl mx-auto font-body text-forest/80 text-lg leading-relaxed">
          Every workshop we offer is an invitation: to slow down, to feel, and
          to practice a little more compassion and kindness &mdash; with
          ourselves first, and with the world beyond us.
        </p>

        <div className="mt-14 grid sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
          {workshops.map((w) => (
            <div
              key={w.title}
              className="bg-cream rounded-2xl p-7 shadow-sm border border-sage-light hover:shadow-md hover:-translate-y-1 transition-all"
            >
              <div className="text-3xl mb-4">{w.icon}</div>
              <h3 className="font-display text-2xl text-forest mb-2">
                {w.title}
              </h3>
              <p className="font-body text-forest/75 leading-relaxed">
                {w.desc}
              </p>
            </div>
          ))}

          {/* Closing card echoing the mission */}
          <div className="bg-forest rounded-2xl p-7 shadow-sm flex flex-col justify-center text-cream">
            <h3 className="font-display text-2xl mb-2">Music Is Healing</h3>
            <p className="font-body text-cream/85 leading-relaxed">
              Woven through every session &mdash; Nashville rhythm, jazz
              movement, and the belief that sound and dance open the heart
              faster than words can.
            </p>
          </div>
        </div>

        <div className="mt-12">
          <a
            href="#connect"
            className="px-7 py-3 rounded-full bg-terracotta text-cream font-body font-semibold hover:bg-forest transition-colors inline-block"
          >
            Reserve Your Spot
          </a>
        </div>
      </div>
    </section>
  );
}

export default Workshops;
