"use client";

import { ErrorState } from "@/components/vivaz/error-state";

export default function ClientAreaError(props: { error: Error & { digest?: string }; reset: () => void }) {
  return <ErrorState {...props} />;
}
