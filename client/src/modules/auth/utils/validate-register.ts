export const validateRegister = ({ name, email, password }: User) => {
  if (name === undefined || name.trim() === "" || name.trim().length < 1) {
    return { valid: false, message: "Nome inválido" };
  }

  if (email === undefined || email.trim() === "") {
    return { valid: false, message: "Email inválido" };
  }

  if (password === undefined || password.trim() === "" || password.length < 6) {
    return { valid: false, message: "Senha inválida" };
  }

  return { valid: true, message: "Data provided OK" };
};
