"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import Link from "next/link";
import { useState } from "react";
import { validateLogin } from "../utils/validate-login";
import { toast } from "react-toastify";
import { loginUser } from "../services/login.service";
import axios from "axios";
import { useRouter } from "next/navigation";
import { useAuth } from "../hooks/useAuth";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { loadUser } = useAuth();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();

    const isValid = validateLogin({ email, password });

    if (!isValid.valid) {
      toast.error(isValid.message);
      return;
    }

    const data = await loginUser({ email, password });

    if (data.success) {
      try {
        await loadUser();

        toast.success(data.message, {
          onOpen: () => router.push("/"),
          closeOnClick: true,
          pauseOnHover: false,
        });
      } catch (error) {
        if (axios.isAxiosError(error)) {
          toast.error(error.response?.data.message);
        }
      }
    }
  };
  return (
    <Card className="w-full max-w-sm">
      <CardHeader>
        <CardTitle>Entre na sua conta</CardTitle>
        <CardDescription>Digite seu email abaixo para entrar</CardDescription>
        <CardAction>
          <Link href={"/register"}>
            <Button variant="link">Criar conta</Button>
          </Link>
        </CardAction>
      </CardHeader>
      <CardContent>
        <form onSubmit={(e) => handleLogin(e)}>
          <div className="flex flex-col gap-6">
            <div className="grid gap-2">
              <Label htmlFor="email">Email</Label>
              <Input
                onChange={(e) => setEmail(e.target.value)}
                id="email"
                type="email"
                placeholder="m@example.com"
                required
              />
            </div>
            <div className="grid gap-2">
              <div className="flex items-center">
                <Label htmlFor="password">Senha</Label>
                <a
                  href="#"
                  className="ml-auto inline-block text-sm underline-offset-4 hover:underline"
                >
                  Esqueceu a senha?
                </a>
              </div>
              <Input
                id="password"
                type="password"
                required
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
        </form>
      </CardContent>
      <CardFooter className="flex-col gap-2">
        <Button
          type="submit"
          className="w-full"
          onClick={(e) => handleLogin(e)}
        >
          Login
        </Button>
        <Button variant="outline" className="w-full">
          Login com Google
        </Button>
      </CardFooter>
    </Card>
  );
}
