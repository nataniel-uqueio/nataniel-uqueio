import { Header } from '../components/layout';
import { Hero, TrustedBy } from '../components/sections';
import { Toaster } from 'sonner';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <TrustedBy />
        {/* Próximas seções */}
      </main>
      <Toaster position="bottom-right" theme="system" />
    </>
  );
}