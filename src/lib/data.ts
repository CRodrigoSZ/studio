import { PlaceHolderImages } from './placeholder-images';
import type { ImagePlaceholder } from './placeholder-images';

export const navLinks = [
  { href: '#classes', label: 'Classes' },
  { href: '#instructors', label: 'Instructors' },
  { href: '#gallery', label: 'Gallery' },
  { href: '#tools', label: 'AI Tools' },
  { href: '#contact', label: 'Contact' },
];

export const classes = [
  {
    title: 'Beginner Ballet',
    description: 'Perfect for those new to ballet, focusing on fundamental techniques and positions.',
    schedule: 'Mon & Wed, 6:00 PM - 7:00 PM',
    instructor: 'Isabella Rossi',
  },
  {
    title: 'Intermediate Pointe',
    description: 'Develop your pointe work with advanced exercises and choreography.',
    schedule: 'Tue & Thu, 7:30 PM - 9:00 PM',
    instructor: 'Alexandre Dubois',
  },
  {
    title: 'Adult Ballet Flow',
    description: 'A graceful and fluid class for adults of all levels, combining ballet with contemporary movement.',
    schedule: 'Sat, 10:00 AM - 11:30 AM',
    instructor: 'Chloe Kim',
  },
  {
    title: 'Pre-Ballet (Ages 3-5)',
    description: 'A fun introduction to dance through creative movement and music.',
    schedule: 'Fri, 4:00 PM - 4:45 PM',
    instructor: 'Isabella Rossi',
  },
];

export const instructors = [
  {
    name: 'Isabella Rossi',
    style: 'Classical & Vaganova Method',
    bio: 'With over 15 years of professional experience with the Royal Ballet, Isabella brings a wealth of knowledge and a passion for teaching the foundations of classical technique.',
    imageId: 'instructor-1',
  },
  {
    name: 'Alexandre Dubois',
    style: 'Pointe & French School',
    bio: 'Alexandre is a former principal dancer from the Paris Opera Ballet. His expertise in pointe work and the elegant French style is unparalleled.',
    imageId: 'instructor-2',
  },
  {
    name: 'Chloe Kim',
    style: 'Contemporary Ballet & Improvisation',
    bio: 'Chloe merges the precision of ballet with the freedom of contemporary dance. She encourages students to find their unique artistic voice through movement.',
    imageId: 'instructor-3',
  },
];

export const galleryImageIds: string[] = [
  'gallery-1',
  'gallery-2',
  'gallery-3',
  'gallery-4',
  'gallery-5',
  'gallery-6',
];

export const getImage = (id: string): ImagePlaceholder | undefined => {
  return PlaceHolderImages.find((img) => img.id === id);
}

export const socialLinks = [
  { name: 'Instagram', href: '#' },
  { name: 'Facebook', href: '#' },
  { name: 'Twitter', href: '#' },
];
