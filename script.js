const wordList = ["pillow", "cushion", "bed", "blanket", "mattress", "pneumonoultramicroscopicsilicovolcanoconiosis","Honorificabilitudinitatibus", "Phlegm", "dog", "doggy", "doggies", "dogs", "cat", "cats","kitty", "cow", "cows", "moo", "hen", "chicken", "hens", "chickens", "Sheep", "sheeps", "baa", "bar", "bye", "by", "eye", "i", "lost", "losing", "lose", "love", "loves", "loving", "lovely"]

let chosenWord = wordList[Math.floor(Math.random() * wordList.length)]

console.log(chosenWord)

let maskedWord = "_ ".repeat(chosenWord.length)
let attempts = 6
document.getElementById("wordisplay").textContent = maskedWord;

const alphabet = 'abcdefghijklmnopqrstuvwxyz'.split('');
console.log(alphabet)
let keyboardDiv = document.getElementById("keyboard")

alphabet.forEach(letter => {
    const button = document.createElement("button")
    button.textContent =  letter.toUpperCase();
    keyboardDiv.appendChild(button)
    button.addEventListener("click", () => guessLetter(letter, button));
})

function guessLetter(letter, button){
    if(chosenWord.includes(letter)){
        button.classList.add("correct");
        revealLetter(letter);
    }else{
        button.classList.add("incorrect");
        attempts = attempts-1;
        if (attempts <= 0){
             document.getElementById("wordisplay").textContent = "Game Over";
             attempts = 0
             disableKeyboard();
             displayNextWordButton();
             
        }     
        document.getElementById("hangmanImg").src = "img/hangman" + attempts + ".png"
        document.getElementById("scoreboard").textContent = attempts + " attempts left"
    }

        
    
}

function revealLetter(letter){
    let displayWord ="";
    for (let i = 0; i < chosenWord.length; i++){
        if (chosenWord[i] === letter){
            displayWord += letter + " ";
        
        }else{
            displayWord += maskedWord[i * 2] + " ";
        }
        }   
        maskedWord = displayWord; 
        document.getElementById("wordisplay").textContent = maskedWord
        if (!maskedWord.includes("_")){
            document.getElementById("wordisplay").textContent = "You Win!";
            displayNextWordButton();
        }
    }
function disableKeyboard(){
    const buttons = document.querySelectorAll(".keyboard button")
    buttons.forEach(button => {
        button.setAttribute("disabled", "disabled");
    })

    
}

function  displayNextWordButton(){
    const button = document.createElement("button")
    button.textContent = "Next Word";
    keyboardDiv.appendChild(button)
    button.addEventListener("click", () => location.reload());
}


