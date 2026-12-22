// 아주 작은 XML 읽기 도구 (공공데이터포털 응답처럼 단순한 XML용, 따로 설치할 것 없음)
// 태그, 글자, CDATA, 기본 엔티티(&lt; &gt; &amp; &quot; &apos; &#숫자;)를 다룹니다. 속성은 쓰지 않습니다.
// 결과: 글자만 있는 태그는 문자열, 자식이 있는 태그는 객체, 같은 이름이 여러 번 나오면 배열

const ENT = { lt: '<', gt: '>', amp: '&', quot: '"', apos: "'" };
const unescape = s => s.replace(/&(#x[0-9a-f]+|#\d+|lt|gt|amp|quot|apos);/gi, (m, e) => {
  if (e[0] !== '#') return ENT[e.toLowerCase()] ?? m;
  const n = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
  return Number.isFinite(n) && n > 0 && n <= 0x10ffff ? String.fromCodePoint(n) : '';
});

export function parseXml(xml) {
  const root = { name: '#root', kids: [], text: '' };
  const stack = [root];
  const re = /<!\[CDATA\[([\s\S]*?)\]\]>|<!--[\s\S]*?-->|<\?[\s\S]*?\?>|<!DOCTYPE[\s\S]*?>|<\/\s*([^\s>]+)\s*>|<([^\s/>!?]+)(?:\s[^>]*?)?(\/?)>|([^<]+)/g;
  let m;
  while ((m = re.exec(String(xml ?? '')))) {
    const top = stack[stack.length - 1];
    if (m[1] !== undefined) top.text += m[1];
    else if (m[2]) {
      // 닫는 태그: 짝이 맞는 곳까지 올라감 (짝이 없으면 무시)
      const i = stack.map(n => n.name).lastIndexOf(m[2]);
      if (i > 0) stack.length = i;
    } else if (m[3]) {
      const node = { name: m[3], kids: [], text: '' };
      top.kids.push(node);
      if (!m[4]) stack.push(node);
    } else if (m[5] !== undefined) top.text += unescape(m[5]);
  }
  return toObj(root);
}

function toObj(n) {
  if (!n.kids.length) return n.text.trim();
  const o = {};
  for (const k of n.kids) {
    const v = toObj(k);
    if (Object.prototype.hasOwnProperty.call(o, k.name)) {
      if (!Array.isArray(o[k.name])) o[k.name] = [o[k.name]];
      o[k.name].push(v);
    } else o[k.name] = v;
  }
  return o;
}

// 하나뿐이면 객체로, 여럿이면 배열로 오는 값을 늘 배열로
export const asList = v => (v == null || v === '' ? [] : Array.isArray(v) ? v : [v]);
