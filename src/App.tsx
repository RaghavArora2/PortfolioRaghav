import Approach from './components/Approach';
import Builds from './components/Builds';
import Enterprise from './components/Enterprise';
import FitCheck from './components/FitCheck';
import Platform from './components/Platform';
import CoachAI from './components/CoachAI';
import Contact from './components/Contact';
import Footer from './components/Footer';
import Hero from './components/Hero';
import Journey from './components/Journey';
import Navbar from './components/Navbar';
import ProofStrip from './components/ProofStrip';
import ZaraPanel from './components/zara/ZaraPanel';
import { ThemeProvider } from './contexts/ThemeContext';

function App() {
  return (
    <ThemeProvider>
      <div className="min-h-screen bg-canvas text-body">
        <Navbar />
        <main>
          <Hero />
          <ProofStrip />
          <CoachAI />
          <Platform />
          <Enterprise />
          <Journey />
          <Builds />
          <FitCheck />
          <Approach />
          <Contact />
        </main>
        <Footer />
        <ZaraPanel />
      </div>
    </ThemeProvider>
  );
}

export default App;
