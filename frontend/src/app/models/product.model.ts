export interface Product {
  id: number;
  title: string;
  price: number;
  artisanId: number | null;
  imageURL?: string | null;
}