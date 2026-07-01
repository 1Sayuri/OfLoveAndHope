import Butterfly from "./Butterfly";
import constancePhoto from "../assets/founder.jpg";

function Founder() {
  return (
    <section id="story" className="relative bg-cream px-6 py-24">
      <div className="max-w-6xl mx-auto grid md:grid-cols-5 gap-14 items-start">
        {/* Portrait frame — swap in Constance's photo by replacing this div with an <img> */}
        <div className="md:col-span-2 flex flex-col items-center md:sticky md:top-28">
          <div className="relative w-64 h-64 md:w-72 md:h-72 rounded-full overflow-hidden shadow-md">
            <img
              src={constancePhoto}
              alt="Constance, founder of of Love and Hope"
              className="w-full h-full object-cover"
            />
            <Butterfly
              size={40}
              color="#3F4F35"
              className="absolute -bottom-2 -right-2 animate-flutter"
            />
          </div>
          <p className="mt-5 font-display italic text-xl text-forest text-center">
            Constance
          </p>
          <p className="text-sm text-forest/60 font-body text-center">
            Founder, of Love and Hope
          </p>
        </div>

        {/* Bio copy */}
        <div className="md:col-span-3 font-body text-forest/90 leading-relaxed space-y-6 text-lg">
          <p className="uppercase tracking-[0.3em] text-xs md:text-sm text-terracotta font-semibold">
            Our Founder
          </p>
          <h2 className="font-display text-4xl md:text-5xl text-forest !mt-2 !mb-4">
            Rooted in Love, Built From the Heart
          </h2>

          <p>
            Constance believes, above all else, that <em>love is healing</em>.
            Everything she creates &mdash; every workshop, every gathering,
            every project &mdash; comes from a place of intention: to build, to
            grow, and to heal, one relationship and one room at a time. She's
            happiest when she's doing the things she loves and helping other
            people find the courage to do the same.
          </p>

          <p>
            Originally from Upstate New York, Constance grew up immersed in
            music and movement. As a kid she studied jazz and tap, and that
            early training never left her &mdash; today her heart still lights
            up for pop rock, happy music, and jazz dance most of all.
          </p>

          <p>
            That love of dance and song carried her onto the stage as a young
            woman, where she was hired as a performer in a burlesque show and
            grew into her voice, quite literally, as a vocal performer. It was
            there she learned firsthand what she now teaches: that art and
            expression are some of the most direct paths back to the heart.
          </p>

          <p>
            Years of experience &mdash; on stage, in business, and in life
            &mdash; have shaped Constance's conviction that our world, including
            the way we work and build businesses, needs to embrace more heart.
            Money and compassion aren't opposites. They need to be held in
            balance, with kindness. That belief is the root of{" "}
            <span className="font-display italic text-terracotta">
              of Love and Hope
            </span>
            .
          </p>
        </div>
      </div>
    </section>
  );
}

export default Founder;
