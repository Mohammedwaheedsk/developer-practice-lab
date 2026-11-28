import { highlightCode } from '../utils.js';

export function mountCodeEditor(container, {
  initialCode = '',
  language = 'python',
  onChange = null,
  onRunShortcut = null,
  readOnly = false
} = {}) {
  let currentLang = language;

  container.innerHTML = `
    <div class="editor-body">
      <div class="editor-gutter" aria-hidden="true">1</div>
      <div class="editor-stage">
        <pre class="editor-highlight" aria-hidden="true"><code></code></pre>
        <textarea class="editor-textarea" spellcheck="false" autocomplete="off" autocorrect="off" autocapitalize="off" aria-label="Code editor"></textarea>
      </div>
    </div>
  `;

  const body = container.querySelector('.editor-body');
  const gutter = container.querySelector('.editor-gutter');
  const pre = container.querySelector('.editor-highlight');
  const codeEl = pre.querySelector('code');
  const textarea = container.querySelector('.editor-textarea');

  textarea.value = initialCode;
  if (readOnly) textarea.readOnly = true;

  function sync() {
    const val = textarea.value;
    const lines = val.split('\n').length;
    gutter.innerHTML = Array.from({ length: lines }, (_, i) => i + 1).join('<br>');
    // Trailing newline prevents height mismatch on last empty line
    codeEl.innerHTML = highlightCode(val + (val.endsWith('\n') ? ' ' : ''), currentLang);

    // Grow stage to fit content so body scrolls cleanly
    textarea.style.height = 'auto';
    const nextH = Math.max(290, textarea.scrollHeight);
    textarea.style.height = `${nextH}px`;
    pre.style.height = `${nextH}px`;
  }

  textarea.addEventListener('input', () => {
    sync();
    if (onChange) onChange(textarea.value);
  });

  textarea.addEventListener('scroll', () => {
    pre.scrollLeft = textarea.scrollLeft;
    body.scrollTop = textarea.scrollTop;
  });

  textarea.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      if (onRunShortcut) onRunShortcut();
      return;
    }

    if (e.key === 'Tab') {
      e.preventDefault();
      const indent = currentLang === 'python' ? '    ' : '  ';
      const start = textarea.selectionStart;
      const end = textarea.selectionEnd;
      const val = textarea.value;
      textarea.value = val.slice(0, start) + indent + val.slice(end);
      textarea.selectionStart = textarea.selectionEnd = start + indent.length;
      sync();
      if (onChange) onChange(textarea.value);
    }
  });

  sync();

  return {
    getValue: () => textarea.value,
    setValue: (newCode) => {
      textarea.value = newCode ?? '';
      sync();
    },
    setLanguage: (lang) => {
      currentLang = lang;
      sync();
    },
    focus: () => textarea.focus()
  };
}
