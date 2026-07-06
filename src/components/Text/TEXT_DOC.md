**Text — مستندات کامپوننت Typography**

خلاصه

- `Text` یک کامپوننت تایپوگرافی انعطاف‌پذیر است که برای نمایش متن با واریانت‌های از پیش تعریف‌شده (title, subtitle, body, caption, label) استفاده می‌شود. از `Icon` داخلی پشتیبانی می‌کند و قابلیت truncate و خط‌بندی (line-clamp) دارد.

Props

- `variant?: 'title' | 'subtitle' | 'body' | 'caption' | 'label'` — واریانت متنی، پیش‌فرض `body`.
- `icon?: string | React.ComponentType<React.SVGProps<SVGSVGElement>>` — آیکون اختیاری که کنار متن نمایش داده می‌شود.
- `iconSize?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl'` — اندازه آیکون (پیش‌فرض `md`).
- `iconPosition?: 'left' | 'right'` — موقعیت آیکون نسبت به متن (پیش‌فرض `left`).
- `iconClassName?: string` — کلاس‌های اضافی برای آیکون.
- `truncate?: boolean` — اگر true باشد و `lines` تنظیم نشده باشد، متن با `truncate` سه‌نقطه می‌شود.
- `lines?: 1 | 2 | 3 | 4` — تعداد خطوط مجاز قبل از فعال شدن `line-clamp`.
- سایر props از `HTMLAttributes<HTMLDivElement>` ارث‌بری می‌شوند (مثل `onClick`, `className`).

واریانت‌ها و کلاس‌های مرتبط

- `title` : `text-responsive-title text-typography-base tracking-tight font-semibold` (از توکن‌های ریسپانسیو Tailwind استفاده می‌کند).
- `subtitle` : `text-base md:text-lg text-typography-base`.
- `body` : `text-responsive-body text-typography-base`.
- `label` : `text-responsive-sm text-typography-mute uppercase tracking-wide`.
- `caption` : `text-responsive-caption text-typography-mute`.

رفتار و جزئیات

- ترکیب کلاس‌ها با `twMerge` انجام می‌شود تا اوررایدهای کاربر (`className`) اعمال شود.
- اگر `icon` داده شود، کامپوننت `Icon` را قبل یا بعد از متن رندر می‌کند و کلاس `text-current` برای هم‌رنگی آیکون با متن استفاده می‌شود.
- قابلیت‌های کنترل overflow:
  - وقتی `lines` تنظیم شود، کلاس `line-clamp-{n}` به span فرزند اضافه می‌شود.
  - اگر `truncate` فعال و `lines` تنظیم نشده باشد، کلاس `truncate` اضافه می‌شود.

مثال‌های استفاده

```tsx
// متن بدنه ریسپانسیو
<Text>متن بدنه نمونه</Text>

// تیتر
<Text variant="title">صفحه تنظیمات</Text>

// همراه با آیکون سمت راست و تریم
<Text icon={MySvgIcon} iconPosition="right" truncate lines={1}>
  نام کامل کاربر که ممکن است خیلی طولانی باشد
</Text>

// برچسب کوچک
<Text variant="label">وضعیت</Text>

// کپشن کوچک
<Text variant="caption">آخرین به‌روزرسانی: ۲ روز پیش</Text>
```

نکات مهم

- این کامپوننت برای استفاده در کل اپلیکیشن طراحی شده و از توکن‌های رنگ و اندازهٔ تعریف‌شده در `tailwind.config.js` بهره می‌برد؛ در صورت تغییر توکن‌ها، واریانت‌ها به‌طور خودکار تغییر خواهند کرد.
- برای کنترل دقیق‌تر overflow از `lines` (line-clamp) استفاده کنید؛ `truncate` برای مواقعی مناسب است که فقط یک خط را بخواهید کوتاه کنید.
