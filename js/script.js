// JSON - JavaScript Object Notation


let wines = [];

function addWine() {

    let name = document.getElementById("wineName").value;
    let type = document.getElementById("wineType").value;
    let price = document.getElementById("winePrice").value;
    let cellar = document.getElementById("wineCellar").value;

    if (name === "" || type === "" || price === "" || cellar === "") {
        alert("Completa todos los campos");
        return;
    }

    let wine = {
        name: name,
        type: type,
        price: price,
        cellar: cellar
    };

    wines.push(wine);

    showWines();

    document.getElementById("wineName").value = "";
    document.getElementById("wineType").value = "";
    document.getElementById("winePrice").value = "";
    document.getElementById("wineCellar").value = "";
}

function showWines() {

    let list = document.getElementById("wineList");

    list.innerHTML = "";

    for (let i = 0; i < wines.length; i++) {

        list.innerHTML += `
            <li>
                ${wines[i].name} -
                ${wines[i].type} -
                ${wines[i].price} € -
                ${wines[i].cellar}

                <button onclick="editWine(${i})">Editar</button>

                <button onclick="deleteWine(${i})">Eliminar</button>
            </li>
        `;
    }
}

function editWine(index) {

    let name = prompt("Nombre:", wines[index].name);
    let type = prompt("Tipo:", wines[index].type);
    let price = prompt("Precio:", wines[index].price);
    let cellar = prompt("Bodega:", wines[index].cellar);

    if (name !== null && type !== null && price !== null && cellar !== null) {

        wines[index].name = name;
        wines[index].type = type;
        wines[index].price = price;
        wines[index].cellar = cellar;

        showWines();
    }
}

function deleteWine(index) {

    wines.splice(index, 1);

    showWines();
}
