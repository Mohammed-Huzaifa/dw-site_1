import { InstaIcon } from '@/components/icons/socials/insta-icon';
import { XIcon } from '@/components/icons/socials/x-icon';

export function FooterSocials() {
  const handleInstaClick = () => {
    window.open('https://www.instagram.com', '_blank', 'noopener,noreferrer');
  };

  const handleXClick = () => {
    window.open('https://www.x.com', '_blank', 'noopener,noreferrer');
  };

  return (
    <div className="flex items-center gap-6">
      <button 
        onClick={handleInstaClick}
        className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer flex items-center gap-2"
        aria-label="Visit Instagram profile"
      >
        <InstaIcon className="w-4 h-4" />
        
      </button>
      <button 
        onClick={handleXClick}
        className="font-body text-sm text-muted-foreground hover:text-foreground transition-colors cursor-pointer flex items-center gap-2"
        aria-label="Visit X profile"
      >
        <XIcon className="w-4 h-4" />
        
      </button>
    </div>
  );
}