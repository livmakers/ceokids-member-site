// data/*.json を読み込む（コンテンツはデータ化しているので、JSONを足すだけで増やせます）
export const D = {};
const FILES = ['copy', 'places', 'steps', 'kentei', 'missions', 'badges', 'shop', 'content', 'sample', 'photos', 'study', 'research', 'furi'];

export async function loadData() {
  await Promise.all(FILES.map(async (f) => {
    const res = await fetch(new URL(`../data/${f}.json`, import.meta.url));
    if (!res.ok) throw new Error(`data/${f}.json を読み込めませんでした`);
    D[f] = await res.json();
  }));
  return D;
}
