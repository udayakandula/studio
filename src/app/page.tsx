import Image from 'next/image';
import Link from 'next/link';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Button} from '@/components/ui/button';
import {ArrowRight, Compass, Map, MessageCircle} from 'lucide-react';
import {PlaceHolderImages} from '@/lib/placeholder-images';

const features = [
  {
    title: 'Career Recommendation',
    description: 'Discover career paths tailored to your interests and skills.',
    href: '/recommendation',
    icon: <Compass className="h-8 w-8 text-primary" />,
  },
  {
    title: 'Skills Roadmap',
    description: 'Get a step-by-step guide to achieve your career goals.',
    href: '/roadmap',
    icon: <Map className="h-8 w-8 text-primary" />,
  },
  {
    title: 'AI Chatbot',
    description: 'Ask questions and get advice from our AI career advisors.',
    href: '/chatbot',
    icon: <MessageCircle className="h-8 w-8 text-primary" />,
  },
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(p => p.id === 'career-compass-hero');
  return (
    <div className="flex flex-col gap-12 md:gap-16">
      <section className="relative h-[50vh] min-h-[400px] w-full">
        <Image
          src={heroImage?.imageUrl || 'https://picsum.photos/seed/career-compass-hero/1200/600'}
          alt="Students planning their future"
          fill
          className="rounded-lg object-cover"
          data-ai-hint="students future planning"
          priority
        />
        <div className="absolute inset-0 flex flex-col items-center justify-center rounded-lg bg-black/50 text-center">
          <h1 className="mb-4 font-headline text-4xl font-bold text-white md:text-6xl">Find Your Future</h1>
          <p className="max-w-2xl text-lg text-white/90 md:text-xl">
            CareerCompass helps you navigate the complexities of career planning with personalized recommendations,
            roadmaps, and AI-powered guidance.
          </p>
          <Button asChild className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90">
            <Link href="/recommendation">
              Get Started <ArrowRight className="ml-2" />
            </Link>
          </Button>
        </div>
      </section>

      <section>
        <h2 className="mb-8 text-center font-headline text-3xl font-bold">Our Features</h2>
        <div className="grid grid-cols-1 gap-8 md:grid-cols-3">
          {features.map(feature => (
            <Card
              key={feature.title}
              className="flex flex-col text-center transition-shadow duration-300 hover:shadow-lg"
            >
              <CardHeader>
                <div className="mx-auto mb-4 rounded-full bg-primary/10 p-3">{feature.icon}</div>
                <CardTitle>{feature.title}</CardTitle>
              </CardHeader>
              <CardContent className="flex-grow">
                <CardDescription>{feature.description}</CardDescription>
              </CardContent>
              <div className="p-6 pt-0">
                <Button variant="outline" asChild>
                  <Link href={feature.href}>
                    Explore <ArrowRight className="ml-2" />
                  </Link>
                </Button>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
