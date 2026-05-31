import Link from 'next/link';
import type { CurrentUser } from '@/lib/types';
import { LoginButton } from '@/components/LoginButton';

export function TopBar({ me }: { me?: CurrentUser | null }) {
  const avatar = me?.avatar || me?.avatar_url;
  return (
    <header className="topbar">
      <div className="topbar-inner">
        <Link className="brand" href="/">
          <span className="brand-mark">ایـ</span>
          <span>شبکه اجتماعی ایزتولز</span>
        </Link>
        <div className="topbar-actions">
          {me?.logged_in ? (
            <>
              <span className="small muted">{me.display_name || me.name || me.username}</span>
              {avatar ? <img className="avatar" src={avatar} alt="" /> : <span className="avatar" />}
            </>
          ) : (
            <LoginButton />
          )}
        </div>
      </div>
    </header>
  );
}
