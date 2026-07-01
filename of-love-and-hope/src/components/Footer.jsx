import Butterfly from "./Butterfly";

function Footer() {
  return (
    <footer id="connect" className="bg-forest text-cream px-6 pt-20 pb-10">
      <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-12">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Butterfly size={28} color="#C89B5C" />
            <span className="font-display text-2xl">of Love and Hope</span>
          </div>
          <p className="font-body text-cream/75 leading-relaxed">
            A heart-based community in Berry Hill, Nashville &mdash; where love,
            music, and holistic healing meet.
          </p>
        </div>

        <div>
          <h4 className="font-display text-xl mb-4">Explore</h4>
          <ul className="space-y-2 font-body text-cream/80">
            <li>
              <a href="#story" className="hover:text-gold transition-colors">
                Our Founder
              </a>
            </li>
            <li>
              <a
                href="#workshops"
                className="hover:text-gold transition-colors"
              >
                Workshops
              </a>
            </li>
            <li>
              <a
                href="#community"
                className="hover:text-gold transition-colors"
              >
                Practitioner Community
              </a>
            </li>
            <li>
              <a
                href="#volunteer"
                className="hover:text-gold transition-colors"
              >
                Volunteer
              </a>
            </li>
          </ul>
        </div>

        <div>
          <h4 className="font-display text-xl mb-4">Connect</h4>
          <ul className="space-y-2 font-body text-cream/80">
            <li>Berry Hill &middot; Nashville, TN</li>
            <li>
              <a
                href="mailto:hello@ofloveandhope.com"
                className="hover:text-gold transition-colors"
              >
                hello@ofloveandhope.com
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="max-w-6xl mx-auto mt-14 pt-6 border-t border-cream/15 text-center font-body text-sm text-cream/60">
        © {new Date().getFullYear()} of Love and Hope. Made with heart in
        Nashville.
      </div>
    </footer>
  );
}

export default Footer;
