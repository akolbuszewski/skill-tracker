"use client";

import { Toaster } from "sonner";

export function ToastProvider() {
  return (
    <Toaster
      position="top-right"
      closeButton
      richColors
      toastOptions={{
        className: "border border-border !bg-surface !text-surface-foreground",
      }}
    />
  );
}
