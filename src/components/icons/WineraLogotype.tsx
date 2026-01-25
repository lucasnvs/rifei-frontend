interface WineraLogotypeProps {
  className?: string;
}

export default function WineraLogotype({ className = 'h-8 w-auto' }: WineraLogotypeProps) {
  return (
    <img 
      src="/img/winera-logotype.svg" 
      alt="Winera Logo" 
      className={className}
    />
  );
}
