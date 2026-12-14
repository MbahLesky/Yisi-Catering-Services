// Small line icons used in the About and Contact sections.
const base = { viewBox: '0 0 24 24', fill: 'none', stroke: 'currentColor', strokeWidth: 2, strokeLinecap: 'round', strokeLinejoin: 'round', 'aria-hidden': true } as const;

export const PotIcon = () => <svg {...base}><path d="M3 11h18a9 9 0 0 1-18 0z" /><path d="M8 7c0-1 1-1.5 1-2.5M12 7c0-1 1-1.5 1-2.5M16 7c0-1 1-1.5 1-2.5" /></svg>;
export const ClocheIcon = () => <svg {...base}><path d="M3 17h18" /><path d="M5 17a7 7 0 0 1 14 0" /><path d="M12 8V6" /><path d="M10 6h4" /></svg>;
export const StarIcon = () => <svg {...base}><path d="M12 3l2.6 5.6 6 .7-4.5 4.1 1.2 6L12 16.4 6.7 19.4l1.2-6L3.4 9.3l6-.7z" /></svg>;
export const PhoneIcon = () => <svg {...base}><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" /></svg>;
export const MailIcon = () => <svg {...base}><rect x="3" y="5" width="18" height="14" rx="2" /><path d="m3 7 9 6 9-6" /></svg>;
export const PinIcon = () => <svg {...base}><path d="M12 21s-7-6.5-7-12a7 7 0 0 1 14 0c0 5.5-7 12-7 12z" /><circle cx="12" cy="9" r="2.5" /></svg>;
export const BasketIcon = () => <svg {...base}><path d="M5 10h14l-1.5 9a2 2 0 0 1-2 1.7h-7A2 2 0 0 1 6.5 19z" /><path d="M9 10l3-6 3 6" /><path d="M10 14v3M14 14v3" /></svg>;
export const ChatIcon = () => <svg {...base}><path d="M4 20l1.4-4.2A8 8 0 1 1 8.6 19z" /><path d="M9.5 9.5c.3 2 2 3.8 4 4.2l1-1.2 1.6.8-.5 1.5c-3.4 0-6.4-3-6.6-6.4l1.5-.5.8 1.6z" /></svg>;
export const CloseIcon = () => <svg {...base}><path d="M6 6l12 12M18 6L6 18" /></svg>;
export const CheckIcon = () => <svg {...base}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>;
export const PlusIcon = () => <svg {...base}><path d="M12 5v14M5 12h14" /></svg>;
