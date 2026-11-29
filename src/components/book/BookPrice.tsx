import { formatPrice } from '@/utils/bookText';

interface BookPriceProps {
  price: number | null;
  salePrice: number | null;
}

function BookPrice({ price, salePrice }: BookPriceProps) {
  return (
    <dl className="flex flex-col items-end gap-2">
      <div className="flex items-center gap-2">
        <dt className="text-small leading-[22px] text-text-subtitle">원가</dt>
        <dd className={`text-[18px] leading-[26px] text-text-primary ${salePrice ? 'font-[350] line-through' : 'font-bold'}`}>
          {formatPrice(price)}
        </dd>
      </div>

      {salePrice && (
        <div className="flex items-center gap-2">
          <dt className="text-small leading-[22px] text-text-subtitle">할인가</dt>
          <dd className="text-[18px] leading-[26px] font-bold text-text-primary">{formatPrice(salePrice)}</dd>
        </div>
      )}
    </dl>
  );
}

export default BookPrice;
