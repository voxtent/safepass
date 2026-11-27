import { ToolPageShell } from "@/components/layout/ToolPageShell";
import { PasswordGeneratorWidget } from "@/components/PasswordGeneratorWidget";
import { getToolPage } from "@shared/toolPages";

const TOOL = getToolPage("/pin-generator")!;

export default function PinGenerator() {
  return (
    <ToolPageShell tool={TOOL}>
      <PasswordGeneratorWidget
        initialOptions={{
          length: 6,
          uppercase: false,
          lowercase: false,
          numbers: true,
          symbols: false,
          noSimilarCharacters: false,
          noDuplicates: false,
          noSequential: false,
          easyToRead: false,
          memorable: false,
          wordCount: 4,
        }}
        showLength
        lengthMin={3}
        lengthMax={12}
        lengthHelp="Use 6 or more digits wherever the device or service allows it."
        showCharacterSets={false}
        advancedOptions={["noSequential", "noDuplicates"]}
        outputLabel="PIN"
        ctaLabel="Generate New PIN"
      />
    </ToolPageShell>
  );
}
