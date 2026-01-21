interface BlobOneProps {
  className?: string;
}

export default function BlobOne({ className = 'w-[700px] opacity-40 text-blue-400' }: BlobOneProps) {
  return (
    <svg
      viewBox="0 0 951 768"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      <path d="M821.809 28.5103C912.009 83.9103 944.309 231.91 949.809 385.41C955.409 539.01 934.109 698.11 844.009 748.11C753.809 798.11 594.709 739.01 485.309 689.31C375.909 639.61 316.309 599.21 226.809 549.21C137.309 499.21 17.9085 439.61 1.90851 363.91C-14.0915 288.21 73.2085 196.51 162.709 141.21C252.209 85.9103 343.909 66.9103 463.809 38.7103C583.609 10.5103 731.609 -26.7897 821.809 28.5103Z" />
    </svg>
  );
}
