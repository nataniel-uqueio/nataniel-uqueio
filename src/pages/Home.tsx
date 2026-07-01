import { Header } from '../components/layout';
import { About, Hero, TrustedBy } from '../components/sections';
import { Toaster } from 'sonner';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        <About />
        {/* Próximas seções */}
      </main>
      <Toaster position="bottom-right" theme="system" />
    </>
  );
}
