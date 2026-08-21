const userNameInput = document.getElementById('user-name');
const assessmentBtn = document.getElementById('assessment-btn');
const resultArea = document.getElementById('result-area');

assessmentBtn.onclick = () => {
  const userName = userNameInput.value;

  if (userName.length === 0) {
    return;
  }
  
  if (userName === '本田') {
    resultArea.innerText = '本田の強みはエドモンドです。本田を使いましょう。';
    resultArea.style.display = 'block';
    return;
  }
  
  const answers = [
    '{userName}の強みは決断力です。ジュリなどの奇抜なキャラを使いましょう。',
    '{userName}の強みは行動力です。マリーザなどの自分を押し付けるキャラを使いましょう。',
    '{userName}の強みは計画力です。ガイルなどの堅実なキャラを使いましょう。',
    '{userName}の強みは対応力です。ルークなどの柔軟なキャラを使いましょう。'
  ];

  let sumOfCharCode = 0;
  for (let i = 0; i < userName.length; i++) {
    sumOfCharCode += userName.charCodeAt(i);
  }

  const index = sumOfCharCode % answers.length;
  const result = answers[index].replaceAll('{userName}', userName);

  resultArea.innerText = result;
  resultArea.style.display = 'block';
};
