'use client';

import {useState} from 'react';
import {useRouter} from 'next/navigation';
import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Checkbox} from '@/components/ui/checkbox';
import {Label} from '@/components/ui/label';
import {careers, interests} from '@/lib/data';
import {Button} from '@/components/ui/button';
import {Filter} from 'lucide-react';

export default function RecommendationPage() {
  const [stagedInterests, setStagedInterests] = useState<string[]>([]);
  const [appliedInterests, setAppliedInterests] = useState<string[]>([]);
  const router = useRouter();

  const handleInterestChange = (interestId: string) => {
    setStagedInterests(prev =>
      prev.includes(interestId) ? prev.filter(id => id !== interestId) : [...prev, interestId]
    );
  };

  const applyFilters = () => {
    setAppliedInterests(stagedInterests);
  };

  const filteredCareers =
    appliedInterests.length > 0
      ? careers.filter(career => career.interests.some(interest => appliedInterests.includes(interest)))
      : careers;

  const handleCareerClick = (careerId: string) => {
    router.push(`/roadmap?careerId=${careerId}`);
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="font-headline text-4xl font-bold">Career Recommendations</h1>
        <p className="text-muted-foreground">Explore potential career paths based on your interests.</p>
      </div>

      <div className="grid grid-cols-1 gap-8 md:grid-cols-4">
        <div className="md:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Filter by Interest</CardTitle>
            </CardHeader>
            <CardContent className="flex flex-col gap-4">
              {interests.map(interest => (
                <div key={interest.id} className="flex items-center space-x-2">
                  <Checkbox
                    id={interest.id}
                    checked={stagedInterests.includes(interest.id)}
                    onCheckedChange={() => handleInterestChange(interest.id)}
                  />
                  <Label htmlFor={interest.id} className="cursor-pointer">
                    {interest.name}
                  </Label>
                </div>
              ))}
              <Button onClick={applyFilters} className="mt-4">
                <Filter className="mr-2 h-4 w-4" />
                Apply Filters
              </Button>
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-3">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {filteredCareers.length > 0 ? (
              filteredCareers.map(career => (
                <Card
                  key={career.id}
                  className="cursor-pointer transition-shadow hover:shadow-md"
                  onClick={() => handleCareerClick(career.id)}
                >
                  <CardHeader className="flex flex-row items-center gap-4">
                    <div className="rounded-lg bg-primary/10 p-3">
                      <career.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle>{career.title}</CardTitle>
                      <CardDescription className="mt-1">{career.description}</CardDescription>
                    </div>
                  </CardHeader>
                </Card>
              ))
            ) : (
              <p className="text-muted-foreground">No careers match the selected interests. Please try different filters.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
