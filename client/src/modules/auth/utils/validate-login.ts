export const validateLogin = ({ email, password }: User) => {
  if (email === undefined || email.trim() === "") {
    return { valid: false, message: "Email inválido" };
  }

  if (password === undefined || password.trim() === "") {
    return { valid: false, message: "Senha inválida" };
  }

  return { valid: true, message: "Data provided OK" };
};
