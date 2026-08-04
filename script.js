const userInput = document.getElementById("userInput");
const generateBtn = document.getElementById("generateBtn");
const planetCard = document.getElementById("planetCard");
const pokemonCard = document.getElementById("pokemonCard");


async function generatePokemonCat() {
    const randomPokemonID = Math.floor(Math.random() * 1025) + 1;
    const url = `https://pokeapi.co/api/v2/pokemon/${randomPokemonID}`;
    const response = await fetch(url);
    console.log(response);
    const data = await response.json();
    console.log(data);
    pokemonCard.innerHTML = `
        <h2>${data.name}</h2>
        <img src="${data.sprites.front_default}" alt="${data.name}">
    `;
}

generateBtn.onclick=function(){
    
    const inputValue = userInput.value;
    console.log("You typed:" + inputValue);
    generatePokemonCat();
}

userInput.onkeydown=function(event){
    if(event.key==="Enter"){
        generatePokemonCat();
    }
}

