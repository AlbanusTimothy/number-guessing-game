const minNum = 1;
const maxNum = 100;
const answer = Math.floor(Math.random() * (maxNum - minNum + 1)) + minNum;

let attempts = 0;
let guesses = [];

const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const message = document.getElementById('message');
const history = document.getElementById('history');

const musicBtn = document.getElementById('music-btn');
const bgMusic = document.getElementById('bg-music');
const correctSound = document.getElementById('correct-sound');
const wrongSound = document.getElementById('wrong-sound');

document.getElementById('min-num').textContent = minNum;
document.getElementById('max-num').textContent = maxNum;

// Guess button
guessBtn.addEventListener('click', function() {
    const guess = Number(guessInput.value);

    if (isNaN(guess)) {
        message.textContent = "Please enter a valid number";
        message.style.color = 'red';
    } else if (guess < minNum || guess > maxNum) {
        message.textContent = `Enter a number between ${minNum} and ${maxNum}`;
        message.style.color = 'red';
    } else {
        attempts++;
        guesses.push(guess);

        if (guess < answer) {
            message.textContent = "TOO LOW! TRY AGAIN!";
            message.style.color = 'orange';
            wrongSound.play();
        } else if (guess > answer) {
            message.textContent = "TOO HIGH! TRY AGAIN!";
            message.style.color = 'orange';
            wrongSound.play();
        } else {
            message.textContent = `CORRECT! The answer was ${answer}. It took you ${attempts} attempts.`;
            message.style.color = 'green';
            correctSound.play();
            guessBtn.disabled = true;
            guessInput.disabled = true;
        }

        history.textContent = `Your guesses so far: ${guesses.join(', ')}`;
    }

    guessInput.value = '';
    guessInput.focus();
});

// Music button
musicBtn.addEventListener('click', () => {
    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.textContent = "🔊";
    } else {
        bgMusic.pause();
        musicBtn.textContent = "🔇";
    }
});
