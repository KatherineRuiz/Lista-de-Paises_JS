//JSON local
let paises = [
    {
        nombre : "Colombia",
        continente : "América",
        capital : "Bogotá",
        extension : 1141748
    },

    {
        nombre : "El Salvador",
        continente : "América",
        capital : "San Salvador",
        extension : 20742
    },

    {
        nombre : "China",
        continente : "Asia",
        capital : "Pekín",
        extension : 9596960
    },

    {
        nombre : "Suecia",
        continente : "Europa",
        capital : "Estocolmo",
        extension : 450295
    },

    {
        nombre : "Rusia",
        continente : "Europa",
        capital : "Moscú",
        extension : 17098246
    }
];

//Para llamar a la tabla
const tablaPaises = document.getElementById("tablaPaises");

//Para llamar a los elemtos del formulario
const txtNombre = document.getElementById("txtNombre");
const txtCapital = document.getElementById("txtCapital");
const txtContinente = document.getElementById("txtContinente");
const txtExtension = document.getElementById("txtExtension");

//Para llamar al boton
const btnAgregar = document.getElementById("btnAgregar");

function mostrarPaises(){
    tablaPaises.innerHTML = ""; //Para limpiar la tabla

    //Para imprimir a cada pais en una fila
    paises.forEach((pais) => {
        tablaPaises.innerHTML += `
            <tr>
                <td>${pais.nombre}</td>
                <td>${pais.continente}</td>
                <td>${pais.capital}</td>
                <td>${pais.extension}</td>
            </tr>
        `
    }
    );
}

function agregarPais() {
    
    const pais = {
        nombre : txtNombre.value,
        continente : txtContinente.value,
        capital : txtCapital.value,
        extension : txtExtension.value
    }

    //Para agregar el nuevo objeto a la lista
    paises.push(pais);

    //Para recargar la lista
    mostrarPaises();

    //Para limpiar los campos
    txtNombre.value = "";
    txtContinente.value = "";
    txtCapital.value = "";
    txtExtension.value = "";
}

mostrarPaises();
btnAgregar.addEventListener("click", agregarPais);