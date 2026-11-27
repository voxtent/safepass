import type { ComponentType } from "react";
import Home from "@/pages/home";
import HowItWorks from "@/pages/how-it-works";
import PasswordTips from "@/pages/password-tips";
import BlogIndex from "@/pages/blog/index";
import Privacy from "@/pages/privacy";
import Terms from "@/pages/terms";
import About from "@/pages/about";
import PassphraseGenerator from "@/pages/passphrase-generator";
import WifiPasswordGenerator from "@/pages/wifi-password-generator";
import PinGenerator from "@/pages/pin-generator";
import PasswordStrengthCheckerPage from "@/pages/password-strength-checker";
import BestPasswordManagers from "@/pages/best-free-password-managers";
import EmbedPasswordGenerator from "@/pages/embed/password-generator";
import EmbedExplainer from "@/pages/embed-password-generator";
import { GeneratedPageRoute } from "@/pages/generated/GeneratedPageRoute";
import { GENERATED_PAGES } from "@shared/generatedPages";

export interface AppRoute {
  path: string;
  component: ComponentType<any>;
}

/**
 * The one route table used by BOTH the browser app (App.tsx) and the server
 * renderer (entry-server.tsx). Keeping a single list means a page can't exist
 * in the browser but serve the 404 template to crawlers again.
 *
 * Blog articles (/blog/:slug) are added separately by each side because the
 * client lazy-loads that view while the server renders it synchronously.
 */
export const APP_ROUTES: AppRoute[] = [
  { path: "/", component: Home },
  { path: "/how-it-works", component: HowItWorks },
  { path: "/password-tips", component: PasswordTips },
  { path: "/passphrase-generator", component: PassphraseGenerator },
  { path: "/wifi-password-generator", component: WifiPasswordGenerator },
  { path: "/pin-generator", component: PinGenerator },
  { path: "/password-strength-checker", component: PasswordStrengthCheckerPage },
  { path: "/best-free-password-managers", component: BestPasswordManagers },
  { path: "/embed-password-generator", component: EmbedExplainer },
  { path: "/embed/password-generator", component: EmbedPasswordGenerator },
  { path: "/about", component: About },
  { path: "/blog", component: BlogIndex },
  { path: "/privacy", component: Privacy },
  { path: "/terms", component: Terms },
  ...GENERATED_PAGES.map((page) => ({ path: page.path, component: GeneratedPageRoute })),
];
