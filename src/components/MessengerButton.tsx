import { FaFacebookMessenger } from "react-icons/fa6";
import { site } from "@/config/site";

/** Floating "Message us" button, the main contact point on every page. */
export default function MessengerButton() {
  return (
    <a
      href={site.contact.messenger}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed right-5 bottom-5 z-50 flex items-center gap-2 rounded-full bg-[#0866ff] px-5 py-3.5 text-sm font-bold text-white shadow-lg shadow-black/40 transition hover:scale-105"
    >
      <FaFacebookMessenger className="h-5 w-5" />
      <span className="hidden sm:inline">Message us</span>
    </a>
  );
}
