import { Link, useLocation } from "wouter";
import { ArrowRight } from "lucide-react";
import { PageShell } from "@/components/layout/PageShell";
import { PasswordGeneratorWidget } from "@/components/PasswordGeneratorWidget";
import { PasswordStrengthChecker } from "@/components/PasswordStrengthChecker";
import { SecretGenerator } from "@/components/SecretGenerator";
import { getLinkLabel, pathExists } from "@/lib/siteRoutes";
import type { PasswordOptions } from "@/lib/password";
import { getGeneratedPage, type GeneratedPage, type PasswordPreset } from "@shared/generatedPages";
import NotFound from "@/pages/not-found";

const BASE_OPTIONS: PasswordOptions = {
  length: 16,
  uppercase: true,
  lowercase: true,
  numbers: true,
  symbols: true,
  noSimilarCharacters: false,
  noDuplicates: false,
  noSequential: false,
  easyToRead: false,
  memorable: false,
  wordCount: 4,
};

function toWidgetOptions(p: PasswordPreset): PasswordOptions {
  return {
    ...BASE_OPTIONS,
    length: p.length,
    uppercase: p.upper,
    lowercase: p.lower,
    numbers: p.digits,
    symbols: p.symbols,
    noSimilarCharacters: p.excludeAmbiguous,
  };
}

function Tool({ page }: { page: GeneratedPage }) {
  const lang = page.lang;
  switch (page.kind) {
    case "password":
      return (
        <PasswordGeneratorWidget
          lang={lang}
          initialOptions={toWidgetOptions(page.preset)}
          lengthMin={6}
          lengthMax={64}
          showCharacterSets
          advancedOptions={["noSimilarCharacters", "noDuplicates", "noSequential"]}
          showExport={lang === "en"}
        />
      );
    case "secret":
      return <SecretGenerator bytes={page.preset.bytes} format={page.preset.format} envVar={page.envVar} cli={page.cli} />;
    case "pin":
      return (
        <PasswordGeneratorWidget
          lang={lang}
          initialOptions={{ ...BASE_OPTIONS, length: 6, uppercase: false, lowercase: false, symbols: false }}
          lengthMin={4}
          lengthMax={12}
          lengthHelp="Usa 6 dígitos o más siempre que el dispositivo lo permita."
          showCharacterSets={false}
          advancedOptions={["noSequential", "noDuplicates"]}
          outputLabel="PIN"
          ctaLabel="Generar otro PIN"
          showManagerTip={false}
          qrModalTitle="Enviar al teléfono"
          qrModalDescription="Escanea este código con la cámara del teléfono. Se genera en tu navegador y nunca sale de él."
          qrValueLabel="PIN"
        />
      );
    case "wifi":
      return (
        <PasswordGeneratorWidget
          lang={lang}
          initialOptions={{ ...BASE_OPTIONS, length: 20, noSimilarCharacters: true }}
          lengthMin={12}
          lengthMax={63}
          lengthHelp="WPA2 y WPA3 aceptan hasta 63 caracteres. Para tu casa, usa 20 o más."
          showCharacterSets
          advancedOptions={["noSimilarCharacters", "noDuplicates"]}
          outputLabel="Contraseña WiFi"
          ctaLabel="Generar otra contraseña WiFi"
          qrModalTitle="Enviar la contraseña WiFi al teléfono"
          qrModalDescription="Pide a tu invitado que escanee este código con la cámara del teléfono. Se genera en tu navegador y nunca sale de él."
          qrValueLabel="Contraseña WiFi"
          qrHint="¿Compartes con invitados? Usa el icono QR de arriba para enviarla a un teléfono sin escribirla."
        />
      );
    case "checker":
      return <PasswordStrengthChecker lang={lang} />;
    case "hub":
      return (
        <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 w-full max-w-5xl">
          {page.items.filter(pathExists).map((href) => (
            <li key={href}>
              <Link href={href} className="safepass-link-card safepass-link-card-lg">
                <span>{getLinkLabel(href)}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            </li>
          ))}
        </ul>
      );
  }
}

export function GeneratedPageView({ page }: { page: GeneratedPage }) {
  const related = page.related.filter(pathExists).map((href) => ({ label: getLinkLabel(href), href }));
  const isSelfParent = page.parent.path === page.path || page.parent.path === "/";
  const breadcrumbs = isSelfParent
    ? [{ label: page.h1 }]
    : [{ label: page.parent.label, href: page.parent.path }, { label: page.h1 }];

  return (
    <PageShell
      path={page.path}
      title={page.title}
      description={page.description}
      h1={page.h1}
      intro={page.intro}
      breadcrumbs={breadcrumbs}
      faq={page.faq}
      related={related}
      lang={page.lang}
      body={
        <>
          {page.sections.map((section) => (
            <div key={section.heading}>
              <h2>{section.heading}</h2>
              {section.paragraphs.map((p) => (
                <p key={p.slice(0, 40)}>{p}</p>
              ))}
            </div>
          ))}
        </>
      }
    >
      <Tool page={page} />
    </PageShell>
  );
}

/** Route component: looks the page up by the current path. */
export function GeneratedPageRoute() {
  const [location] = useLocation();
  const page = getGeneratedPage(location);
  if (!page) return <NotFound />;
  return <GeneratedPageView page={page} />;
}
