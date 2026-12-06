let randomNumber = Math.floor(Math.random() * 100) + 1;


const guessInput = document.querySelector("#guess");
const submitButton = document.querySelector("#sub");
const previousGuesses = document.querySelector("#previousGuesses");
const guessesRemaining = document.querySelector("#guessesRemaining");
const lowOrHigh = document.querySelector("#lowOrHigh");
const results = document.querySelector(".results");

const p = document.createElement("p");

let guessCount = 1;
let previousGuessesArray = [];

let playGame = true;


if(playGame){
    submitButton.addEventListener("click" , function(e){
        e.preventDefault();
        const guess = parseInt(guessInput.value);
        ValidateGuess(guess);
    }
);}

function ValidateGuess(guess) {
    if(guess < 1 || guess > 100 || isNaN(guess)) {
        alert("Please enter a valid number between 1 and 100");
    }
    else {
        previousGuessesArray.push(guess);
    if(guessCount === 11){
        displayGuesses(guess);
        displayMessage(`Game Over! The number was ${randomNumber}`);
        endGame();
    }

    else {
        displayGuesses(guess);
         checkGuess(guess);
}
}}


function checkGuess(guess) {
    if(guess === randomNumber) {
        displayMessage(`Congratulations! You guessed the number ${randomNumber} correctly!`);
endGame();

    }

    if(guess < randomNumber) {
        displayMessage(`Your guess is too low!`);
    }
    if(guess > randomNumber) {
        displayMessage(`Your guess is too high!`);
    }
    else if(guessCount === 11) {
        displayMessage(`Game Over! The number was ${randomNumber}`);
        endGame();
    }   }

    function displayGuesses(guess) {
    guessInput.value = ''
    previousGuesses.innerHTML += `${guess} , `;
    guessCount++;
    guessesRemaining.innerHTML = ` guesses remaining: ${11 - guessCount}`;
    }
    function displayMessage(message) {
    lowOrHigh.innerHTML = `<h2>${message}</h2>`;
    }
    
    function endGame() {
    guessInput.value = '';
    guessInput.setAttribute('disabled' , '');
p.classList.add('button');
p.innerHTML = `<h2 id = "newGameButton"> Start New Game </h2>`;
    results.appendChild(p);
    playGame = false;
    newGame();
    }

    function newGame() {
        const game = document.querySelector("#newGameButton");
    game.addEventListener('click' , function(e){
        randomNumber = Math.floor(Math.random() * 100) + 1;
        guessCount = 1;
        previousGuessesArray = [];
        previousGuesses.innerHTML = '';
        guessesRemaining.innerHTML = ` guesses remaining: 10`;
        lowOrHigh.innerHTML = '';
        guessInput.removeAttribute('disabled');
        results.removeChild(p);
        playGame = true;
    }
)
    }