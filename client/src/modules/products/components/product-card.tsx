"use client";

import { Card, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import { Product } from "../types/products.types";
import { Button } from "@/components/ui/button";

import { useRouter } from "next/navigation";
import { addToCart } from "@/modules/cart/services/cart.service";
import { useEffect, useState } from "react";
import { Spinner } from "@/components/ui/spinner";
import { toast } from "react-toastify";
import { authMe } from "@/modules/auth/services/authMe.service";

type Props = {
  product: Product;
};

function ProductCard({ product }: Props) {
  const [isAuthenticated, setIsAuthenticated] = useState(false);

  const authUser = async () => {
    const user = await authMe();

    setIsAuthenticated(user.success);
  };

  useEffect(() => {
    authUser();
  }, []);

  const router = useRouter();

  const [addLoading, setAddLoading] = useState(false);

  const handleAddToCart = async (id: string) => {
    setAddLoading(true);

    try {
      const response = await addToCart(id);

      if (response.success) {
        toast.success("Produto adicionado ao carrinho", { closeOnClick: true });
      }
    } finally {
      setAddLoading(false);
    }
  };

  return (
    <>
      <Card>
        <div>
          <Image
            src={"/400.svg"}
            alt={product.name}
            width={400}
            height={400}
            className="rounded-md"
          />

          <div>
            <h2 className="font-semibold">{product.name}</h2>

            <p className="text-muted-foreground">R$ {product.price}</p>
          </div>
        </div>
        <CardFooter className="flex justify-between">
          {isAuthenticated && !addLoading && (
            <Button
              onClick={() => {
                handleAddToCart(product.id);
              }}
            >
              Adicionar ao carrinho
            </Button>
          )}

          {!isAuthenticated && (
            <Button onClick={() => router.push("/login")}>
              Adicionar ao carrinho
            </Button>
          )}
          {addLoading && (
            <Button>
              Adicionando <Spinner />
            </Button>
          )}
          <Button variant={"outline"}>Detalhes</Button>
        </CardFooter>
      </Card>
    </>
  );
}

export default ProductCard;
