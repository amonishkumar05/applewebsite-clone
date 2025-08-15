import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Section from "./components/Section";
import Footer from "./components/Footer";

export default function App() {
  return (
    <div>
      <Navbar />

      <Hero
        title="iPhone 15 Pro"
        description="Titanium. So strong. So light. So Pro."
        image="/assets/hero-iphone.png"
        links={["Learn more", "Buy"]}
        darkText={true} // black text
      />

      <Hero
        title="MacBook Air"
        description="Supercharged by M3."
        image="/assets/hero-macbook.png"
        links={["Learn more", "Buy"]}
        darkText={false} // white text
      />

      <Section
        title="Apple Watch"
        description="Smarter. Brighter. Mightier."
        image="/assets/hero-watch.png"
        darkText={false} // white text now
      />

      <Footer />
    </div>
  );
}
