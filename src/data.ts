import { Service } from './types';

export const SERVICES: Service[] = [
  {
    id: 'classic-haircut',
    name: 'Classic Haircut',
    price: 15,
    description: 'Precision scissor and clipper work tailored to your head shape and style.',
    iconName: 'Scissors'
  },
  {
    id: 'beard-trim',
    name: 'Beard Trim',
    price: 10,
    description: 'Expert outlining, trimming, and conditioning to keep your beard sharp.',
    iconName: 'Sparkles'
  },
  {
    id: 'hot-towel-shave',
    name: 'Hot Towel Shave',
    price: 20,
    description: 'Traditional straight-razor shave with warm herbal towels and soothing balm.',
    iconName: 'Thermometer'
  },
  {
    id: 'hair-beard-combo',
    name: 'Hair + Beard Combo',
    price: 22,
    description: 'Our ultimate package. The signature haircut combined with complete beard grooming.',
    iconName: 'UserCheck'
  },
  {
    id: 'kids-haircut',
    name: 'Kids Haircut',
    price: 12,
    description: 'A snappy, fresh haircut for young gentlemen under the age of 12.',
    iconName: 'Baby'
  },
  {
    id: 'hair-color',
    name: 'Hair Color',
    price: 35,
    description: 'Professional gray blending or custom coloring to elevate your modern look.',
    iconName: 'Palette'
  }
];

export const TIME_SLOTS = [
  '9:00 AM',
  '10:00 AM',
  '11:00 AM',
  '12:00 PM',
  '1:00 PM',
  '2:00 PM',
  '3:00 PM',
  '4:00 PM',
  '5:00 PM',
  '6:00 PM',
  '7:00 PM',
  '8:00 PM'
];
