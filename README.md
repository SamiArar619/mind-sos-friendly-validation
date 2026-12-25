# Mind SOS Friendly Validation

Display native HTML form errors in Arabic or English, even when the browser uses a different language. Extracted from the [Mind SOS](https://www.msosjo.com/) language bridge. No dependencies or network calls.

## Try it

Serve this directory with `python -m http.server 8000 --bind 127.0.0.1` and open [the demo](http://127.0.0.1:8000/demo.html). Submit an empty form, then switch languages and try again.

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
