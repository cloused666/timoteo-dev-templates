export interface Variant {
  id: number;
  name: string;
  color: string;
}

export interface Product {
  id: number;
  name: string;
  price: number;
  image: string;
  variants: Variant[];
}
