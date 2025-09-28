import Image from 'next/image';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { instructors, getImage } from '@/lib/data';

export function Instructors() {
  return (
    <SectionWrapper
      id="instructors"
      title="Meet Our Instructors"
      subtitle="Learn from the best. Our instructors are accomplished professionals with a passion for teaching."
    >
      <div className="grid gap-10 md:grid-cols-1 lg:grid-cols-3">
        {instructors.map((instructor) => {
          const image = getImage(instructor.imageId);
          return (
            <Card key={instructor.name} className="text-center flex flex-col items-center pt-8 hover:shadow-lg transition-shadow bg-card">
              <CardHeader className="items-center">
                {image && (
                   <Avatar className="h-24 w-24 mb-4">
                     <AvatarImage src={image.imageUrl} alt={instructor.name} data-ai-hint={image.imageHint} />
                     <AvatarFallback>{instructor.name.charAt(0)}</AvatarFallback>
                   </Avatar>
                )}
                <CardTitle className="font-headline text-2xl">{instructor.name}</CardTitle>
                <Badge variant="secondary">{instructor.style}</Badge>
              </CardHeader>
              <CardContent>
                <CardDescription>{instructor.bio}</CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
