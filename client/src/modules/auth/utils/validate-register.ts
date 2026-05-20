interface Props {
  name: string;
  email: string;
  password: string;
}
export const validateRegister = ({ name, email, password }: Props) => {
  if (name.trim() === "" || name === undefined || name.trim().length < 1) {
    return { valid: false, message: "Invalid name" };
  }

  if (email.trim() === "" || email === undefined) {
    return { valid: false, message: "Invalid email" };
  }

  if (password.trim() === "" || password === undefined || password.length < 6) {
    return { valid: false, message: "Invalid password" };
  }

  return { valid: true, message: "Data provided OK" };
};
