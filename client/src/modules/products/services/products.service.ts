import { Product } from "../types/products.types";

export const getProducts = async (): Promise<Product[]> => {
  return [
    {
      id: "1",
      title: "Teclado Gamer",
      price: 299,
      image: "https://placehold.co/400",
    },
    {
      id: "2",
      title: "Mouse Gamer",
      price: 199,
      image: "https://placehold.co/400",
    },
  ];
};
