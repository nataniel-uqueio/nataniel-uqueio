import { Header } from '../components/layout';
import { About, Hero, Projects, TrustedBy } from '../components/sections';
import { Toaster } from 'sonner';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <About />
        <Projects />
        {/* Próximas seções */}
      </main>
      <Toaster position="bottom-right" theme="system" />
    </>
  );
}
