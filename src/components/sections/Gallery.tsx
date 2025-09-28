import Image from 'next/image';
import { SectionWrapper } from '@/components/layout/SectionWrapper';
import { galleryImageIds, getImage } from '@/lib/data';
import { Card, CardContent } from '@/components/ui/card';

export function Gallery() {
  return (
    <SectionWrapper
      id="gallery"
      title="In the Studio"
      subtitle="A glimpse into the beauty and dedication of our dancers."
      className="bg-background"
    >
      <div className="columns-2 gap-4 sm:columns-3">
        {galleryImageIds.map((id, index) => {
          const image = getImage(id);
          if (!image) return null;
          return (
            <div key={id} className="mb-4 break-inside-avoid">
               <Card className="overflow-hidden group bg-card">
                  <Image
                    src={image.imageUrl}
                    alt={image.description}
                    width={600}
                    height={index % 2 === 0 ? 800 : 600}
                    className="h-auto w-full object-cover transition-transform duration-300 group-hover:scale-105"
                    data-ai-hint={image.imageHint}
                  />
               </Card>
            </div>
          );
        })}
      </div>
    </SectionWrapper>
  );
}
