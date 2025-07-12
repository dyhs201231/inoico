"use client";

import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";
import { PropsWithChildren, useState } from "react";
import KakaoScript from "../kakao-share/script";

declare global {
  interface Window {
    Kakao: any;
  }
}

export default function Provider({ children }: PropsWithChildren) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      {children}
      <KakaoScript />
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}
