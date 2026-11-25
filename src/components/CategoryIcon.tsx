import {
  Anchor,
  Briefcase,
  Car,
  HeartPulse,
  Home,
  Plane,
  ShieldCheck,
  UserCheck,
} from 'lucide-react';
import type { InsuranceCategory } from '../types/insurance';

interface CategoryIconProps {
  name: InsuranceCategory['iconName'];
  className?: string;
}

export function CategoryIcon({ name, className = 'h-6 w-6' }: CategoryIconProps) {
  switch (name) {
    case 'Car':
      return <Car className={className} aria-hidden="true" />;
    case 'HeartPulse':
      return <HeartPulse className={className} aria-hidden="true" />;
    case 'Home':
      return <Home className={className} aria-hidden="true" />;
    case 'Plane':
      return <Plane className={className} aria-hidden="true" />;
    case 'ShieldCheck':
      return <ShieldCheck className={className} aria-hidden="true" />;
    case 'Briefcase':
      return <Briefcase className={className} aria-hidden="true" />;
    case 'Anchor':
      return <Anchor className={className} aria-hidden="true" />;
    case 'UserCheck':
      return <UserCheck className={className} aria-hidden="true" />;
  }
}
