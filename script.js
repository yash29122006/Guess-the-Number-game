
let targetNumber = Math.floor(Math.random() * 10) + 1;
let attempts = 0;

function makeGuess() {
    const guess = parseInt(document.getElementById('guessInput').value);
    const message = document.getElementById('message');
    const attemptsDisplay = document.getElementById('attempts');
    
    if (isNaN(guess) || guess < 1 || guess > 10) {
        message.textContent = 'Please enter a number between 1 and 10';
        return;
    }
    
    attempts++;
    attemptsDisplay.textContent = attempts;
    
    if (guess === targetNumber) {
        message.textContent = 'You won!';
        setTimeout(() => {
            targetNumber = Math.floor(Math.random() * 10) + 1;
            attempts = 0;
            attemptsDisplay.textContent = '0';
            message.textContent = 'Start guessing!';
            document.getElementById('guessInput').value = '';
        }, 2000);
    } else if (guess > targetNumber) {
        message.textContent = 'Too high!';
    } else {
        message.textContent = 'Too low!';
    }
    
    document.getElementById('guessInput').value = '';
}

document.getElementById('submitBtn').onclick = makeGuess;
document.getElementById('guessInput').onkeypress = (e) => {
    if (e.key === 'Enter') makeGuess();
};
