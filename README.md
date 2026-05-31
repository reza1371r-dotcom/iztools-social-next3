# Iztools Social Next Starter v0.4

این نسخه برای تست شبکه اجتماعی ایزتولز/نیمه‌نو روی Next.js است.

## اجرا روی لوکال

```bash
npm install
cp .env.example .env.local
npm run dev
```

محتوای پیشنهادی `.env.local` برای تست:

```env
NEXT_PUBLIC_WP_URL=https://iztools.ir
NEXT_PUBLIC_SOCIAL_URL=http://localhost:3000
IZTOOLS_API_SECRET=change-this-to-a-long-random-string
```

## اصلاحات v0.4

- فونت فارسی Vazirmatn اضافه شد.
- حلقه‌های استوری با اندازه ثابت دایره‌ای شدند.
- دکمه بستن استوری اصلاح شد.
- دکمه ورود/ثبت‌نام از مسیر داخلی `/auth/login` عبور می‌کند تا روی لوکال و ساب‌دامین درست‌تر کار کند.

## v0.6 login fix

در این نسخه دکمه‌های ورود دیگر به مسیر داخلی `/auth/login` وابسته نیستند و مستقیماً به وردپرس می‌روند:

`https://iztools.ir/?reza_social_sso=1&redirect_to=http://localhost:3000/auth/callback?...`

اگر با کلیک روی ورود همچنان داخل خود شبکه اجتماعی ماندید، فایل `.env.local` را چک کنید:

```env
NEXT_PUBLIC_WP_URL=https://iztools.ir
NEXT_PUBLIC_SOCIAL_URL=http://localhost:3000
```


## v0.6 Login hard-fix
در این نسخه دکمه ورود یک Client Component است و با `window.location.assign` مستقیم کاربر را به وردپرس می‌فرستد. اگر مقدار `NEXT_PUBLIC_WP_URL` اشتباه و برابر localhost باشد، در حالت تست به‌صورت امن به `https://iztools.ir` برمی‌گردد.

برای تست، روی دکمه ورود راست‌کلیک کنید و Copy Link Address بزنید. آدرس باید با `https://iztools.ir/?reza_social_sso=1...` شروع شود.


## v0.7 SSO callback fix
این نسخه مشکل برگشت به لوکال بدون ورود را اصلاح می‌کند. افزونه وردپرس توکن را با پارامتر `reza_sso_token` برمی‌گرداند و حالا Next.js همین پارامتر را می‌خواند و exchange می‌کند.
