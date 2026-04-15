import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Suspense, lazy } from "react";
import { Layout } from "./components/Layout";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: { retry: 1, staleTime: 5_000 },
  },
});
const ScorerPage = lazy(() => import("./pages/Scorer"));

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Layout>
        <Suspense
          fallback={
            <div className="flex flex-1 items-center justify-center">
              <div className="w-8 h-8 rounded-full border-2 border-accent border-t-transparent animate-spin" />
            </div>
          }
        >
          <ScorerPage />
        </Suspense>
      </Layout>
    </QueryClientProvider>
  );
}
