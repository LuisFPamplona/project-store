import {
  Table,
  TableBody,
  TableCell,
  TableFooter,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { CartItem } from "../types/cart.types";
import { Button } from "@/components/ui/button";
import { Trash } from "lucide-react";
import { removeFromCart } from "../services/cart.service";
import { toast } from "react-toastify";
import { useState } from "react";
import { Spinner } from "@/components/ui/spinner";

interface Props {
  cartItems: CartItem[];
  totalPrices: number;
}

function ProducTable({ cartItems, totalPrices }: Props) {
  const [isLoading, setIsLoading] = useState(false);

  const handleRemoveFromCart = async (productId: string) => {
    try {
      setIsLoading(true);
      const response = await removeFromCart(productId);

      if (response.success) {
        toast.success("Item removido do carrinho", { closeOnClick: true });
      }
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <>
      {cartItems.length > 0 && (
        <Table>
          <div>
            <TableHeader>
              <TableRow>
                <TableHead className="w-25">Nome</TableHead>
                <TableHead>Qtd.</TableHead>
                <TableHead className="text-right">Amount</TableHead>
                <TableHead className="text-right"></TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {cartItems.map((item) => {
                return (
                  <TableRow>
                    <TableCell className="font-medium">
                      {item.product.name}
                    </TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell className="text-left">
                      R${item.product.price}
                    </TableCell>
                    <TableCell>
                      {!isLoading && (
                        <Button
                          variant={"outline"}
                          size={"sm"}
                          onClick={() => handleRemoveFromCart(item.product.id)}
                        >
                          <Trash size={14} className="cursor-pointer" />
                        </Button>
                      )}
                      {isLoading && (
                        <Button variant={"outline"} size={"sm"}>
                          <Spinner />
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
            <TableFooter>
              <TableRow>
                <TableHead>Total</TableHead>
                <TableHead>
                  {totalPrices.toLocaleString("pt-BR", {
                    style: "currency",
                    currency: "BRL",
                  })}
                </TableHead>
              </TableRow>
            </TableFooter>
          </div>
        </Table>
      )}
      {cartItems.length < 1 && (
        <div className="flex flex-col justify-center items-center mt-32">
          <h1>Carrinho vazio.</h1>
        </div>
      )}
    </>
  );
}

export default ProducTable;
