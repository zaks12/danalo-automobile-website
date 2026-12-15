import { MessageCircle } from 'lucide-react';

interface WhatsAppButtonProps {
  href: string;
  label?: string;
  variant?: 'primary' | 'outline' | 'dark';
  className?: string;
}

export default function WhatsAppButton({
  href,
  label = 'Chat on WhatsApp',
  variant = 'primary',
  className = '',
}: WhatsAppButtonProps) {
  const base =
    'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-bronze-500 focus-visible:ring-offset-2';

  const variants = {
    primary:
      'bg-bronze-500 px-6 py-3 text-sm text-ivory-50 hover:bg-bronze-400 focus-visible:ring-offset-ivory-100',
    outline:
      'border border-ivory-100/30 bg-transparent px-6 py-3 text-sm text-ivory-100 hover:border-bronze-400 hover:bg-bronze-500/10 focus-visible:ring-offset-forest-950',
    dark:
      'bg-forest-950 px-6 py-3 text-sm text-ivory-100 hover:bg-forest-900 focus-visible:ring-offset-ivory-100',
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className={`${base} ${variants[variant]} ${className}`}
    >
      <MessageCircle className="h-5 w-5 shrink-0" />
      {label}
    </a>
  );
}
