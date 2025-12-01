
import { useMutation } from "@tanstack/react-query";
import { registerUser } from "../../api/user/register";

type User = {
  id?: string;
  name?: string;
  email?: string;
  password?: string;
};

export const useRegister = () => {
  return useMutation({
    mutationFn: (user: Partial<User>) => registerUser(user),
  });
};