(() => {
  const selector = 'main h1, main h2, main h3, main p, main li, main label, main button, main span, footer h2, footer h3, footer p, footer li';

  if (!('IntersectionObserver' in window)) return;

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-revealed');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -32px 0px' });

  let revealIndex = 0;
  const observeText = element => {
    if (!element.textContent.trim() || element.classList.contains('scroll-reveal')) return;
    if (element.parentElement && element.parentElement.closest(selector)) return;

    element.classList.add('scroll-reveal');
    if (revealIndex % 2 === 1) element.classList.add('scroll-reveal-from-right');
    revealIndex += 1;
    observer.observe(element);
  };

  const scan = root => {
    if (root.nodeType !== Node.ELEMENT_NODE && root.nodeType !== Node.DOCUMENT_NODE) return;
    if (root.nodeType === Node.ELEMENT_NODE && root.matches(selector)) observeText(root);
    root.querySelectorAll(selector).forEach(observeText);
  };

  scan(document);
  document.documentElement.classList.add('has-scroll-reveal');

  const main = document.querySelector('main');
  if (main && 'MutationObserver' in window) {
    new MutationObserver(mutations => {
      mutations.forEach(mutation => {
        scan(mutation.target.nodeType === Node.TEXT_NODE ? mutation.target.parentElement : mutation.target);
        mutation.addedNodes.forEach(scan);
      });
    }).observe(main, { childList: true, subtree: true, characterData: true });
  }
})();
