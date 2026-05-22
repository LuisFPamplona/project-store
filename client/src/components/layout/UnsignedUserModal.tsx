"use client";

import { Card, CardAction, CardFooter } from "../ui/card";
import { Button } from "../ui/button";
import Link from "next/link";

interface Props {
  display: string;
}

function UnsignedUserModal({ display }: Props) {
  return (
    <Card className={`w-32 ${display}`}>
      <CardAction className="w-full flex justify-center">
        <Button>
          <Link href={"/login"}>Fazer login</Link>
        </Button>
      </CardAction>
      <CardFooter className="w-full flex justify-center">
        <a href="/register">Registrar-se</a>
      </CardFooter>
    </Card>
  );
}

export default UnsignedUserModal;
