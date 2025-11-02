import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="container py-12 md:py-20">
      <div className="grid gap-12 md:grid-cols-2 md:gap-20">
        <div className="relative h-80 w-full overflow-hidden rounded-lg md:h-full">
            <Image 
                src="https://picsum.photos/seed/about/800/1000"
                alt="Our team working"
                data-ai-hint="team collaboration"
                fill
                className="object-cover"
            />
        </div>
        <div className="flex flex-col justify-center">
            <h1 className="font-headline text-4xl font-bold md:text-5xl">About Apex Emporium</h1>
            <p className="mt-6 text-lg text-muted-foreground">
                Apex Emporium was born from a passion for quality, design, and seamless user experience. We believe that shopping online should be a joy, not a chore. Our mission is to curate a collection of high-quality products that elevate your lifestyle, presented through a clean, modern, and intuitive platform.
            </p>
            <p className="mt-4 text-lg text-muted-foreground">
                This project is a showcase of modern web development, brought to life by developer Abhinaba Roy Pradhan. It demonstrates the power of Next.js, React, and thoughtful design in creating a world-class e-commerce experience.
            </p>
             <div className="mt-8">
                <h2 className="text-xl font-semibold">Contact the Developer</h2>
                <p className="mt-2 text-muted-foreground">
                    Abhinaba Roy Pradhan <br/>
                    <a href="mailto:abhinabapradhan@gmail.com" className="text-primary hover:underline">abhinabapradhan@gmail.com</a>
                </p>
             </div>
             <Button asChild size="lg" className="mt-8 w-fit">
                <Link href="/">Back to Shopping</Link>
             </Button>
        </div>
      </div>
    </div>
  );
}
