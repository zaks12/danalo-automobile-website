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
    'inline-flex items-center justify-center gap-2 rounded-md font-semibold transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#D6A52A] focus-visible:ring-offset-2';

  const variants = {
    primary:
      'bg-[#D6A52A] px-6 py-3 text-sm text-[#101010] hover:bg-[#B87924] focus-visible:ring-offset-white',
    outline:
      'border border-white/30 bg-transparent px-6 py-3 text-sm text-white hover:border-[#D6A52A] hover:bg-[#D6A52A]/10 focus-visible:ring-offset-[#101010]',
    dark:
      'bg-[#080A0C] px-6 py-3 text-sm text-white hover:bg-[#101214] focus-visible:ring-offset-white',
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
