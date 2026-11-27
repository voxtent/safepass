import { renderToString } from "react-dom/server";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Router, Switch, Route } from "wouter";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import BlogPost from "@/pages/blog/post";
import { APP_ROUTES } from "./routes";

export function render(url: string) {
  // Create a new QueryClient for each render to avoid state leakage
  const queryClient = new QueryClient({
    defaultOptions: {
      queries: {
        staleTime: Infinity,
        gcTime: 0,
      },
    },
  });

  // Use wouter's ssrPath for server rendering. Unlike the memory-location
  // hook, the default location hook supplies a server snapshot to
  // useSyncExternalStore, so renderToString does not throw.
  const html = renderToString(
    <QueryClientProvider client={queryClient}>
      <Router ssrPath={url}>
        <Switch>
          {APP_ROUTES.map((route) => (
            <Route key={route.path} path={route.path} component={route.component} />
          ))}
          <Route path="/blog/:slug" component={BlogPost} />
          <Route component={NotFound} />
        </Switch>
        <Toaster />
      </Router>
    </QueryClientProvider>
  );

  return { html };
}
