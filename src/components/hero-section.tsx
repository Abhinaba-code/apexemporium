import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';

export default function HeroSection() {
    const heroImage = {
        src: "https://picsum.photos/seed/hero/1600/800",
        hint: "modern products lifestyle"
    }

  return (
    <section className="relative h-[60vh] min-h-[400px] w-full">
      <Image
        src={heroImage.src}
        alt="Promotional banner for Apex Emporium"
        data-ai-hint={heroImage.hint}
        fill
        className="object-cover object-center"
        priority
      />
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-black/10" />
      <div className="container relative flex h-full flex-col items-start justify-end pb-12 text-white">
        <h1 className="font-headline text-4xl font-bold md:text-6xl">
          Summer Styles Are Here
        </h1>
        <p className="mt-4 max-w-lg text-lg text-neutral-200">
          Discover the latest trends in fashion, electronics, and home goods. Refresh your look and your life.
        </p>
        <Button size="lg" className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90">
          Shop Now
        </Button>
      </div>
    </section>
  );
}
