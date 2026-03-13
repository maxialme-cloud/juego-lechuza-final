import { StarIcon } from '../icons/GameIcons';

interface StarRatingProps {
  stars: number;
  maxStars?: number;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export function StarRating({ stars, maxStars = 3, size = 'md', animated = false }: StarRatingProps) {
  const starSize = size === 'sm' ? 18 : size === 'md' ? 28 : 42;

  return (
    <div className="flex items-center gap-1">
      {Array.from({ length: maxStars }).map((_, i) => (
        <div
          key={i}
          className={animated && i < stars ? `animate-star` : ''}
          style={animated ? { animationDelay: `${i * 0.15}s` } : undefined}
        >
          <StarIcon size={starSize} filled={i < stars} />
        </div>
      ))}
    </div>
  );
}
