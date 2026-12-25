# Mind SOS Arabic Accessibility Toolkit

[Try the Arabic and English demo](https://samiarar619.github.io/mind-sos-friendly-validation/) · [Report a problem](https://github.com/SamiArar619/mind-sos-friendly-validation/issues)

The Mind SOS language bridge uses the validation module to keep browser errors in the language chosen by the visitor. This standalone edition adds direction switching, numeral conversion and date formatting for other bilingual websites.

## Installation

Copy both JavaScript files into the same directory and import from `./toolkit.js`. You can also install from GitHub with `npm install github:SamiArar619/mind-sos-friendly-validation#v1.0.0` and use a bundler.

```js
import { installFriendlyValidation, setLanguage, convertDigits, formatDate }
  from 'mind-sos-friendly-validation';

setLanguage(document, 'ar');
const dispose = installFriendlyValidation(document);
convertDigits('ID 123', 'ar'); // ID ١٢٣
convertDigits('١٢۳', 'en'); // 123
formatDate(new Date(), 'ar', { timeZone: 'Asia/Amman' });
```

Use plain text leaves such as `<span data-en="Continue" data-ar="متابعة"></span>`. Switching languages replaces the contents of these elements and updates the document language and direction. Call dispose before switching and reinstall to clear old alerts. Use native buttons for keyboard support. Dates default to a long Gregorian date. Pass dateStyle and timeZone to customize display.

## تجربة الأدوات

جرّب [المثال التفاعلي](https://samiarar619.github.io/mind-sos-friendly-validation/) للتبديل بين العربية والإنجليزية. يتغيّر اتجاه الصفحة تلقائيًا. حوّل الأرقام داخل أي نص واعرض التاريخ بالتقويم الميلادي. استخدم زر الانتقال بلوحة المفاتيح للتنقّل بين الحقول.

## Form validation
Display native HTML form errors in Arabic or English, even when the browser uses a different language. Extracted from the [Mind SOS](https://www.msosjo.com/) language bridge. No dependencies or network calls.

## Try it

Serve this directory with `python -m http.server 8000 --bind 127.0.0.1` and open [the demo](http://127.0.0.1:8000/). Submit an empty form, then switch languages and try again.

## Use it

Set `<html lang="ar" dir="rtl">` or `<html lang="en" dir="ltr">`. Wrap each field in its own label and reserve fieldsets for related options.

```html
<form>
  <label>Email <input type="email" required></label>
  <button>Continue</button>
</form>
<script type="module">
  import { installFriendlyValidation } from './friendly-validation.js';
  const uninstall = installFriendlyValidation(document);
  // Call uninstall() when unmounting or before switching languages.
</script>
```

The installer handles all forms in the supplied document. It reads the page language on each invalid event. Language tags starting with en use English. All others use Arabic. It focuses the first invalid control and adds one alert per fieldset, enclosing label or parent, in that order. Use separate wrappers for independent controls because they otherwise share one message.

Missing values, invalid emails, short text and numeric constraints have specific messages. Other errors use a generic prompt. Keep native validation enabled and validate submitted data on the server too.

## بالعربي

اعرض أخطاء النموذج بلغة الصفحة حتى لو كانت لغة المتصفح مختلفة. ضع كل حقل داخل عنصر label مستقل، واستخدم fieldset لمجموعة خيارات السؤال الواحد. شغّل المثال وجرّب إرسال النموذج فارغًا، ثم بدّل اللغة.

## Contributing

For translation or layout issues, include the browser, page language and a minimal example with fictional data.

MIT licensed.


## Run the checks

With Node 24, Python 3 (available as python) and Google Chrome installed, run `npm ci` then `npm test`. The browser tests use a local server on port 8137 and fictional inputs.
