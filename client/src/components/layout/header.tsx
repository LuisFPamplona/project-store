import { ShoppingCart, User } from "lucide-react";
import { Input } from "../ui/input";
import Link from "next/link";

function Header() {
  return (
    <div className="w-full h-22 bg-black flex justify-center gap-32 items-center">
      <div>
        <Link href={"/"}>
          <h2 className="text-white font-medium text-3xl">Nome da loja</h2>
        </Link>
      </div>
      <div className="flex justify-center">
        <Input className="w-2xl h-12 bg-white text-lg" />
      </div>
      <div className="flex gap-6">
        <User className="border-2 rounded-full border-white" color="white" />
        <ShoppingCart color="white" />
      </div>
    </div>
  );
}

export default Header;
