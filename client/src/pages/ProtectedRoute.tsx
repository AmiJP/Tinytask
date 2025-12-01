import { useAtom } from "jotai";
import { authUserAtom } from "@/atoms/authAtom";
import { Navigate } from "react-router-dom";

export function ProtectedRoute({ children }: { children: JSX.Element }) {
  const [authUser] = useAtom(authUserAtom);

  if (!authUser) {
    return <Navigate to="/login" replace />;
  }

  return children;
}
