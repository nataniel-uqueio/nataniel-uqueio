import { Header } from '../components/layout';
import { Toaster } from 'sonner';
import { Hero } from '../components/sections/Hero';

export default function Home() {
  return (
    <>
      <Header />
      <main>
        {/* Sections virão aqui */}
        <Hero />
      </main>
      <Toaster position="bottom-right" theme="system" />
    </>
  );
}