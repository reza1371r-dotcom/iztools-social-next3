'use client';

import { useState } from 'react';

export default function CreateStoryPage() {
  const [type, setType] = useState<'image' | 'aparat'>('aparat');
  const [caption, setCaption] = useState('');
  const [aparatUrl, setAparatUrl] = useState('');
  const [coverUrl, setCoverUrl] = useState('');
  const [sending, setSending] = useState(false);
  const [message, setMessage] = useState('');

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setSending(true);
    setMessage('');
    try {
      const res = await fetch('/api/story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, caption, aparat_url: aparatUrl, cover_url: coverUrl })
      });
      if (!res.ok) throw new Error('story failed');
      setMessage('استوری ثبت شد.');
      setCaption('');
      setAparatUrl('');
      setCoverUrl('');
    } catch {
      setMessage('ارسال استوری ناموفق بود. اگر وارد نشده‌اید، ابتدا وارد شوید.');
    } finally {
      setSending(false);
    }
  }

  return (
    <main className="app-shell">
      <section className="card card-pad" style={{ maxWidth: 720, margin: '32px auto' }}>
        <h1>افزودن استوری</h1>
        <p className="muted">نسخه اولیه Next.js فعلاً استوری ویدیویی آپارات را با لینک می‌فرستد. آپلود عکس را در گام بعدی به فرم اضافه می‌کنیم.</p>
        <form className="composer" onSubmit={submit}>
          <p>
            <label><input type="radio" checked={type === 'aparat'} onChange={() => setType('aparat')} /> ویدیو آپارات</label>{' '}
            <label><input type="radio" checked={type === 'image'} onChange={() => setType('image')} /> عکس</label>
          </p>
          {type === 'aparat' && (
            <input className="btn" style={{ width: '100%', borderRadius: 16 }} value={aparatUrl} onChange={(e) => setAparatUrl(e.target.value)} placeholder="لینک ویدیو آپارات" />
          )}
          <br /><br />
          <input className="btn" style={{ width: '100%', borderRadius: 16 }} value={coverUrl} onChange={(e) => setCoverUrl(e.target.value)} placeholder="لینک کاور اختیاری" />
          <br /><br />
          <textarea value={caption} onChange={(e) => setCaption(e.target.value)} placeholder="متن زیر استوری…" />
          <div className="composer-actions">
            <a className="btn" href="/">بازگشت</a>
            <button className="btn btn-primary" disabled={sending}>{sending ? 'در حال ارسال…' : 'انتشار استوری'}</button>
          </div>
          {message && <p className="muted">{message}</p>}
        </form>
      </section>
    </main>
  );
}
