// 화면에 들어오면 소리 없이 한 번 재생한다. 움직임을 줄이도록 설정한 사람에게는 자동으로 재생하지 않는다.
const film = document.querySelector('.film video');
if (film && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const seen = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    seen.disconnect();
    film.play().catch(() => {});
  }, { threshold: 0.5 });
  seen.observe(film);
}
