import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { encryptData } from "@/lib/encryption";
import { Download, Lock } from "lucide-react";

interface ExportDialogProps {
  password: string;
  triggerClassName?: string;
}

export function ExportDialog({ password, triggerClassName }: ExportDialogProps) {
  const { toast } = useToast();
  const [encryptionPassword, setEncryptionPassword] = useState("");
  const [open, setOpen] = useState(false);

  const handleExport = async () => {
    try {
      if (!encryptionPassword) {
        toast({
          title: "Error",
          description: "Please enter an encryption password",
          variant: "destructive",
        });
        return;
      }

      // Encrypt the password
      const encrypted = await encryptData(password, encryptionPassword);

      // Create a download link
      const blob = new Blob([encrypted], { type: "text/plain" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = "secure-password.txt";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      setOpen(false);
      toast({
        title: "Success",
        description: "Password exported successfully",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to export password",
        variant: "destructive",
      });
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          variant="outline"
          size="icon"
          className={triggerClassName ?? "h-8 w-8"}
          aria-label="Export encrypted password"
        >
          <Download className="h-4 w-4" aria-hidden="true" />
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Lock className="w-5 h-5" />
            Export Encrypted Password
          </DialogTitle>
          <DialogDescription>
            Enter a password to encrypt your generated password before exporting.
            You'll need this password to decrypt the file later.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4 py-4">
          <div className="space-y-2">
            <Label htmlFor="encryption-password">Encryption Password</Label>
            <Input
              id="encryption-password"
              type="password"
              placeholder="Enter a strong password"
              value={encryptionPassword}
              onChange={(e) => setEncryptionPassword(e.target.value)}
            />
          </div>

          <Button onClick={handleExport} className="w-full">
            Export Encrypted Password
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
