import { QRCodeSVG } from "qrcode.react";
import { X } from "lucide-react";

interface QrModalProps {
  password: string;
  open: boolean;
  onClose: () => void;
  /** Dialog title — default: Send to phone */
  title?: string;
  /** Short privacy / how-to copy under the title */
  description?: string;
  /** Label above the password preview — default: Current password */
  valueLabel?: string;
}

export function QrModal({
  password,
  open,
  onClose,
  title = "Send to phone",
  description = "Scan this code with your phone's camera. The QR is generated locally and never leaves your browser.",
  valueLabel = "Current password",
}: QrModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-6"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="qr-modal-title"
    >
      <div
        className="bg-[#0A1F13] rounded-2xl border border-white/10 max-w-sm w-full p-8 shadow-2xl relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 text-[#8B9B90] hover:text-white transition-colors p-2"
          aria-label="Close QR code dialog"
        >
          <X size={20} />
        </button>

        <div className="text-center mb-8">
          <h3 id="qr-modal-title" className="text-xl font-bold text-[#E8F5E9] mb-2">
            {title}
          </h3>
          <p className="text-[#8B9B90] text-sm leading-relaxed">{description}</p>
        </div>

        <div className="bg-white p-6 rounded-xl flex items-center justify-center mx-auto w-fit mb-8 shadow-inner">
          <QRCodeSVG value={password} size={200} level="M" includeMargin={false} />
        </div>

        <div className="text-center">
          <div className="text-xs text-[#B8653F] font-bold mb-2">
            {valueLabel}
          </div>
          <div className="font-geist-mono text-[#E8F5E9] bg-black/20 py-2 px-4 rounded break-all">
            {password}
          </div>
        </div>
      </div>
    </div>
  );
}
