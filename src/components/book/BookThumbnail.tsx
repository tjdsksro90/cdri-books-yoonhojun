import HeartFillIcon from '@/components/icons/HeartFillIcon'
import HeartLineIcon from '@/components/icons/HeartLineIcon'

interface BookThumbnailProps {
  src: string
  title: string
  isLiked: boolean
  size: 'small' | 'large'
}

const SIZE_STYLE = {
  small: { frame: 'w-12 h-17', heart: 'top-0 right-0 size-4' },
  large: { frame: 'w-40 h-[213px] md:w-[210px] md:h-70', heart: 'top-2 right-2 size-6' },
}

function BookThumbnail({ src, title, isLiked, size }: BookThumbnailProps) {
  const style = SIZE_STYLE[size]

  return (
    <div className={`relative shrink-0 bg-gray ${style.frame}`}>
      {src && (
        <img src={src} alt={title} className="size-full object-cover" />
      )}

      <button
        type="button"
        aria-label={isLiked ? '찜 해제' : '찜하기'}
        aria-pressed={isLiked}
        className={`absolute ${style.heart}`}
      >
        {isLiked ? (
          <HeartFillIcon className="size-full text-red" />
        ) : (
          <HeartLineIcon className="size-full text-white" />
        )}
      </button>
    </div>
  )
}

export default BookThumbnail
