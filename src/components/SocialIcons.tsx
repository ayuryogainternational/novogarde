import { SITE_CONFIG } from '../config/site';

interface SocialLinksProps {
  onOpenPlaceholder: (title: string, description: string, badge?: string) => void;
  variant: 'header' | 'contact' | 'footer';
}

const SOCIAL_PLATFORMS = [
  {
    key: 'linkedin' as const,
    label: 'LinkedIn',
    ariaLabel: 'Novogarde on LinkedIn',
    path: 'M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z M2 9h4v12H2z M4 4a2 2 0 1 1 0 4 2 2 0 0 1 0-4z',
  },
  {
    key: 'facebook' as const,
    label: 'Facebook',
    ariaLabel: 'Novogarde on Facebook',
    path: 'M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z',
  },
  {
    key: 'instagram' as const,
    label: 'Instagram',
    ariaLabel: 'Novogarde on Instagram',
    path: 'M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z M17.5 6.5h.01 M7 2h10a5 5 0 0 1 5 5v10a5 5 0 0 1-5 5H7a5 5 0 0 1-5-5V7a5 5 0 0 1 5-5z',
  },
];

const VARIANT_CLASSES: Record<SocialLinksProps['variant'], string> = {
  header:
    'rounded-md p-1 text-slate-200 transition-colors hover:bg-white/10 hover:text-[#DDA52F]',
  contact:
    'flex h-9 w-9 items-center justify-center rounded-xl border border-slate-200 text-[#062653] transition-colors hover:border-[#062653] hover:bg-[#F5F7FA]',
  footer:
    'flex h-9 w-9 items-center justify-center rounded-lg bg-white/8 text-slate-200 transition-colors hover:bg-[#DDA52F] hover:text-[#062653]',
};

export function SocialLinks({ onOpenPlaceholder, variant }: SocialLinksProps) {
  const iconSize = variant === 'header' ? 'h-3.5 w-3.5' : 'h-4 w-4';

  const handleClick = (label: string, url: string) => {
    if (url) {
      window.open(url, '_blank', 'noopener,noreferrer');
      return;
    }
    onOpenPlaceholder(
      `${label} Profile`,
      `Novogarde's official ${label} link is configurable via environment variables and will be connected once social handles are finalised.`,
      'Configurable Link'
    );
  };

  return (
    <div
      className={variant === 'header' ? 'flex items-center gap-2' : 'flex items-center gap-2.5'}
      aria-label="Social media links"
    >
      {SOCIAL_PLATFORMS.map((platform) => {
        const configuredUrl = SITE_CONFIG.social[platform.key];
        return (
          <button
            key={platform.key}
            type="button"
            onClick={() => handleClick(platform.label, configuredUrl)}
            aria-label={platform.ariaLabel}
            className={VARIANT_CLASSES[variant]}
          >
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={iconSize}
              aria-hidden="true"
            >
              <path d={platform.path} />
            </svg>
          </button>
        );
      })}
    </div>
  );
}
