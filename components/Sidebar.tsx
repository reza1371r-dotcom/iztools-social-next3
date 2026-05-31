import type { CurrentUser } from '@/lib/types';
import { LoginButton } from '@/components/LoginButton';

export function Sidebar({ me }: { me?: CurrentUser | null }) {
  return (
    <aside className="sidebar">
      <section className="card card-pad">
        <h3>میانبرها</h3>
        <p className="muted small">این نسخه آزمایشی Next.js به API وردپرس وصل است.</p>
        <div className="side-links">
          <a className="btn btn-soft" href="/">همه فید</a>
          <a className="btn btn-soft" href="/stories/create">افزودن استوری</a>
          {!me?.logged_in && <LoginButton>ورود</LoginButton>}
        </div>
      </section>
      <section className="card card-pad">
        <h3>وضعیت</h3>
        <p className="muted small">{me?.logged_in ? `وارد شده: ${me.display_name || me.name || me.username}` : 'فعلاً مهمان هستید.'}</p>
      </section>
    </aside>
  );
}
