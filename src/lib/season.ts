/** Christmas mode runs 1 Dec – 6 Jan (Sri Lanka time). */
export function isChristmasSeason(d = new Date()) {
  const m = d.getMonth();
  const day = d.getDate();
  return m === 11 || (m === 0 && day <= 6);
}

export const festive = ["#B3202A", "#1F5A3D", "#D4A537", "#F4EFE6", "#7A1621", "#2F7A54"];
