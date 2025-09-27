import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { getImage } from '@/lib/data';

export function Hero() {
  const heroImage = getImage('hero');

  return (
    <section className="relative h-[80vh] w-full flex items-center justify-center text-center text-white overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
      <div className="relative z-10 container px-4 md:px-6">
        <div className="flex flex-col items-center space-y-4">
          <h1 className="text-4xl font-headline font-bold tracking-tighter sm:text-6xl md:text-7xl drop-shadow-lg">
            Elegance in Every Movement
          </h1>
          <p className="max-w-[700px] text-lg md:text-xl drop-shadow-sm">
            Discover the art of ballet with world-class instructors and unlock your potential with our AI-powered dance tools.
          </p>
          <div className="space-x-4 mt-4">
            <Button asChild size="lg">
              <Link href="#classes">Explore Classes</Link>
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
