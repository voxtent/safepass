/** Single source of truth for homepage FAQ — used in UI and JSON-LD (SSR). */
export const FAQ_ITEMS: ReadonlyArray<{ question: string; answer: string }> = [
  {
    question: "How does SafePass.pro generate secure passwords?",
    answer:
      "SafePass.pro uses cryptographically secure random number generation to create strong, unique passwords. You can customize the length (8-128 characters) and choose which character sets to include (uppercase, lowercase, numbers, symbols).",
  },
  {
    question: "Is SafePass.pro a non-server password generator?",
    answer:
      "Yes. SafePass.pro is a non-server password generator: passwords are created locally in your browser—not on our servers. Plain-text passwords are never uploaded to SafePass.pro. When you use breach checking, only a privacy-preserving k-anonymity hash is sent to Have I Been Pwned.",
  },
  {
    question: "Is SafePass.pro free to use?",
    answer:
      "Yes, SafePass.pro is completely free to use. There are no hidden fees, subscriptions, or premium features. All password generation and breach checking features are available at no cost.",
  },
  {
    question: "How does password breach checking work?",
    answer:
      "SafePass.pro uses the Have I Been Pwned API to check if your generated password has been found in any known data breaches. This helps ensure your passwords are truly unique and secure.",
  },
  {
    question: "Are my passwords stored or transmitted?",
    answer:
      "No, SafePass.pro generates passwords entirely in your browser. Passwords are never sent to our servers, ensuring complete privacy and security. Only when checking for breaches is a hash of your password sent to the Have I Been Pwned service.",
  },
  {
    question: "What makes a strong password?",
    answer:
      "A strong password should be at least 16 characters long, include a mix of uppercase and lowercase letters, numbers, and symbols. It should avoid common words, personal information, and sequential patterns. SafePass.pro helps you create passwords that meet all these criteria.",
  },
];

export function getFaqPageSchemaMainEntity() {
  return FAQ_ITEMS.map((item) => ({
    "@type": "Question" as const,
    name: item.question,
    acceptedAnswer: {
      "@type": "Answer" as const,
      text: item.answer,
    },
  }));
}
