'use strict';
// console.log(document.querySelector('.message').textContent);

// document.querySelector('.message').textContent = 'Hamza Won';

// console.log(document.querySelector('.message').textContent);

// document.querySelector('.number').textContent = 13;
// document.querySelector('.score').textContent = 10;

// document.querySelector('.guess').value = 23;
// console.log(document.querySelector('.guess').value);

let SecrateNumber = Math.trunc(Math.random() * 20) + 1;
let score = 20;
let highScore = 0;
const displayMessage = function (message) {
  document.querySelector('.message').textContent = message;
};
// document.querySelector('.number').textContent = SecrateNumber;

// document.querySelector('.check');
document.querySelector('.check').addEventListener('click', function () {
  const guess = Number(document.querySelector('.guess').value);
  //   console.log(guess, typeof guess);

  //   When there is no number being played
  if (!guess) {
    // document.querySelector('.message').textContent =
    //       'You have to input a number numbe to play🤣';
    displayMessage('You have to input a number numbe to play🤣'); //we've achieved this using refractoring

    //When a player wins
  } else if (guess === SecrateNumber) {
    // document.querySelector('.message').textContent = 'Correct Number!';
    displayMessage('correct Number');

    document.querySelector('.number').textContent = SecrateNumber;

    document.querySelector('body').style.backgroundColor = '#60b347';

    document.querySelector('.number').style.width = '30rem';

    if (score > highScore) {
      highScore = score;
      document.querySelector('.highscore').textContent = highScore;
    }

    // when guess is wrong
  } else if (guess !== SecrateNumber) {
    if (score > 1) {
      //   document.querySelector('.message').textContent =
      //     guess > SecrateNumber ? 'Too high' : 'Too low';
      displayMessage(guess > SecrateNumber ? 'Too high' : 'Too low');

      score--;
      document.querySelector('.score').textContent = score;
    } else {
      //   document.querySelector('.message').textContent = 'You Lost the game';
      displayMessage('You lost the game');
      document.querySelector('.score').textContent = 0;
    }
  }
  //     // When guess is too high.   / commented this out becouse if refractoring
  //   } else if (guess > SecrateNumber) {
  //     if (score > 1) {
  //       document.querySelector('.message').textContent = 'Too high';
  //       score--;
  //       document.querySelector('.score').textContent = score;
  //     } else {
  //       document.querySelector('.message').textContent = 'You Lost the game';
  //       document.querySelector('.score').textContent = 0;
  //     }
  //   }

  //     // When guess is too low
  //   } else if (guess < SecrateNumber) {
  //     if (score > 1) {
  //       document.querySelector('.message').textContent = 'Too low!';
  //       score--;
  //       document.querySelector('.score').textContent = score;
  //     } else {
  //       document.querySelector('.message').textContent = 'You Lost the game';
  //       document.querySelector('.score').textContent = 0;
  //     }
  //   }
});

// When the again button is pressed everything starts a fresh
document.querySelector('.again').addEventListener('click', function () {
  score = 20;
  SecrateNumber = Math.trunc(Math.random() * 20) + 1;

  //   document.querySelector('.message').textContent = 'Start guessing...';
  displayMessage('Start guessing...');
  document.querySelector('.score').textContent = score;
  document.querySelector('.number').textContent = '?';
  document.querySelector('.guess').value = '';

  document.querySelector('body').style.backgroundColor = '#222';

  document.querySelector('.number').style.width = '30rem';
});
