type RatingStarsProps = {
  count?: number;
  size?: number;
  className?: string;
};

export function RatingStars({ count = 5, size = 16, className }: RatingStarsProps) {
  return (
    <span className={className} aria-label={`${count} out of 5 stars`}>
      {Array.from({ length: count }, (_, index) => (
        <svg key={index} width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M12 2l2.9 6 6.6.6-5 4.3 1.5 6.5L12 16.9 5.9 19.4l1.6-6.5-5-4.3L9 8z" />
        </svg>
      ))}
    </span>
  );
}
