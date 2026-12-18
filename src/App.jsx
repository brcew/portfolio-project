import Header from './components/Header';
import Hero from './components/Hero';
import About from './components/About';
import Projects from './components/Projects';
import TechStack from './components/TechStack';
import Journey from './components/Journey';
import Exploring from './components/Exploring';
import ContactFooter from './components/ContactFooter';
import FloatingBackToTop from './components/FloatingBackToTop';
import AiTwinChat from './components/AiTwinChat';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col bg-ink">
      <Header />
      <main className="flex-1 flex flex-col">
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Journey />
        <Exploring />
        <ContactFooter />
      </main>
      <FloatingBackToTop />
      <AiTwinChat />
    </div>
  );
}
