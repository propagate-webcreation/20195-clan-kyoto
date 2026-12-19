import Image from "next/image";
import { WHATSAPP_URL } from "../../config/studios";

export function WhatsAppQr({ className = "" }: { className?: string }) {
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`block w-full max-w-[260px] ${className}`}
    >
      <Image
        src="/images/whatsapp-qr.png"
        alt="WhatsApp QR code for JAPAN WALK-IN TATTOO BRAND. Same account for Osaka, Kyoto, Shibuya and Shinjuku."
        width={1020}
        height={1100}
        className="h-auto w-full"
      />
    </a>
  );
}
