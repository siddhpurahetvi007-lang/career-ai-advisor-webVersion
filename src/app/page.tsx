import { AppProvider } from '@/context/AppContext';
import { MainAppContent } from '@/components/MainAppContent';

export default function Home() {
  return (
    <AppProvider>
      <MainAppContent />
    </AppProvider>
  );
}
