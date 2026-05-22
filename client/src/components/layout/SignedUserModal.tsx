"use client";

import { Card, CardAction, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import { useAuthStore } from "@/modules/auth/stores/auth.stores";

interface Props {
  display: string;
}

function SignedUserModal({ display }: Props) {
  const logout = useAuthStore((state) => state.logout);

  return (
    <Card className={`w-36 ${display}`}>
      <CardAction className="w-full flex flex-col justify-center px-2 gap-2">
        <Button className="cursor-pointer">Minha conta</Button>
        <Button className="cursor-pointer">Meus pedidos</Button>
      </CardAction>
      <CardFooter
        className="w-full flex justify-center cursor-pointer"
        onClick={logout}
      >
        Sair
      </CardFooter>
    </Card>
  );
}

export default SignedUserModal;
