import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Projects from './components/Projects';
import Experience from './components/Experience';
import Education from './components/Education';
import Contact from './components/Contact';
import Footer from './components/Footer';

// Default locale — sẽ được nâng cấp thành dynamic locale sau
const locale = 'vi' as const;

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <Navbar locale={locale} />
      <Hero locale={locale} />
      <About locale={locale} />
      <Skills locale={locale} />
      <Projects locale={locale} />
      <Experience locale={locale} />
      <Education locale={locale} />
      <Contact locale={locale} />
      <Footer locale={locale} />
    </main>
  );
}
