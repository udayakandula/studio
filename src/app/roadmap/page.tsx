'use client';

import {useState, useEffect} from 'react';
import {useSearchParams} from 'next/navigation';
import {Select, SelectContent, SelectItem, SelectTrigger, SelectValue} from '@/components/ui/select';
import {careers, roadmaps} from '@/lib/data';
import {Card, CardHeader, CardTitle, CardDescription} from '@/components/ui/card';
import {CheckCircle2} from 'lucide-react';

export default function RoadmapPage() {
  const searchParams = useSearchParams();
  const careerIdFromQuery = searchParams.get('careerId');
  const [selectedCareerId, setSelectedCareerId] = useState<string | undefined>(
    careerIdFromQuery || careers[0]?.id
  );

  useEffect(() => {
    if (careerIdFromQuery) {
      setSelectedCareerId(careerIdFromQuery);
    }
  }, [careerIdFromQuery]);

  const selectedRoadmap = roadmaps.find(r => r.careerId === selectedCareerId);

  return (
    <div className="mx-auto max-w-4xl">
      <div className="mb-12 text-center">
        <h1 className="font-headline text-4xl font-bold">Skills Roadmap</h1>
        <p className="text-muted-foreground">Your step-by-step guide to a new career.</p>
      </div>

      <div className="mx-auto mb-8 max-w-sm">
        <Select onValueChange={setSelectedCareerId} value={selectedCareerId}>
          <SelectTrigger className="w-full">
            <SelectValue placeholder="Select a career path..." />
          </SelectTrigger>
          <SelectContent>
            {careers.map(career => (
              <SelectItem key={career.id} value={career.id}>
                {career.title}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {selectedRoadmap ? (
        <div className="relative pl-6">
          <div className="absolute left-[35px] top-0 h-full w-0.5 -translate-x-1/2 bg-border"></div>

          <div className="space-y-12">
            {selectedRoadmap.steps.map((step, index) => (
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
      ) : (
        <div className="py-10 text-center">
          <p className="text-muted-foreground">Select a career to see its roadmap.</p>
        </div>
      )}
    </div>
  );
}
