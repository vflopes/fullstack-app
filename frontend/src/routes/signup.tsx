import { Suspense } from "react";
import { createFileRoute } from "@tanstack/react-router";
import SignUpPage from "@/pages/SignUpPage";
import z from "zod";

const searchParams = z.object({
  flow: z.string().optional(),
});

export const Route = createFileRoute("/signup")({
  component: RouteComponent,
  validateSearch: searchParams,
});

function RouteComponent() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignUpPage />
    </Suspense>
  );
}
