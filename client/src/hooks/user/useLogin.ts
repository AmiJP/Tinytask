
import { useMutation } from "@tanstack/react-query";
import { loginUser } from "../../api/user/login";
import type { User } from "../../types/type";

export const useLogin = () => {
  return useMutation({
    mutationFn: (user: Partial<User>) => loginUser(user),
  });
};