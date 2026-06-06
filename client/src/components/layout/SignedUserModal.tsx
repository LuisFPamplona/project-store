import { Card, CardAction, CardFooter, CardHeader } from "../ui/card";
import { Button } from "../ui/button";
import { logoutUser } from "@/modules/auth/services/logout.service";
import { useAuth } from "@/modules/auth/hooks/useAuth";

interface Props {
  display: string;
}

function SignedUserModal({ display }: Props) {
  const { user, setUser } = useAuth();

  const handleLogout = async () => {
    try {
      await logoutUser();
      setUser(null);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  return (
    <Card className={`w-36 ${display}`}>
      <CardHeader>Olá, {user?.name}!</CardHeader>
      <CardAction className="w-full flex flex-col justify-center px-2 gap-2">
        <Button className="cursor-pointer">Minha conta</Button>
        <Button className="cursor-pointer">Meus pedidos</Button>
      </CardAction>
      <CardFooter
        className="w-full flex justify-center cursor-pointer"
        onClick={handleLogout}
      >
        Sair
      </CardFooter>
    </Card>
  );
}

export default SignedUserModal;
