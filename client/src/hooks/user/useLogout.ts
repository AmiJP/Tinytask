import { useMutation } from "@tanstack/react-query";
import { logoutUser } from "@/api/user/logout";
import { useAtom } from "jotai";
import { useNavigate } from "react-router-dom";
import { setAuthTokenAtom, setAuthUserAtom } from "@/atoms/authAtom";

export const useLogout = () => {
  const [, setUser] = useAtom(setAuthUserAtom);
  const [, setToken] = useAtom(setAuthTokenAtom);
  const navigate = useNavigate();

  return useMutation({
    mutationFn: logoutUser,
    onSuccess: () => {
      setUser(null);
      setToken(null);
      navigate("/login");
    },
  });
};
