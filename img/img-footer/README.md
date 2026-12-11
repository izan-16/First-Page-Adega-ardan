EJEMPLO 1:

PRIMER EJERCICIO CAMBIAR COLOR CIRCULO:

<main>
        <section id="color-boxes">
            <h2>Ejercicio 1</h2>

            <div id="color-boxes-container">

                <div id="color-box">

                </div>

                <div id="color-box-buttons">
                    <h3>Haz clic para cambiar el color de la caja:</h3>
                    <button id="green-button">Verde</button>
                    <button id="blue-button">Azul</button>
                    <button id="red-button">Rojo</button>
                </div>

            </div>
        </section>
    </main>
-------------------------------------------------------------

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

#color-boxes {
    width: 100%;
    padding: 1rem;
}

#color-boxes h2 {
    padding: 2rem;
    text-align: center;
}

#color-boxes-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 1rem;
}

#color-box {
    width: 5rem;
    height: 5rem;
    border-radius: 50%;
    border: 1px solid black;
}

#color-box-buttons {
    text-align: center;
}


@media screen and (max-width: 992px) {}



@media screen and (max-width: 768px) {}

---------------------------------------------------

function listenOnGreenButton(){
    const greenButton = document.getElementById("green-button");
    greenButton.addEventListener("click", changeColorToGreen);
}

function changeColorToGreen(){
    console.log("Se pulsó el botón Verde");
    const colorBox = document.getElementById("color-box");
    colorBox.style.backgroundColor = "green";
}

function listenOnBlueButton(){
    const blueButton = document.getElementById("blue-button");
    blueButton.addEventListener("click", changeColorToBlue);
}

function changeColorToBlue(){
    console.log("Se pulsó el botón Azul");
    const colorBox = document.getElementById("color-box");
    colorBox.style.backgroundColor = "blue";
}

function listenOnRedButton(){
    const redButton = document.getElementById("red-button");
    redButton.addEventListener("click", changeColorToRed);
}

function changeColorToRed(){
    console.log("Se pulsó el botón Rojo");
    const colorBox = document.getElementById("color-box");
    colorBox.style.backgroundColor = "red";
}

listenOnGreenButton();
listenOnBlueButton();
listenOnRedButton();

-------------------------------------------------------------------

SEGUNDO EJERCICIO BOTONES AÑADEN Y QUITAN LIKES: 


<main>
        <section id="phrases">
            <h2>Ejercicio 2</h2>

            <div id="phrases-container">

                <p id="add-or-remove-likes">
                    <strong>(Los botones + y - añaden/quitan likes)</strong>
                </p>

                <div id="phrase-list-container">
                </div>

            </div>
        </section>
    </main>

-------------------------------------------------------------------------------

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

#phrases {
    width: 100%;
    text-align: center;
}

#phrases h2 {
    text-align: center;
}

#phrases-container {
    width: 75%;
    margin: 0 auto;
}

.phrase-list-card {
    border-radius: 10px;
    border: 1px solid black;
    margin: 1rem;
    padding: .5rem;

    background-color: aqua;
}

#add-or-remove-likes {
    margin: 1rem;
}

button {
    padding: 0 1rem;
}

.phrase-list-card p {
    margin-bottom: .5rem;
}

@media screen and (max-width: 992px) {
    #phrases-container {
        width: 100%;
    }
}

@media screen and (max-width: 768px) {

}

---------------------------------------------------------

let phrases = [
    { phrase: "Más vale pájaro en mano que ciento volando", likes: 1 },
    { phrase: "Más vale prevenir que curar", likes: 2 },
    { phrase: "Es más sabio el diablo por viejo que por sabio", likes: 3 },
];

function showPhrases() {
    const phraseListContainer = document.getElementById("phrase-list-container");

    let allPhrases = "";

    for (let i = 0; i < phrases.length; i++) {
        allPhrases += `
            <div class="phrase-list-card">
                <p>${phrases[i].phrase}</p>
                <p>(${phrases[i].likes} likes)</p>
                <button onclick="addLikeToPhrase(${i})">+</button>
                <button onclick="removeLikeFromPhrase(${i})">-</button>
            </div>
        `;
    }

    phraseListContainer.innerHTML = allPhrases;
}

function removeLikeFromPhrase(id) {
    console.log(`Se pulsó el botón - de la frase ${id}`);

    if(phrases[id].likes == 0) return;

    phrases[id].likes--;

    showPhrases();
}

