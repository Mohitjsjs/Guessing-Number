let randomNum = parseInt(Math.random()*100 + 1);

const submit = document.querySelector('#subt')
const userInput= document.querySelector('#guessfield');
const guesSlot= document.querySelector('.guesses');
const remaining= document.querySelector('.lastresult');
const lowOrHi= document.querySelector('.lowOrHi');
const startOver= document.querySelector('.result');

const p= document.createElement('p');

let prevGuess = [];
let numGuess = 1;

let playGame = true;

if (playGame) {
    submit.addEventListener('click', function(e){
        e.preventDefault();
        const guess = parseInt(userInput.value);
        console.log(guess);
        validateGuess(guess);        
    })
}

function validateGuess(guess){
    if(isNaN(guess)){
        alert('Please enter valid number');
    }
    else if(guess < 1){
        alert('Please enter number more than 1');
    }
    else if(guess > 100){
        alert('Please enter number less than 100');
    }
    else{
        prevGuess.push(guess)
        if(numGuess=== 11){
            displayGuess(guess)
            displayMessage(`Game Over. Random number was ${randomNum}`);
            endGame()
        }
        else{
            checkGuess(guess)
            displayGuess(guess)
        }
    }
}

function checkGuess(guess){
    if(guess === randomNum){
        displayMessage('CONGRATULATIONS!!! You guessed it correct');
    }
    else if(guess < randomNum){
        displayMessage('Number is TOOO Low');
    }
    else if(guess > randomNum){
        displayMessage('Number is TOOO High');
    }
}

function displayGuess(guess){
    userInput.value= '';
    guesSlot.innerHTML += `${guess}  `;
    numGuess++;
    remaining.innerHTML = `${11 - numGuess}`;
}

function displayMessage(message){
    lowOrHi.innerHTML = `<h2>${message}</h2>`;
}

function endGame(){
    userInput.value = '';
    userInput.setAttribute('disabled','');
    p.classList.add('button')
    p.innerHTML ='<h2 id= "startGame">Start New Game</h2>'
    startOver.appendChild(p);
    playGame = false;
    newGame();
}

function newGame(){
    const newGameButton = document.querySelector('#startGame')
    newGameButton.addEventListener('click', function (e){
        randomNum = parseInt(Math.random()*100 + 1);
        prevGuess= []
        numGuess= 1;
        guesSlot.innerHTML = ''
        remaining.innerHTML = `${10 - numGuess}`;
        userInput.removeAttribute('disabled')
        startOver.removeChild(p);

        playGame = true;
    })
}