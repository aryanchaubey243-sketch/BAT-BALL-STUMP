let scoreStr = localStorage.getItem('score');
console.log(scoreStr)
let score = JSON.parse(scoreStr) || {
  win: 0,
  lose: 0,
  tie: 0,
};
//   if(scoreStr!==null){
//  score= JSON.parse(scoreStr);
//   }else{
//    score = {
//     win: 0,
//     lose: 0,
//     tie: 0,
//   };
// }
function playGame(youChoose) {
  let computerGenerate = Math.random() * 3;
  let computerchoose;
  if (computerGenerate >= 0 && computerGenerate < 1) {
    computerchoose = 'Bat';
  }
  else if (computerGenerate >= 1 && computerGenerate < 2) {
    computerchoose = 'Ball';
  }
  else {
    computerchoose = 'Stump';
  }

  if (computerchoose === youChoose) {
    score.tie++;
    localStorage.setItem('score', JSON.stringify(score));
    document.querySelector('#user-move').innerText = `You have chosen ${youChoose}`;
    document.querySelector('#computer-move').innerText = `Computer choice is  ${computerchoose}`;
    document.querySelector('#result').innerText = `You Lose`;
    document.querySelector('#score').innerText = ` No of Matches Won ${score.win}, Lost: ${score.lose}, Ties: ${score.tie}`;
  }
  else if (computerchoose === 'Ball' && youChoose === 'Stump') {
    score.lose++;
    localStorage.setItem('score', JSON.stringify(score));
    document.querySelector('#user-move').innerText = `You have chosen ${youChoose}`;
    document.querySelector('#computer-move').innerText = `Computer choice is  ${computerchoose}`;
    document.querySelector('#result').innerText = `You Lose`;
    document.querySelector('#score').innerText = ` No of Matches Won ${score.win}, Lost: ${score.lose}, Ties: ${score.tie}`;
  }
  else if (computerchoose === 'Bat' && youChoose === 'Ball') {
    score.lose++;
    localStorage.setItem('score', JSON.stringify(score));
    document.querySelector('#user-move').innerText = `You have chosen ${youChoose}`;
    document.querySelector('#computer-move').innerText = `Computer choice is  ${computerchoose}`;
    document.querySelector('#result').innerText = `You Lose`;
    document.querySelector('#score').innerText = ` No of Matches Won ${score.win}, Lost: ${score.lose}, Ties: ${score.tie}`;
  }
  else if (computerchoose === 'Stump' && youChoose === 'Bat') {
    score.lose++;
    localStorage.setItem('score', JSON.stringify(score));
    document.querySelector('#user-move').innerText = `You have chosen ${youChoose}`;
    document.querySelector('#computer-move').innerText = `Computer choice is  ${computerchoose}`;
    document.querySelector('#result').innerText = `You Lose`;
    document.querySelector('#score').innerText = ` No of Matches Won ${score.win}, Lost: ${score.lose}, Ties: ${score.tie}`;
  }
  else {
    score.win++;
    localStorage.setItem('score', JSON.stringify(score));
    document.querySelector('#user-move').innerText = `You have chosen ${youChoose}`;
    document.querySelector('#computer-move').innerText = `Computer choice is  ${computerchoose}`;
    document.querySelector('#result').innerText = `You Win`;
    document.querySelector('#score').innerText = ` No of Matches Won ${score.win}, Lost: ${score.lose}, Ties: ${score.tie}`;

  }


}
function newGame() {
  score = {
    win: 0,
    lose: 0,
    tie: 0
  };

  localStorage.clear();

  document.querySelector('#user-move').innerText = '';
  document.querySelector('#computer-move').innerText = '';
  document.querySelector('#result').innerText = '';
  document.querySelector('#score').innerText =
    `No of Matches Won ${score.win}, Lost: ${score.lose}, Ties: ${score.tie}`;
}