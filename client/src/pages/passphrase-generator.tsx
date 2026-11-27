import { ToolPageShell } from "@/components/layout/ToolPageShell";
import { PasswordGeneratorWidget } from "@/components/PasswordGeneratorWidget";
import { getToolPage } from "@shared/toolPages";

const TOOL = getToolPage("/passphrase-generator")!;

export default function PassphraseGenerator() {
  return (
    <ToolPageShell tool={TOOL}>
      <PasswordGeneratorWidget
        initialOptions={{
          length: 16,
          uppercase: false,
          lowercase: false,
          numbers: false,
          symbols: false,
          noSimilarCharacters: false,
          noDuplicates: false,
          noSequential: false,
          easyToRead: false,
          memorable: true,
          wordCount: 4,
        }}
        showLength={false}
        showWordCount
        showCharacterSets={false}
        showExport
        outputLabel="Passphrase"
        ctaLabel="Generate New Passphrase"
      />
    </ToolPageShell>
  );
}
