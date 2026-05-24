import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { CartItem } from "../types/cart.types";
import Link from "next/link";
import { Button } from "@/components/ui/button";

interface Props {
  cartItems: CartItem[];
  totalPrices: number;
}

function ProducTable({ cartItems }: Props) {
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
              </TableRow>
            </TableHeader>
            <TableBody>
              {cartItems.map((item) => {
                return (
                  <TableRow>
                    <TableCell className="font-medium">
                      {item.product.title}
                    </TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell className="text-right">
                      R${item.product.price}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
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
