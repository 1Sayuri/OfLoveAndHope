import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Founder from "./components/Founder";
import Workshops from "./components/Workshops";
import Community from "./components/Community";
import Volunteer from "./components/Volunteer";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-cream">
      <Navbar />
      <main>
        <Hero />
        <Founder />
        <Workshops />
        <Community />
        <Volunteer />
      </main>
      <Footer />
    </div>
  );
}

export default App;
