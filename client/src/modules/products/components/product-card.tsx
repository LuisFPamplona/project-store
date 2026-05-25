import { Card, CardFooter } from "@/components/ui/card";
import Image from "next/image";
import { Product } from "../types/products.types";
import { Button } from "@/components/ui/button";

type Props = {
  product: Product;
};

function ProductCard({ product }: Props) {
  return (
    <>
      <Card>
        <div>
          <Image
            src={"/public/400.svg"}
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
          <Button>Adicionar ao carrinho</Button>
          <Button variant={"outline"}>Detalhes</Button>
        </CardFooter>
      </Card>
    </>
  );
}

export default ProductCard;
