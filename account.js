// 아래 빈 줄에 은행과 계좌번호를 붙여넣으면 청첩장에 나타납니다.
const BRIDE = `

`;
const GROOM = `

`;

// 여기부터는 고치지 않아도 됩니다.
const ACCOUNTS = [['신부측', '장혜원', BRIDE], ['신랑측', '천윤용', GROOM]].map(([side, name, t]) => ({
  side, name,
  bank: (t.match(/[가-힣A-Za-z]*(은행|뱅크|금고|농협|수협|신협|우체국|증권)/) || [''])[0],
  number: (t.match(/\d[\d-]{8,}\d/) || [''])[0],
}));
