import type { ReactNode, Ref } from 'react';
import ResultCount from '@/components/common/ResultCount';

interface PageHeaderProps {
  title: string;
  countLabel: string;
  count: number;
  titleRef?: Ref<HTMLHeadingElement>;
  children?: ReactNode;
}

function PageHeader({ title, countLabel, count, titleRef, children }: PageHeaderProps) {
  return (
    <>
      <h1 ref={titleRef} tabIndex={titleRef ? -1 : undefined} className="text-title2 text-text-title">
        {title}
      </h1>
      {children && <div className="mt-7">{children}</div>}
      <div className="mt-6">
        <ResultCount label={countLabel} count={count} />
      </div>
    </>
  );
}

export default PageHeader;
