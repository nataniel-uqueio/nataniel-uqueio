import { Header } from '../components/layout';
import {
  Hero,
  TrustedBy,
  About,
  Skills,
  Experience,
  Formation,
  Projects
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
        {/* Próximas seções */}
      </main>
      <Toaster position="bottom-right" theme="system" />
    </>
  );
}
