"use client";

import { ShoppingCart, User } from "lucide-react";
import { Input } from "../ui/input";
import Link from "next/link";
import UnsignedUserModal from "./UnsignedUserModal";
import { useEffect, useRef, useState } from "react";
import SignedUserModal from "./SignedUserModal";
import Cart from "@/modules/cart/components/cart";
import { useRouter } from "next/navigation";
import { useAuth } from "@/modules/auth/hooks/useAuth";

function Header() {
  const [display, setDisplay] = useState("hidden");
  const router = useRouter();
  const { isAuthenticated } = useAuth();
  const wrapperRef = useRef<HTMLDivElement | null>(null);

  const handleDisplay = () => {
    setDisplay((current) => (current === "hidden" ? "" : "hidden"));
  };

  useEffect(() => {
    const handleOutsideClick = (event: MouseEvent) => {
      if (!wrapperRef.current) return;
      if (!wrapperRef.current.contains(event.target as Node)) {
        setDisplay("hidden");
      }
    };

    document.addEventListener("mousedown", handleOutsideClick);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
    };
  }, []);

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
        <div className="relative" ref={wrapperRef}>
          <div onClick={handleDisplay}>
            <User className="border-2 rounded-full border-white" color="white" />
          </div>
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
