const table = document.querySelector("table");
const victory = document.querySelector(".victory");
const button = document.querySelector("button");
let value = 0;
let guess = "";
let word = [];
let wordString = "";
console.log(word)
let currentRow = 0;
let done = false;


const keys = ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p", "a", "s", "d", "f", "g", "h", "j", "k", "l", "z", "x", "c", "v", "b", "n", "m", "Enter", "Backspace"]

function startGame(){
  done = false;
  currentRow = 0;
  victory.style.visibility = "hidden";
  value = Math.floor(Math.random()*2315);
  console.log(la[value]);
  wordString = la[value];
  word = [...la[value].toUpperCase()];
  drawGrid();
}

function clearGrid(){
  for(let i = 0; i < 6; i++){
    table.removeChild(table.children[0])
  }
}

function drawGrid(){
  for(let i = 0; i < 6; i++){
    const row = document.createElement("tr");
    for (let i = 0; i < 5; i++) {
      const cell = document.createElement("td");
      row.appendChild(cell);
    }
    table.appendChild(row);
  }
}

function lettersInString(c, str){
  let count = 0;
  for(let i = 0; i < str.length; i++){
    if(str[i] === c){
      count++;
    }
  }
  console.log("Count: ", count)
  return count;
}


function checkWord(guess){
  const row = table.children[currentRow];
  let right = 0;
  let partial = "";
  for (let i = 0; i < 5; i++) {
    partial = partial + guess[i];
    console.log("partial: ", partial)
    if(guess[i] === word[i]){
      row.children[i].className = "right-position";
      right++;
    }else if (word.includes(guess[i])){
      if(lettersInString(guess[i], partial) > lettersInString(guess[i], wordString.toUpperCase())){
        row.children[i].className = "wrong-letter";
      }else{
      row.children[i].className = "wrong-position";}
    }
    else{
      row.children[i].className = "wrong-letter";
    }
  }
  if(right === 5){
    done = true;
    victory.style.visibility = "visible";
    victory.children[0].innerText = `You won in ${currentRow+1} guesses!`;
    if(!currentRow){
      victory.children[0].innerText = `You won in just 1 guess! Did you cheat?`;
    }
  }
  currentRow++;
  if(currentRow === 6){
    victory.style.visibility = "visible";
    const reveal = word.toString().replaceAll(",", "");
    victory.children[0].innerText = `Out of guesses! The word was: ${reveal}`;
    done = true;
  }
}

startGame();

document.addEventListener("keyup", (event) => {
  if(!keys.includes(event.key)){
    return;
  }
  console.log(event.key)
  if(guess.length < 5 && event.key != "Backspace" && event.key != "Enter"){
    guess = guess + event.key.toUpperCase();
    table.children[currentRow].children[guess.length-1].innerText = event.key.toUpperCase();
  }
  if(guess.length > 0 && event.key === "Backspace"){
    guess = guess.substring(0, guess.length-1)

    table.children[currentRow].children[guess.length].innerText = "";
  }
  if(done && event.key === "Enter"){
    console.log(done)
    clearGrid();
    startGame();
    console.log("restarting");
  }
  console.log(guess)
  if(guess.length === 5 && event.key === "Enter"){
    console.log("test")
    checkWord(guess);
    guess = "";
  }
})

button.addEventListener("click", ()=>{
  clearGrid();
  startGame();
  console.log("restarting");
})