import Login from "@/auth/Login";
import RootError from "@/error/Root";
import Home from "@/pages/drive/Home";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Home,
    ErrorBoundary: RootError,
  },
  {
    path: "/auth",
    children: [
      {
        path: "login",
        Component: Login,
        action: loginAction,
      },
    ],
  },
]);
