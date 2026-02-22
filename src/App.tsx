import { useState, useEffect } from 'react';
import HeroSection from './components/HeroSection';
import './index.css';

export default function App() {
  const [dark, setDark] = useState(false);

  // Sync dark class on <html>
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);

  return (
    <div className="min-h-screen font-sans">
      <HeroSection dark={dark} setDark={setDark} />
    </div>
  );
}
