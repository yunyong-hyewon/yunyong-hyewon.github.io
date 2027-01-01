// 아래 빈 줄에 부모님 성함, 은행, 계좌번호를 한꺼번에 붙여넣으면 청첩장에 나타납니다.
const PASTE = `
권명희 농협 043-02-476580
장유석 농협 157-12-086068
국민은행 401301-04-067256  천일봉
신한은행 이정이
110-062-942857 
`;

// 여기부터는 고치지 않아도 됩니다.
const PARENTS = (() => {
  const who = [['신랑측', '아버지', '천일봉'], ['신랑측', '어머니', '이정이'], ['신부측', '아버지', '장유석'], ['신부측', '어머니', '권명희']];
  const at = who.map(w => [PASTE.indexOf(w[2]), w]).filter(x => x[0] >= 0).sort((a, b) => a[0] - b[0]);
  const last = at.length && /\d{3}/.test(PASTE.slice(0, at[0][0])); // 성함이 번호 뒤에 적힌 경우
  return at.map(([i, w], k) => [...w, last
    ? PASTE.slice(k ? at[k - 1][0] + 3 : 0, i + 3)
    : PASTE.slice(i, k + 1 < at.length ? at[k + 1][0] : undefined)]);
})();
