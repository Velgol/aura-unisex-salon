export interface Service {
  id: string;
  name: string;
  description: string;
  duration?: string;
  price?: string;
  category: 'hair' | 'skin' | 'beauty' | 'grooming' | 'nails';
  features: string[];
}

export interface Reel {
  id: string;
  videoUrl: string;
  coverUrl: string;
  category: 'hair' | 'skin' | 'beauty' | 'grooming' | 'nails';
  caption: string;
  views: string;
  likes: string;
  duration?: string;
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'hair' | 'skin' | 'beauty' | 'grooming' | 'nails';
  imageUrl: string;
  beforeImageUrl?: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  rating: number;
  text: string;
  service: string;
  date: string;
  avatarUrl: string;
}

export interface BookingForm {
  fullName: string;
  phoneNumber: string;
  serviceId: string;
  preferredDate: string;
  preferredTime: string;
  message: string;
}
