// 가로 스크롤 목록을 카드 한 장씩 이동, 끝에 닿으면 반대쪽 끝으로
export const slideTrack = (track, dir) => {
  if (!track) return;
  const card = track.firstElementChild;
  const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
  const step = (card?.offsetWidth ?? 300) + gap;
  const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
  const atStart = track.scrollLeft <= 4;

  if (dir > 0 && atEnd) track.scrollTo({ left: 0, behavior: 'smooth' });
  else if (dir < 0 && atStart) track.scrollTo({ left: track.scrollWidth, behavior: 'smooth' });
  else track.scrollBy({ left: dir * step, behavior: 'smooth' });
};
