'use client';

import {useState, useTransition} from 'react';
import {Button} from '@/components/ui/button';
import {Card, CardContent, CardHeader, CardTitle, CardDescription} from '@/components/ui/card';
import {Loader2, CheckCircle2} from 'lucide-react';
import {useToast} from '@/hooks/use-toast';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';
import {Checkbox} from '@/components/ui/checkbox';
import {Label} from '@/components/ui/label';
import {careers, interests} from '@/lib/data';
import type {RoadmapStep} from '@/lib/data';

type CareerPathPanelProps = {
  aiAction: (input: {career: string; interests: string[]}) => Promise<{roadmap: RoadmapStep[]}>;
};

export function CareerPathPanel({aiAction}: CareerPathPanelProps) {
  const [selectedCareer, setSelectedCareer] = useState<string>('');
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);
  const [roadmap, setRoadmap] = useState<RoadmapStep[] | null>(null);
  const [isPending, startTransition] = useTransition();
  const {toast} = useToast();

  const handleInterestChange = (interestId: string) => {
    setSelectedInterests(prev =>
      prev.includes(interestId) ? prev.filter(id => id !== interestId) : [...prev, interestId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCareer || isPending) return;

    setRoadmap(null);

    startTransition(async () => {
      try {
        const response = await aiAction({career: selectedCareer, interests: selectedInterests});
        setRoadmap(response.roadmap);
      } catch (error) {
        console.error('AI action failed', error);
        toast({
          variant: 'destructive',
          title: 'Uh oh! Something went wrong.',
          description: 'There was a problem generating the roadmap. Please try again later.',
        });
      }
    });
  };

  return (
    <Card className="h-full">
      <CardContent className="p-4">
        <form onSubmit={handleSubmit} className="mb-8 space-y-6">
          <div className="space-y-2">
            <Label className="text-lg font-semibold">Select a Career</Label>
            <Select onValueChange={setSelectedCareer} value={selectedCareer}>
              <SelectTrigger>
                <SelectValue placeholder="Choose a career..." />
              </SelectTrigger>
              <SelectContent>
                {careers.map(career => (
                  <SelectItem key={career.id} value={career.title}>
                    {career.title}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <Label className="text-lg font-semibold">Select Your Interests (optional)</Label>
            <div className="grid grid-cols-2 gap-4 rounded-md border p-4 sm:grid-cols-3">
              {interests.map(interest => (
                <div key={interest.id} className="flex items-center gap-2">
                  <Checkbox
                    id={`interest-${interest.id}`}
                    checked={selectedInterests.includes(interest.name)}
                    onCheckedChange={() => handleInterestChange(interest.name)}
                  />
                  <Label htmlFor={`interest-${interest.id}`} className="cursor-pointer">
                    {interest.name}
                  </Label>
                </div>
              ))}
            </div>
          </div>

          <Button type="submit" className="w-full" disabled={isPending || !selectedCareer}>
            {isPending ? (
              <Loader2 className="mr-2 h-4 w-4 animate-spin" />
            ) : (
              'Generate Personalized Roadmap'
            )}
          </Button>
        </form>

        {isPending && (
          <div className="flex items-center justify-center py-10">
            <Loader2 className="h-8 w-8 animate-spin text-primary" />
            <p className="ml-4 text-muted-foreground">Generating your roadmap...</p>
          </div>
        )}

        {roadmap && (
          <div>
            <h2 className="mb-4 text-center font-headline text-2xl font-bold">
              Your Personalized Roadmap for {selectedCareer}
            </h2>
            <div className="relative pl-6">
              <div className="absolute left-[35px] top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>
              <div className="space-y-12">
                {roadmap.map((step, index) => (
                  <div key={index} className="relative flex items-start">
                    <div className="absolute left-[35px] top-2 z-10 flex h-8 w-8 -translate-x-1/2 items-center justify-center rounded-full bg-primary">
                      <CheckCircle2 className="h-5 w-5 text-primary-foreground" />
                    </div>
                    <div className="ml-16 w-full">
                      <Card className="shadow-sm">
                        <CardHeader>
                          <div className="flex items-baseline justify-between">
                            <CardTitle>{step.title}</CardTitle>
                            <p className="text-sm font-medium text-muted-foreground">{step.duration}</p>
                          </div>
                          <CardDescription className="pt-2">{step.description}</CardDescription>
                        </CardHeader>
                      </Card>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
