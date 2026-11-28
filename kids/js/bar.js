// 画面切替の帯（既存の教室・本部画面と同じ方式）
export function demoBar(current) {
  const links = [
    ['kids', 'index.html', '子どもの画面'],
    ['parent', 'parent.html', '保護者の画面'],
    ['kyoshitsu', '../kyoshitsu/index.html', '教室の画面'],
    ['teacher', 'teacher.html', '先生（子ども対応）'],
    ['honbu', '../honbu/admin.html', '本部の画面'],
    ['honbu-kids', 'honbu.html', '本部（子ども会員）'],
  ];
  const bar = document.createElement('div');
  bar.className = 'demo-bar';
  bar.innerHTML = `確認用デモ（サンプルデータ・この端末の中だけで動きます）　${links.map(([id, href, label]) => `<a href="${href}"${id === current ? ' aria-current="page"' : ''}>${label}</a>`).join('｜')}`;
  document.body.prepend(bar);
}
