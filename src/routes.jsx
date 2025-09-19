import { createBrowserRouter } from "react-router";
import Register from "./pages/Register";
import HomePage from "./pages/HomePage";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  { path: "/auth", element: <Register /> },
]);
