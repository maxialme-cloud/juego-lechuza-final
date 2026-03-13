import { CoinIcon } from '../icons/GameIcons';

interface CoinDisplayProps {
  coins: number;
  size?: 'sm' | 'md' | 'lg';
}

export function CoinDisplay({ coins, size = 'sm' }: CoinDisplayProps) {
  const iconSize = size === 'sm' ? 18 : size === 'md' ? 24 : 32;
  const textClass = size === 'sm' ? 'text-sm' : size === 'md' ? 'text-base' : 'text-xl';

  return (
    <div className={`flex items-center gap-1.5 bg-amber-400/15 border border-amber-400/30 rounded-2xl px-2.5 py-1.5`}>
      <CoinIcon size={iconSize} />
      <span className={`${textClass} font-black text-amber-300`}>{coins.toLocaleString()}</span>
    </div>
  );
}
