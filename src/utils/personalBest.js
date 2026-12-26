// 게임별 개인 최고 기록 (이 기기에만 저장, 이름은 저장하지 않음)

const STORAGE_KEY = 'school_personal_best';

const readAll = () => {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return data && typeof data === 'object' ? data : {};
  } catch (e) {
    return {};
  }
};

export const getPersonalBest = (gameKey) => Number(readAll()[gameKey]) || 0;

export const savePersonalBest = (gameKey, score) => {
  const all = readAll();
  if (score <= (Number(all[gameKey]) || 0)) return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify({ ...all, [gameKey]: score }));
  } catch (e) {
    console.warn('[PersonalBest] 최고 기록을 저장하지 못했습니다:', e);
  }
};
