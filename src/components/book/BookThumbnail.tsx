import HeartFillIcon from '@/components/icons/HeartFillIcon';
import HeartLineIcon from '@/components/icons/HeartLineIcon';

interface BookThumbnailProps {
  src: string;
  title: string;
  isLiked: boolean;
  onToggleLike: () => void;
  size: 'small' | 'large';
}

const SIZE_STYLE = {
  small: { frame: 'w-12 h-17', heart: 'top-0 right-0 size-4' },
  large: { frame: 'w-40 h-[213px] md:w-[210px] md:h-70', heart: 'top-2 right-2 size-6' },
};

function BookThumbnail({ src, title, isLiked, onToggleLike, size }: BookThumbnailProps) {
  const style = SIZE_STYLE[size];

  return (
    <div className={`relative shrink-0 bg-gray ${style.frame}`}>
      {src && <img src={src} alt={title} loading="lazy" className="size-full object-cover" />}

      <button
        type="button"
        onClick={onToggleLike}
        aria-label={isLiked ? `${title} 찜 해제` : `${title} 찜하기`}
        aria-pressed={isLiked}
        className={`absolute transition-transform active:scale-90 ${style.heart}`}
      >
        {isLiked ? (
          <HeartFillIcon className="size-full text-red" />
        ) : (
          <HeartLineIcon className="size-full text-white drop-shadow-[0_0_2px_rgba(0,0,0,0.4)]" />
        )}
      </button>
    </div>
  );
}

export default BookThumbnail;
