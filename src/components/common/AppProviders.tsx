"use client";

import type { ReactNode } from "react";
import { Provider } from "react-redux";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { makeStore, type AppStore } from "@/store";

function createQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: {
        // Browser-level caching for catalog searches and filters
        staleTime: 5 * 60 * 1000,
        gcTime: 30 * 60 * 1000,
        refetchOnWindowFocus: false,
        retry: 1,
      },
    },
  });
}

// Initialized at module scope so SSR prerendering never invokes configureStore() during render
const ssrStore = makeStore();
const ssrQueryClient = createQueryClient();

let browserStore: AppStore | undefined;
let browserQueryClient: QueryClient | undefined;

function getStore(): AppStore {
  if (typeof window === "undefined") return ssrStore;
  if (!browserStore) browserStore = makeStore();
  return browserStore;
}

function getQueryClient(): QueryClient {
  if (typeof window === "undefined") return ssrQueryClient;
  if (!browserQueryClient) browserQueryClient = createQueryClient();
  return browserQueryClient;
}

export function AppProviders({ children }: { children: ReactNode }) {
  const store = getStore();
  const queryClient = getQueryClient();

  return (
    <Provider store={store}>
      <QueryClientProvider client={queryClient}>{children}</QueryClientProvider>
    </Provider>
  );
}
