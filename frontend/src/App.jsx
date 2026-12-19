import Navbar from "./components/Navbar";
import EdgeBlurMarqueeHero from "./components/ui/edge-blur-marquee-hero";
import Solutions from "./components/Solutions";
import EnergyCalculator from "./components/EnergyCalculator";
import SolarAdvisor from "./components/SolarAdvisor";
import Installers from "./components/Installers";
import CommunityDashboard from "./components/CommunityDashboard";

function App() {
  return (
    <main>
      <Navbar />

      <section id="home">
        <EdgeBlurMarqueeHero />
      </section>

      <Solutions />
      <EnergyCalculator />
      <SolarAdvisor />
      <Installers />
      <CommunityDashboard />
    </main>
  );
}

export default App;