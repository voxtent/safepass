import { lazy, Suspense } from "react";
import { Switch, Route } from "wouter";
import { queryClient } from "./lib/queryClient";
import { QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import NotFound from "@/pages/not-found";
import { APP_ROUTES } from "./routes";

// Code-split the blog article view so its markdown renderer (react-markdown +
// remark-gfm) is fetched only when a /blog/:slug page is opened, keeping the
// homepage bundle lean. SSR renders this synchronously (see entry-server.tsx).
const BlogPost = lazy(() => import("@/pages/blog/post"));

function Router() {
  return (
    <Switch>
      {APP_ROUTES.map((route) => (
        <Route key={route.path} path={route.path} component={route.component} />
      ))}
      <Route path="/blog/:slug" component={BlogPost} />
      <Route component={NotFound} />
    </Switch>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Suspense fallback={null}>
        <Router />
      </Suspense>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
