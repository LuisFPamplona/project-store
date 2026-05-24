import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetDescription,
  SheetFooter,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { ShoppingCart } from "lucide-react";
import ProductTable from "./product-table";
import { useEffect, useState } from "react";
import { getCart } from "../services/cart.service";
import { CartType } from "../types/cart.types";

const Cart = () => {
  const [cart, setCart] = useState<CartType | null>(null);

  useEffect(() => {
    const loadCart = async () => {
      try {
        const data = await getCart();

        setCart(data.data);
      } catch (err) {
        console.error("Error loading cart", err);
      }
    };

    loadCart();
  }, []);

  useEffect(() => {
    console.log(cart);
  }, [cart]);

  return (
    <Sheet>
      <SheetTrigger asChild>
        <ShoppingCart color="white" />
      </SheetTrigger>
      <SheetContent>
        <SheetHeader>
          <SheetTitle>Meu carrinho</SheetTitle>
          <SheetDescription>
            Seus itens estao esperando por voce.
          </SheetDescription>
        </SheetHeader>

        {cart !== null && (
          <div className="px-4">
            <ProductTable
              cartItems={cart.cartItems}
              totalPrices={cart.totalPrices}
            />
          </div>
        )}

        <SheetFooter>
          {cart !== null && cart.cartItems.length > 0 && (
            <Button type="submit">Fechar pedido</Button>
          )}
          <SheetClose asChild>
            <Button variant="outline">Close</Button>
          </SheetClose>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};

export default Cart;
