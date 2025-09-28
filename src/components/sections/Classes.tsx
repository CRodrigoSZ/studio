import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { classes } from '@/lib/data';
import { Calendar, User } from 'lucide-react';

export function Classes() {
  return (
    <SectionWrapper
      id="classes"
      title="Our Classes"
      subtitle="From foundational techniques to advanced pointe work, we offer classes for every level and age."
      className="bg-background"
    >
      <div className="grid gap-8 md:grid-cols-2">
        {classes.map((item) => (
          <Card key={item.title} className="flex flex-col transition-transform transform hover:-translate-y-1 hover:shadow-xl bg-card">
            <CardHeader>
              <CardTitle className="font-headline text-2xl">{item.title}</CardTitle>
              <CardDescription>{item.description}</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col gap-4 mt-auto">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <span>{item.schedule}</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <User className="h-4 w-4" />
                <span>{item.instructor}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </SectionWrapper>
  );
}
