'use client';

import { useState } from 'react';
import type { CurrentUser } from '@/lib/types';
import { buildSsoLoginUrl } from '@/lib/login-url';

export function Composer({ me }: { me?: CurrentUser | null }) {
  const [text, setText] = useState('');
  const [sending, setSending] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!me?.logged_in) {
      window.location.href = buildSsoLoginUrl('/');
      return;
    }
    if (!text.trim()) return;
    setSending(true);
    try {
      const res = await fetch('/api/social-post', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content: text.trim() })
      });
      if (!res.ok) throw new Error('send failed');
      setText('');
      window.location.reload();
    } finally {
      setSending(false);
    }
  }

  return (
    <form className="composer card card-pad" onSubmit={submit}>
      <textarea value={text} onChange={(e) => setText(e.target.value)} placeholder={me?.logged_in ? 'چی می‌خوای منتشر کنی؟' : 'برای انتشار پست وارد شوید…'} />
      <div className="composer-actions">
        <span className="small muted">پست‌ها از طریق API وردپرس ذخیره می‌شوند.</span>
        <button type="submit" className="btn btn-primary" disabled={sending}>{sending ? 'در حال ارسال…' : 'انتشار'}</button>
      </div>
    </form>
  );
}
