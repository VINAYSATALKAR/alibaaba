import { Suspense } from "react";
import AuthClient from "@/components/AuthClient";

export default function AuthPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-gray-500">
          Loading Alibaaba.com...
        </div>
      }
    >
      <AuthClient />
    </Suspense>
  );
}