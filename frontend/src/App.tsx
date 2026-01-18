import { router } from "@/router.ts";
import { RouterProvider } from "@tanstack/react-router";

export const App = () => {
  return <RouterProvider router={router} context={{}} />;
};