function addLikeToPhrase(id) {
    console.log(`Se pulsó el botón + de la frase ${id}`);

    phrases[id].likes++;

    showPhrases();
}

showPhrases();

------------------------------------------------------------------------------------

EJEMPLO 2 

PRIMER EJERCICIO CAMBIAR FONDO Y BOTON AL DAR AL BOTON:

<main>
        <section id="color-boxes">
            <h2>Ejercicio 1</h2>

            <div id="color-boxes-container">

                <div id="color-box">

                </div>

                <div id="color-box-buttons">
                    <h3>Haz clic para cambiar el color de la caja y de la sección:</h3>
                    <button id="change-button">Cambiar</button>
                </div>

            </div>
        </section>
    </main>

-----------------------------------------------------------------------------------------------------

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

#color-boxes {
    width: 100%;
    padding: 1rem;
}

#color-boxes h2 {
    padding: 2rem;
    text-align: center;
}

#color-boxes-container {
    width: 100%;
    display: flex;
    flex-direction: column;
    flex-wrap: wrap;
    justify-content: center;
    align-items: center;
    gap: 1rem;
}

#color-box {
    width: 5rem;
    height: 5rem;
    border-radius: 15px;
    border: 1px solid black;
}

#color-box-buttons {
    text-align: center;
}

@media screen and (max-width: 992px) {}


@media screen and (max-width: 768px) {}

-------------------------------------------------------------------------------------------

let boxColor = "green";

function listenOnChangeButton() {
    const changeButton = document.getElementById("change-button");
    changeButton.addEventListener("click", changeColors);
}

function changeColors() {
    console.log(`Se pulsó el botón para cambiar el color del fondo a ${boxColor}`);
    const colorBox = document.getElementById("color-box");
    const colorBoxes = document.getElementById("color-boxes");

    if (boxColor == "green") {
        boxColor = "white";
        colorBox.style.backgroundColor = "green";
        colorBoxes.style.backgroundColor = "white";
        return;
    }

    boxColor = "green";
    colorBox.style.backgroundColor = "white";
    colorBoxes.style.backgroundColor = "green";
}

listenOnChangeButton();

--------------------------------------------------------------------------------------------

SEGUNDO EJERCICIO AÑADIR EQUIPOS:

 <main>
        <section id="teams">
            <h2>Ejercicio 2</h2>

            <form id="team-form">
                <label for="team">Equipo:</label>
                <input type="text" id="team" name="team">

                <label for="points">Puntos:</label>
                <input type="text" id="points" name="points">

                <button type="submit">Añadir Equipo</button>
            </form>

            <div id="teams-container">

                <div id="team-list-container">
                </div>

            </div>
        </section>
    </main>

---------------------------------------------------------------------------------------

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

#teams {
    width: 100%;
    text-align: center;
}

#teams h2 {
    text-align: center;
    margin-bottom: 1rem;
}

#teams-container {
    width: 75%;
    margin: 0 auto;
}

.team-list-card {
    border-radius: 10px;
    border: 1px solid black;
    margin: 1rem;
    padding: .5rem;

    background-color: aqua;
}

button {
    padding: 0 1rem;
}

.team-list-card p {
    margin-bottom: .5rem;
}


@media screen and (max-width: 992px) {
    #teams-container {
        width: 100%;
    }
}


@media screen and (max-width: 768px) {

}

----------------------------------------------------------------

let teams = [
    { team: "UD Las Palmas", points: 30 },
    { team: "Real Madrid", points: 25 },
    { team: "Barcelona", points: 20 },
];

function listenOnTeamFormSubmit() {
    const teamForm = document.getElementById("team-form");
    teamForm.addEventListener("submit", addTeam);
}

function addTeam(event) {
    event.preventDefault();
    const team = event.target.team.value;
    const points = event.target.points.value;

    if(!team || !points){
        console.log("Faltan datos.");
        return;
    }

    const newTeam = {
        team: team, points: points
    };

    teams.push(newTeam);

    console.log(`Se ha añadido el equipo ${team}`);

    showTeams();
}

function showTeams() {
    const teamListContainer = document.getElementById("team-list-container");

    let allTeams = "";

    for (let i = 0; i < teams.length; i++) {
        allTeams += `
            <div class="team-list-card">
                <p>${teams[i].team}</p>
                <p>(${teams[i].points} puntos)</p>
            </div>
        `;
    }

    teamListContainer.innerHTML = allTeams;
}



showTeams();
listenOnTeamFormSubmit();
