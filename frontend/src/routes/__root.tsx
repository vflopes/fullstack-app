import * as z from "zod";

import { createRootRouteWithContext, Outlet } from "@tanstack/react-router";
import { TanStackRouterDevtools } from "@tanstack/react-router-devtools";
import NotificationsStack from "@/features/Notification/NotificationsStack.component";

const rootSearchParams = z.object({
  redirect: z.string().optional(),
});

const RootLayout: React.FC = () => (
  <>
    <NotificationsStack />
    <Outlet />
    {import.meta.env.DEV && <TanStackRouterDevtools />}
  </>
);

interface RootContext {}

export const Route = createRootRouteWithContext<RootContext>()({
  component: RootLayout,
  validateSearch: rootSearchParams,
});
