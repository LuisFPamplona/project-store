"use client";

import { ShoppingCart, User } from "lucide-react";
import { Input } from "../ui/input";
import Link from "next/link";
import UnsignedUserModal from "./UnsignedUserModal";
import { useState } from "react";
import SignedUserModal from "./SignedUserModal";
import { useAuthStore } from "@/modules/auth/stores/auth.stores";
import Cart from "@/modules/cart/components/cart";
import { useRouter } from "next/navigation";

function Header() {
  const [display, setDisplay] = useState("hidden");
  const router = useRouter();

  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  const handleDisplay = () => {
    if (display === "hidden") {
      setDisplay("");
    } else {
      setDisplay("hidden");
    }
  };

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
        <div className="relative" onClick={handleDisplay}>
          <User className="border-2 rounded-full border-white" color="white" />
          <div className="absolute left-[50%] translate-x-[-50%] mt-2">
            {!isAuthenticated && <UnsignedUserModal display={display} />}
            {isAuthenticated && <SignedUserModal display={display} />}
          </div>
        </div>
        {isAuthenticated && <Cart />}
        {!isAuthenticated && (
          <ShoppingCart color="white" onClick={() => router.push("/login")} />
        )}
      </div>
    </div>
  );
}

export default Header;
