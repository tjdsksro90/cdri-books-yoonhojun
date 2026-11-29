import { useEffect, useState } from 'react';

interface BookListSkeletonProps {
  count?: number;
  label?: string;
}

export default function BookListSkeleton({ count = 5, label = '검색 중입니다...' }: BookListSkeletonProps) {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // 빠른 응답에서는 깜빡이지 않도록 표시만 지연하고, 결과는 즉시 보여준다.
    const timer = window.setTimeout(() => setVisible(true), 150);
    return () => window.clearTimeout(timer);
  }, []);

  return (
    <div role="status" aria-label={label}>
      <span className="sr-only">{label}</span>
      <div aria-hidden="true" className={visible ? 'motion-safe:animate-pulse' : 'invisible'}>
        {Array.from({ length: count }, (_, index) => (
          <div key={index} className="flex flex-wrap items-center gap-x-4 gap-y-3 border-b border-divider py-4 md:h-25 md:flex-nowrap md:gap-0 md:py-0 md:pr-4 md:pl-12">
            <div className="h-17 w-12 shrink-0 bg-gray" />
            <div className="flex min-w-0 flex-1 flex-col gap-2 md:ml-12 md:flex-row md:items-center md:gap-4">
              <div className="h-[18px] w-3/4 rounded bg-light-gray md:flex-1" />
              <div className="h-[14px] w-12 rounded bg-light-gray md:max-w-[30%]" />
            </div>
            <div className="h-[18px] w-20 shrink-0 rounded bg-light-gray md:ml-6" />
            <div className="flex w-full gap-2 md:ml-14 md:w-auto">
              <div className="h-12 flex-1 rounded-lg bg-light-gray md:w-[115px] md:flex-none" />
              <div className="h-12 flex-1 rounded-lg bg-light-gray md:w-[115px] md:flex-none" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
