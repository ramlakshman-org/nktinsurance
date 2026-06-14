import { WhatsAppIcon, WA_DEFAULT } from "./icons";

export function WhatsAppFab() {
  return (
    <a href={WA_DEFAULT} className="fab" aria-label="Chat on WhatsApp" title="WhatsApp us now">
      <WhatsAppIcon size={26} />
    </a>
  );
}
