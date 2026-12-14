// Floating "Chat on WhatsApp" button, always in the bottom-right corner.
import { waHref } from '@/lib/menu';
import { ChatIcon } from './Icons';

const HELLO = "Hello Yisi Catering Services! 👋 I'd like to ask about catering for my event.";

export default function WhatsAppButton() {
  return (
    <a className="wa-float" href={waHref(HELLO)} target="_blank" rel="noopener noreferrer" aria-label="Chat with us on WhatsApp">
      <ChatIcon /><span>WhatsApp</span>
    </a>
  );
}
