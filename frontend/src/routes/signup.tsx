import { Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";
import SignUpPage from "@/pages/SignUpPage";

export const Route = createFileRoute("/signup")({
  component: RouteComponent,
});

function RouteComponent() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignUpPage />
    </Suspense>
  );
}
