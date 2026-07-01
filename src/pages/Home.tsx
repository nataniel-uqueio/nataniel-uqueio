import { Header } from '../components/layout';
import { Toaster } from 'sonner';

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col items-center justify-center min-h-screen py-8 px-4 md:px-8 lg:px-6">
        {/* Sections virão aqui */}
        
          <p>Sections coming soon...</p>
        
      </main>
      <Toaster position="bottom-right" theme="system" />
    </>
  );
}