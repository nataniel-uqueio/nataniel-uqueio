import {Toaster} from 'sonner';

import { ThemeProvider } from './context/ThemeProvider';
import { LanguageProvider } from './context/LanguageProvider';
import Home from './pages/Home';

function App() {
  return (
    <ThemeProvider>
      <LanguageProvider>
        <Home />
        <Toaster position="bottom-right" theme="system" />   
      </LanguageProvider>
    </ThemeProvider>
  );
}

export default App;
