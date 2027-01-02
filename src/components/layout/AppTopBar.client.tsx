'use client';

// 画面上部の細いバー（デザイン正）。左に「組織名 › 画面名」のパンくず、
// 右に「最新データに更新」だけを置く。
// 画面ごとの見出し・主要な操作は本文側の PageHeading が持つ。

import { useState } from 'react';
import { usePathname } from 'next/navigation';
import { ChevronRight, RefreshCw } from 'lucide-react';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useAppRefresh } from '@/hooks/useAppRefresh';
import { getPageTitle } from './navItems';

export const AppTopBar = () => {
  const pathname = usePathname();
  const { profile } = useCurrentUser();
  const { requestRefresh } = useAppRefresh();
  // 押した手応えとして 1 回転させるための累積角度。
  const [spin, setSpin] = useState(0);

  const pageTitle = getPageTitle(pathname);
  const organizationName = profile?.organizationName ?? 'OpenStock Japan';

  const handleRefresh = () => {
    setSpin(previous => previous + 360);
    requestRefresh();
  };

  return (
    <header className="header">
      {/* 幅が足りないときは組織名だけを省略し、画面名は必ず全部見せる */}
      <div className="flex min-w-0 items-center" style={{ gap: '9px', fontSize: '13px', color: 'var(--color-text-muted)' }}>
        <span className="min-w-0 truncate" title={organizationName}>
          {organizationName}
        </span>
        {pageTitle && (
          <>
            <ChevronRight size={13} style={{ color: 'var(--color-text-subtle)', flex: 'none' }} />
            <span className="shrink-0 whitespace-nowrap" style={{ color: 'var(--color-text-heading)', fontWeight: 600 }}>
              {pageTitle}
            </span>
          </>
        )}
      </div>
      <div className="flex shrink-0 items-center" style={{ gap: '4px' }}>
        <button type="button" className="gt-iconbtn" title="最新データに更新" onClick={handleRefresh}>
          <RefreshCw
            size={17}
            strokeWidth={1.8}
            style={{ transform: `rotate(${spin}deg)`, transition: 'transform .5s cubic-bezier(.2,.7,.2,1)' }}
          />
        </button>
      </div>
    </header>
  );
};
