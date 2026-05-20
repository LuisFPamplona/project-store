import { Card } from "@/components/ui/card";
import Image from "next/image";
import { Product } from "../types/products.types";

type Props = {
  product: Product;
};

function ProductCard({ product }: Props) {
  return (
    <>
      <Card>
        <div>
          <Image
            src={product.image}
            alt={product.title}
            width={400}
            height={400}
            className="rounded-md"
          />

          <div>
            <h2 className="font-semibold">{product.title}</h2>

            <p className="text-muted-foreground">R$ {product.price}</p>
          </div>
        </div>
      </Card>
    </>
  );
}

export default ProductCard;
