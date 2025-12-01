import { House } from "lucide-react";

export default function Home() {
  return (
    <div className="flex flex-col  h-screen justify-center items-center">
      <House className="mb-4" size={48} />
      <h1 className="text-3xl">Home page</h1>
    </div>
  );
}