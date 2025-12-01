import { Link } from "react-router-dom";
import { useAtom } from "jotai";
import { authUserAtom } from "@/atoms/authAtom";
import { useLogout } from "@/hooks/user/useLogout";
import { Button } from "./ui/button";

function Navbar() {
  const [authUser] = useAtom(authUserAtom);
  const logoutMutation = useLogout();

  function handleLogout() {
    logoutMutation.mutate();
  }

  return (
    <nav className="p-4 border-b flex justify-between">
      <div>
        <Link to="/" className="text-xl font-bold">
          TinyTask
        </Link>
      </div>

      <div className="flex gap-4 items-center">
        {authUser ? (
          <>
            <span className="text-gray-600">Hello, {authUser.name}</span>
            <Button variant="outline" onClick={handleLogout}>
              Logout
            </Button>
            <Link to="/dashboard">
            <Button>
              Dashboard
            </Button>
            </Link>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:underline">Login</Link>
            <Link to="/register" className="hover:underline">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
