interface WineraLogoProps {
  className?: string;
}

export default function WineraLogo({ className = 'h-8 w-auto text-white' }: WineraLogoProps) {
  return (
    <img 
      src="/img/winera-logo.svg" 
      alt="Winera Logo" 
      className={className}
    />
  );
}
