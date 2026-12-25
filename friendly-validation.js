// Keep browser constraints, but render their messages in the page language.
export function installFriendlyValidation(doc = document) {
  const messages = new Map();
  const invalid = event => {
    const control = event.target;
    if (!control?.validity || !control.form) return;
    event.preventDefault();
    const group = control.closest('fieldset') || control.closest('label') || control.parentElement;
    if (!group) return;
    const en = doc.documentElement.lang.startsWith('en');
    const v = control.validity;
    let text = en ? 'Check this answer before continuing.' : 'راجع هذه الإجابة قبل المتابعة.';
    if (v.valueMissing) text = control.type === 'radio' || control.tagName === 'SELECT'
      ? (en ? 'Choose an option for this question.' : 'اختَر إجابة لهذا السؤال.')
      : (en ? 'Complete this field before continuing.' : 'أكمل هذه الخانة قبل المتابعة.');
    else if (v.typeMismatch && control.type === 'email') text = en ? 'Enter a valid email address.' : 'اكتب عنوان بريد إلكتروني صحيحًا.';
    else if (v.tooShort) text = en ? 'Add more detail to this answer.' : 'أضف تفاصيل أكثر لهذه الإجابة.';
    else if (v.rangeUnderflow || v.rangeOverflow || v.stepMismatch) text = en ? 'Choose a value within the allowed range.' : 'اختَر قيمة ضمن النطاق المسموح.';
    let message = messages.get(group);
    if (!message) {
      message = doc.createElement('p');
      message.className = 'friendly-validation';
      message.setAttribute('role', 'alert');
      message.setAttribute('translate', 'no');
      // Explicit sizing prevents inherited radio-label layouts from squeezing text.
      message.style.cssText = 'display:block;grid-column:1/-1;flex:0 0 100%;width:100%;max-width:100%;min-width:0;white-space:normal;word-break:normal;overflow-wrap:break-word;font-size:14px;line-height:1.7;margin:8px 0;padding:10px 12px;border:1px solid currentColor;border-radius:10px;box-sizing:border-box;';
      group.appendChild(message);
      messages.set(group, message);
    }
    message.lang = en ? 'en' : 'ar';
    message.dir = en ? 'ltr' : 'rtl';
    message.textContent = text;
    const first = Array.from(control.form.elements).find(element => element.willValidate && !element.validity.valid);
    if (first === control) {
      control.focus({ preventScroll: true });
      group.scrollIntoView({ block: 'center', behavior: 'auto' });
    }
  };
  const clearResolved = () => {
    for (const [group, message] of messages) {
      const invalidControls = Array.from(group.querySelectorAll('input,select,textarea')).some(control => control.willValidate && !control.validity.valid);
      if (!group.isConnected || !invalidControls) { message.remove(); messages.delete(group); }
    }
  };
  doc.addEventListener('invalid', invalid, true);
  doc.addEventListener('input', clearResolved, true);
  doc.addEventListener('change', clearResolved, true);
  return () => {
    doc.removeEventListener('invalid', invalid, true);
    doc.removeEventListener('input', clearResolved, true);
    doc.removeEventListener('change', clearResolved, true);
    for (const message of messages.values()) message.remove();
    messages.clear();
  };
}
