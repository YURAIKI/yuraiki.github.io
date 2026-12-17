/** Enhance native anchor navigation without requiring JavaScript to read, play or install. */
(() => {
  const languageMenu = document.querySelector('.languages');
  const watch = document.querySelector('.watch');
  const clip = document.querySelector('video');

  /** Return to the language trigger on keyboard dismissal. */
  function dismiss(event) {
    if (event.key === 'Escape' && languageMenu.open) {
      languageMenu.open = false;
      languageMenu.querySelector('summary').focus();
    }
  }

  /** Reveal linked answers even when they start collapsed. */
  function openAnswer() {
    const target = document.getElementById(location.hash.slice(1));
    if (target?.matches('#faq details')) target.open = true;
  }

  window.addEventListener('hashchange',openAnswer);
  openAnswer();
  document.addEventListener('keydown',dismiss);
  document.addEventListener('click',event => {
    if (!languageMenu.contains(event.target)) languageMenu.open = false;
  });
  watch.addEventListener('click',event => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    clip.play().catch(() => clip.focus({preventScroll:true}));
  });
})();
