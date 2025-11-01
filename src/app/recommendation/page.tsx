import {Card, CardContent, CardDescription, CardHeader, CardTitle} from '@/components/ui/card';
import {Checkbox} from '@/components/ui/checkbox';
import {Label} from '@/components/ui/label';
import {careers, interests} from '@/lib/data';

export default function RecommendationPage() {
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
                  <Checkbox id={interest.id} />
                  <Label htmlFor={interest.id} className="cursor-pointer">
                    {interest.name}
                  </Label>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
        <div className="md:col-span-3">
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {careers.map(career => (
              <Card key={career.id} className="transition-shadow hover:shadow-md">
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
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
