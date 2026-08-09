import { lazy, Suspense } from 'react';
import {Hero} from '../components/sections/hero';
import { Header, Footer } from '../components/layout';
import { Toaster } from 'sonner';


// const Hero = lazy(() =>
//   import('../components/sections/hero').then(m => ({ default: m.Hero }))
// );

const TrustedBy = lazy(() =>
  import('../components/sections/trustedby').then(m => ({ default: m.TrustedBy }))
);

const About = lazy(() => import('../components/sections/About'));
const Skills = lazy(() => import('../components/sections/Skills'));

const Experience = lazy(() =>
  import('../components/sections/experience').then(m => ({ default: m.Experience }))
);

const Formation = lazy(() =>
  import('../components/sections/formation').then(m => ({ default: m.Formation }))
);

const Projects = lazy(() =>
  import('../components/sections/projects').then(m => ({ default: m.Projects }))
);

const Contact = lazy(() =>
  import('../components/sections/contact').then(m => ({ default: m.Contact }))
);


export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <Suspense fallback={null}>
          <TrustedBy />
          <About />
          <Skills />
          <Experience />
          <Formation />
          <Projects />
          <Contact />
        </Suspense>
      </main>
      <Footer />
      <Toaster position="bottom-right" theme="system" />
    </>
  );
}
