interface RifeiLogoProps {
  className?: string;
}

export default function RifeiLogo({ className = 'h-8 w-auto text-white' }: RifeiLogoProps) {
  return (
    <img 
      src="/img/rifei-logo.svg" 
      alt="Rifei" 
      className={className}
    />
  );
}
