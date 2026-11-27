const ORG_REF = { "@id": "https://safepass.pro/#organization" };

/** Web app SoftwareApplication node (shared by SSR JSON-LD). */
export function getHomeSoftwareApplicationSchemas(): object[] {
  return [
    {
      "@type": "SoftwareApplication",
      "@id": "https://safepass.pro/#software-web",
      name: "SafePass.pro — Web Password Generator",
      alternateName: "SafePass.pro Non-Server Password Generator",
      url: "https://safepass.pro/",
      description:
        "Free non-server password generator: strong passwords are created in your browser with breach checks and advanced options. Plain-text passwords are not sent to SafePass.pro servers.",
      applicationCategory: "SecurityApplication",
      applicationSubCategory: "PasswordManagementApplication",
      operatingSystem: "Any (Web browser)",
      author: ORG_REF,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      isAccessibleForFree: true,
      featureList: [
        "Non-server password generation in the browser",
        "Customizable password length (8-128 characters)",
        "Character set selection (uppercase, lowercase, numbers, symbols)",
        "Password breach checking via Have I Been Pwned API (k-anonymity)",
        "Advanced security options (no similar characters, no duplicates, no sequential)",
        "Real-time password strength analysis",
        "Export encrypted passwords",
      "Memorable passphrase and PIN generation",
      "QR code share to phone for Wi-Fi and other passwords",
      "Dedicated tool pages (passphrase, Wi-Fi, PIN, strength checker)",
      ],
      screenshot: "https://safepass.pro/og-image.png",
    },
  ];
}
