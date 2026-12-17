import { LanguageToggle } from './components/LanguageToggle';
import { StyleSplitWave } from './components/styles/StyleSplitWave';
import { LanguageProvider } from './i18n/LanguageContext';

export function App() {
  return (
    <LanguageProvider>
      <div className="relative min-h-screen w-full bg-[#050608] text-[#F4F6FA] overflow-x-clip">
        <LanguageToggle />
        <StyleSplitWave />
      </div>
    </LanguageProvider>
  );
}

export default App;
