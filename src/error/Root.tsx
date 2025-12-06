import { Button } from "@/components/ui/button";
import { Link, useNavigate } from "react-router";

export default function RootError() {
  const navigate = useNavigate();
  return (
    <div className="min-h-screen flex items-center flex-col justify-center px-5 space-y-4">
      <h1 className="text-4xl font-bold mb-4">404. Page not found.</h1>
      <p className="text-xl text-center text-gray-500 tracking-tighter md:tracking-normal">
        The page does not exist or has been moved
      </p>
      <div className="flex items-center gap-4">
        <Button
          variant="outline"
          onClick={() => navigate(-1)}
          className="cursor-pointer  border-black/50 text-black px-4 py-2 rounded-md"
        >
          Go Back
        </Button>
        <Link to="/" viewTransition>
          <Button className="cursor-pointer bg-black text-white px-4 py-2 rounded-md">
            Take Me Home
          </Button>
        </Link>
      </div>
    </div>
  );
}
