import { Footer, Header } from '../components/layout';
import {
  Hero,
  TrustedBy,
  About,
  Skills,
  Experience,
  Formation,
  Projects,
  Contact,
} from '../components/sections';
import { Toaster } from 'sonner';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <About />
        <Skills />
        <Experience />
        <Formation />
        <Projects />
        <Contact />
      </main>
      <Footer />
      <Toaster position="bottom-right" theme="system" />
    </>
  );
}
