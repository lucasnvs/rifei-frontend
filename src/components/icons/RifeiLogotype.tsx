interface RifeiLogotypeProps {
  className?: string;
}

export default function RifeiLogotype({ className = 'h-8 w-auto' }: RifeiLogotypeProps) {
  return (
    <img 
      src="/img/rifei-logotype.svg" 
      alt="Rifei" 
      className={className}
    />
  );
}
