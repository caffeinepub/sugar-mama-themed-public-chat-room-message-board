import { ThemeProvider } from 'next-themes';
import ChatRoomPage from './pages/ChatRoomPage';
import { Toaster } from '@/components/ui/sonner';

function App() {
  return (
    <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
      <ChatRoomPage />
      <Toaster />
    </ThemeProvider>
  );
}

export default App;

