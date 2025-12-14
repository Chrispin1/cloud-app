import { Link } from "react-router";
import { Logo } from "../../public/assets/logo/index";
import LoginForm from "@/components/LoginForm";

export default function Login() {
  return (
    <div className="min-h-svh flex flex-col items-center justify-center gap-6 p-6 ">
      <div className="flex max-w-sm w-full flex-col gap-6">
        <Link
          to="/"
          viewTransition
          className="flex items-center gap-2 self-center font-medium"
        >
          <div className="flex size-6 items-center justify-center">
            <Logo variant="icon" />
          </div>
          <p>Cloud-App</p>
        </Link>
        <LoginForm />
      </div>
    </div>
  );
}
