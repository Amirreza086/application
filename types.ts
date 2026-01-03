export interface PopularLocation {
  id: number;
  title: string;
  distance: string;
  rating: number;
  image: string;
}

export interface Category {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  count?: number; // Optional for flexibility
  image: string;
}

export interface User {
  name: string;
  avatar: string;
}