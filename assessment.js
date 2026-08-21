assessmentBtn.onclick = () => {
  const userName = userNameInput.value;
  if (userName.length === 0) {
    return;
  }
　//本田
  if (userName === '本田') {
    resultArea.innerText = '本田の強みはエドモンドです。本田を使いましょう。';
    resultArea.style.display = 'block';
    return; // ここで処理を終了
  }
  const answers = [
    '{userName}の強みは行動力です。思い立ったらすぐ行動できる点が魅力です。',
    '{userName}の強みは分析力です。状況を冷静に見極めて判断ができます。',
    '{userName}の強みは共感力です。相手の気持ちに寄り添うことができます。'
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
