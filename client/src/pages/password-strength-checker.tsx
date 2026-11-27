import { ToolPageShell } from "@/components/layout/ToolPageShell";
import { PasswordStrengthChecker } from "@/components/PasswordStrengthChecker";
import { getToolPage } from "@shared/toolPages";

const TOOL = getToolPage("/password-strength-checker")!;

export default function PasswordStrengthCheckerPage() {
  return (
    <ToolPageShell tool={TOOL}>
      <PasswordStrengthChecker />
    </ToolPageShell>
  );
}
