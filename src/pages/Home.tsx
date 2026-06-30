import { Header } from '../components/layout';
import { Toaster } from 'sonner';

export default function Home() {
  return (
    <>
      <Header />
      <main className="pt-20">
        {/* Sections virão aqui */}
        <div className="h-screen flex items-center justify-center">
          <p>Sections coming soon...</p>
        </div>
      </main>
      <Toaster position="bottom-right" theme="system" />
    </>
  );
}