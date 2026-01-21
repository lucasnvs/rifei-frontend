interface BlobTwoProps {
  className?: string;
}

export default function BlobTwo({ className = 'w-[800px] opacity-30 text-purple-400' }: BlobTwoProps) {
  return (
    <svg
      viewBox="0 0 1074 860"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M866.424 53.6987C977.224 76.6987 1089.52 167.799 1071.42 253.999C1053.32 340.199 904.824 421.499 811.924 490.099C718.924 558.599 681.524 614.499 609.524 690.799C537.624 767.099 431.024 863.899 335.524 859.699C240.024 855.499 155.624 750.399 93.0244 635.699C30.5244 520.999 -10.1757 396.799 2.22434 274.199C14.7243 151.599 80.2244 30.5987 178.124 5.39868C276.124 -19.8013 406.624 50.6987 526.524 63.2987C646.424 75.9987 755.624 30.6987 866.424 53.6987Z" />
    </svg>
  );
}
