import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/components/sections/Hero';
import { Classes } from '@/components/sections/Classes';
import { Instructors } from '@/components/sections/Instructors';
import { Gallery } from '@/components/sections/Gallery';
import { AiTools } from '@/components/sections/AiTools';
import { Contact } from '@/components/sections/Contact';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <Hero />
        <Classes />
        <Instructors />
        <Gallery />
        <AiTools />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}
