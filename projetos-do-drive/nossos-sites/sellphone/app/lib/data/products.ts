import { Product } from "../../components/types/product";

export const products: Product[] = [
  {
    id: 1,
    name: "iPhone 14 Aquatic Case",
    price: 39.99,
    image: "/iphone14-aquatic.jpg",
    variants: [
      { id: 1, name: "Azul", color: "#0000FF" },
      { id: 2, name: "Vermelho", color: "#FF0000" },
    ],
  },
  {
    id: 2,
    name: "iPhone 14 Leather Case",
    price: 49.99,
    image: "/iphone14-leather.jpg",
    variants: [
      { id: 1, name: "Marrom", color: "#8B4513" },
      { id: 2, name: "Preto", color: "#000000" },
      { id: 3, name: "Natural", color: "#DEB887" },
    ],
  },
  {
    id: 3,
    name: "iPhone 15 Pink Floral Case",
    price: 39.99,
    image: "/iphone15-pink.jpg",
    variants: [
      { id: 1, name: "Rosa", color: "#FFC0CB" },
      { id: 2, name: "Rosa Claro", color: "#FFB6C1" },
    ],
  },
  {
    id: 4,
    name: "Samsung Galaxy S23 Force Case",
    price: 39.99,
    image: "/samsung-s23.jpg",
    variants: [
      { id: 1, name: "Azul", color: "#0000FF" },
      { id: 2, name: "Preto", color: "#000000" },
    ],
  },
];
