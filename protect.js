// 마우스 우클릭 방지
document.addEventListener('contextmenu', (e) => e.preventDefault());

// 개발자 도구 및 소스 보기 단축키 방지 (Windows/Linux & Mac)
document.addEventListener('keydown', (e) => {
  const key = e.key.toUpperCase();

  if (
    e.key === 'F12' 
    // Windows / Linux 단축키 (Ctrl+Shift+I/J/C 또는 Ctrl+U)
    (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(key)) 
    (e.ctrlKey && key === 'U') ||
    // Mac 단축키 (Cmd+Option+I/J/C/U)
    (e.metaKey && e.altKey && ['I', 'J', 'C', 'U'].includes(key))
  ) {
    e.preventDefault();
  }
});
