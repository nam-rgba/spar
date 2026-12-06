import type { Store } from "./store.dto";

export interface Dish {
  id: number;
  name: string;
  avatar: string;
  images: string[];
  description: string;
  price: number;
  cost: number;
  createdAt: number;
  updatedAt: number;
  store: Store;
}
