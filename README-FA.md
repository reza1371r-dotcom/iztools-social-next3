# راهنمای نصب روی Vercel

این نسخه طوری ساخته شده که فایل package.json دقیقاً در ریشه پروژه باشد.

## تنظیمات Vercel

Framework Preset: Next.js
Root Directory: خالی بماند
Install Command: npm install
Build Command: npm run build
Output Directory: خالی یا .next

## Environment Variables

NEXT_PUBLIC_WP_URL=https://iztools.ir
NEXT_PUBLIC_SOCIAL_URL=https://social.iztools.ir
IZTOOLS_API_SECRET=یک-کلید-امن-طولانی

اگر برای تست لوکال استفاده می‌کنی:
NEXT_PUBLIC_SOCIAL_URL=http://localhost:3000
