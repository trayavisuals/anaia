export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price?: string;
  image: string;
  tag?: string;
  category: 'pasta' | 'pizza' | 'dessert' | 'steak' | 'all';
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export interface Reservation {
  name: string;
  phone: string;
  date: string;
  time: string;
  guests: number;
  specialRequests: string;
}
