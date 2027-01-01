(() => {
  const script = document.currentScript;
  const figures = [...document.querySelectorAll('.fr-guide-code')];
  let syntax;
  const observer = 'IntersectionObserver' in window && script?.dataset.syntax
    ? new IntersectionObserver(entries => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const code = entry.target;
          observer.unobserve(code);
          syntax ??= fetch(script.dataset.syntax).then(response => response.ok ? response.json() : null).catch(() => null);
          void syntax.then(blocks => {
            const markup = blocks?.[Number(code.dataset.syntaxIndex)];
            if (markup) code.innerHTML = markup;
          });
        }
      }, { rootMargin: '200px' })
    : null;

  figures.forEach((figure, index) => {
    const code = figure.querySelector('code');
    const source = code.textContent;
    if (observer) {
      code.dataset.syntaxIndex = String(index);
      observer.observe(code);
    }
    if (!navigator.clipboard) return;
    const button = document.createElement('button');
    button.type = 'button';
    button.textContent = 'Copier';
    button.setAttribute('aria-live', 'polite');
    let timer;
    button.addEventListener('click', async () => {
      clearTimeout(timer);
      try {
        await navigator.clipboard.writeText(source);
        button.textContent = 'Copié';
      } catch {
        button.textContent = 'Copie impossible';
      }
      timer = setTimeout(() => { button.textContent = 'Copier'; }, 2000);
    });
    figure.append(button);
  });
})();
