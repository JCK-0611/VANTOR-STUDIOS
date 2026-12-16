document.addEventListener('contextmenu', (e) => e.preventDefault());

document.addEventListener('keydown', (e) => {
  const key = e.key.toUpperCase();
  if (
    e.key === 'F12' ||
    (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(key)) ||
    (e.ctrlKey && key === 'U') ||
    (e.metaKey && e.altKey && ['I', 'J', 'C', 'U'].includes(key))
  ) {
    e.preventDefault();
  }
});
