import type { Lang } from "@shared/generatedPages";

export type { Lang };

/** UI strings for the shared page shell, generator widget and strength checker. */
export const UI = {
  en: {
    home: "Home",
    faqHeading: "Frequently asked questions",
    relatedHeading: "Related tools",
    languageSwitch: "Español",
    languageSwitchLabel: "Ver esta página en español",
    // generator widget
    generatedPassword: "Generated password",
    generateNew: "Generate new password",
    configure: "Options",
    words: "Words",
    length: "Length",
    lengthHelp: "We recommend 16 or more characters.",
    uppercase: "Uppercase A–Z",
    lowercase: "Lowercase a–z",
    numbers: "Numbers 0–9",
    symbols: "Symbols !@#$",
    advanced: "Advanced",
    noSimilarCharacters: "No look-alike characters",
    noDuplicates: "No repeated characters",
    noSequential: "No sequences like abc or 123",
    copy: "Copy to clipboard",
    copied: "Copied",
    copiedDescription: (label: string) => `${label} copied to clipboard`,
    regenerate: "Regenerate",
    sendToPhone: "Send to phone via QR code",
    checking: "Checking Have I Been Pwned…",
    breachedShort: (n: string) => `Found in ${n} breaches. Generate another.`,
    breachedToastTitle: "Password found in breaches",
    breachedToast: (n: string) => `Found in ${n} breaches. Generate a new one.`,
    breachUnavailable: "Breach check unavailable",
    noBreaches: (label: string) => `Not found in any known breach · ${label}`,
    entropyLine: (label: string, bits: number) => `${label} · about ${bits} bits`,
    strength: {
      None: "None",
      Weak: "Weak",
      Moderate: "Moderate",
      Strong: "Strong",
      "Very Strong": "Very strong",
    } as Record<string, string>,
    managerTipTitle: "Save it in a password manager",
    managerTipBody: "A manager remembers every password for you, so each site can have its own.",
    managerTipLink: "Compare free password managers",
    // strength checker
    passwordToTest: "Password to test",
    typePassword: "Type a password…",
    show: "Show password",
    hide: "Hide password",
    checkerPrivacy: "Checked in your browser. Only a partial hash is sent for the breach lookup.",
    strengthHeading: "Strength",
    awaiting: "Waiting for input",
    crackTimeHeading: "Estimated time to crack",
    breachHeading: "Breach check",
    foundIn: (n: string) => `Found in ${n} breaches`,
    notFound: "Not in any known breach",
    unreachable: "Could not reach the breach database",
    checklist: "Checklist",
  },
  es: {
    home: "Inicio",
    faqHeading: "Preguntas frecuentes",
    relatedHeading: "Herramientas relacionadas",
    languageSwitch: "English",
    languageSwitchLabel: "View this page in English",
    generatedPassword: "Contraseña generada",
    generateNew: "Generar otra contraseña",
    configure: "Opciones",
    words: "Palabras",
    length: "Longitud",
    lengthHelp: "Recomendamos 16 caracteres o más.",
    uppercase: "Mayúsculas A–Z",
    lowercase: "Minúsculas a–z",
    numbers: "Números 0–9",
    symbols: "Símbolos !@#$",
    advanced: "Avanzado",
    noSimilarCharacters: "Sin caracteres parecidos",
    noDuplicates: "Sin caracteres repetidos",
    noSequential: "Sin secuencias como abc o 123",
    copy: "Copiar al portapapeles",
    copied: "Copiado",
    copiedDescription: (label: string) => `${label} copiada al portapapeles`,
    regenerate: "Generar de nuevo",
    sendToPhone: "Enviar al teléfono con un código QR",
    checking: "Revisando Have I Been Pwned…",
    breachedShort: (n: string) => `Aparece en ${n} filtraciones. Genera otra.`,
    breachedToastTitle: "Contraseña filtrada",
    breachedToast: (n: string) => `Aparece en ${n} filtraciones. Genera una nueva.`,
    breachUnavailable: "No se pudo revisar filtraciones",
    noBreaches: (label: string) => `No aparece en filtraciones conocidas · ${label}`,
    entropyLine: (label: string, bits: number) => `${label} · unos ${bits} bits`,
    strength: {
      None: "Ninguna",
      Weak: "Débil",
      Moderate: "Moderada",
      Strong: "Fuerte",
      "Very Strong": "Muy fuerte",
      "Very Weak": "Muy débil",
      Fair: "Aceptable",
    } as Record<string, string>,
    managerTipTitle: "Guárdala en un gestor de contraseñas",
    managerTipBody: "Un gestor recuerda todas tus contraseñas, así cada sitio puede tener la suya.",
    managerTipLink: "Comparar gestores gratuitos (en inglés)",
    passwordToTest: "Contraseña a revisar",
    typePassword: "Escribe una contraseña…",
    show: "Mostrar contraseña",
    hide: "Ocultar contraseña",
    checkerPrivacy: "Se revisa en tu navegador. Solo se envía un fragmento del hash para buscar filtraciones.",
    strengthHeading: "Seguridad",
    awaiting: "Esperando una contraseña",
    crackTimeHeading: "Tiempo estimado para descifrarla",
    breachHeading: "Filtraciones",
    foundIn: (n: string) => `Aparece en ${n} filtraciones`,
    notFound: "No aparece en filtraciones conocidas",
    unreachable: "No se pudo consultar la base de filtraciones",
    checklist: "Lista de verificación",
  },
} as const;

export type UiStrings = (typeof UI)["en"];

export function ui(lang: Lang = "en"): UiStrings {
  return UI[lang] as unknown as UiStrings;
}

const ES_CHECKS: Record<string, string> = {
  "12+ characters": "12 caracteres o más",
  "Mix of upper & lowercase": "Mayúsculas y minúsculas",
  "Contains numbers": "Incluye números",
  "Contains symbols": "Incluye símbolos",
  "No common patterns": "Sin patrones comunes",
};

export function translateCheck(label: string, lang: Lang) {
  return lang === "es" ? (ES_CHECKS[label] ?? label) : label;
}

export function translateCrackTime(text: string, lang: Lang) {
  if (lang !== "es") return text;
  return text
    .replace("uncrackable", "prácticamente imposible")
    .replace("instantly", "al instante")
    .replace(/\bsec\b/, "s")
    .replace(/\bhours\b/, "horas")
    .replace(/\bdays\b/, "días")
    .replace(/\bmonths\b/, "meses")
    .replace(/\byears\b/, "años");
}
