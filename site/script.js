// Folder tabs: shows one 3D project at a time.
// If this file ever fails to load, all four projects simply show one after another.
{
  const tabs = [...document.querySelectorAll('[role="tab"]')];

  function open(tab) {
    for (const t of tabs) {
      const selected = t === tab;
      t.setAttribute('aria-selected', selected);
      t.tabIndex = selected ? 0 : -1;
      document.getElementById(t.getAttribute('aria-controls')).hidden = !selected;
    }
  }

  tabs.forEach((tab, i) => {
    tab.addEventListener('click', () => open(tab));
    tab.addEventListener('keydown', (e) => {
      const move = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
      if (!move) return;
      const next = tabs[(i + move + tabs.length) % tabs.length];
      open(next);
      next.focus();
    });
  });

  document.documentElement.classList.add('js');
  open(tabs[0]);
}
