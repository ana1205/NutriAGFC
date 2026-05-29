import { protegerRuta }
from "./auth/protect.js";

import {

    crearPaciente,
    guardarPaciente,
    obtenerPacientes,
    editarPaciente

}
from "./modules/pacientes.js";

protegerRuta();

const usuario =
sessionStorage.getItem(
    "nutriologo"
);

document.getElementById(
    "usuario"
).innerHTML =
`Bienvenido ${usuario}`;

document
.getElementById("logout")
.addEventListener("click",()=>{

    sessionStorage.clear();

    window.location.href="/";

});

const formPaciente =
document.getElementById(
    "formPaciente"
);

const tabla =
document.getElementById(
    "tablaPacientes"
);

const mensaje =
document.getElementById(
    "mensaje"
);

const limpiar =
document.getElementById(
    "limpiar"
);

const guardarBtn =
document.getElementById(
    "guardarBtn"
);

let editando = false;
let idEditando = null;

function mostrarPacientes(){

    tabla.innerHTML="";

    const pacientes =
    obtenerPacientes();

    pacientes.forEach(paciente=>{

        let clase = "";

        if(paciente.diagnostico === "Normal"){

            clase = "normal";

        }
        else if(
            paciente.diagnostico ===
            "Sobrepeso"
        ){

            clase = "sobrepeso";

        }
        else if(
            paciente.diagnostico ===
            "Obesidad"
        ){

            clase = "obesidad";

        }
        else{

            clase = "bajo";

        }

        tabla.innerHTML += `

        <tr>

            <td>${paciente.nombre}</td>

            <td>${paciente.edad}</td>

            <td>${paciente.peso}</td>

            <td>${paciente.estatura}</td>

            <td>${paciente.imc}</td>

            <td class="${clase}">
                ${paciente.diagnostico}
            </td>

            <td>

                <button
                    class="btn-editar"
                    onclick="editar(${paciente.id})"
                >
                    Editar
                </button>

            </td>

        </tr>

        `;

    });

}

mostrarPacientes();

formPaciente.addEventListener(
"submit",
(e)=>{

    e.preventDefault();

    const nombre =
    document.getElementById(
        "nombrePaciente"
    ).value;

    const edad =
    document.getElementById(
        "edad"
    ).value;

    const peso =
    document.getElementById(
        "peso"
    ).value;

    const estatura =
    document.getElementById(
        "estatura"
    ).value;

    const paciente =
    crearPaciente(
        nombre,
        edad,
        peso,
        estatura
    );

    if(editando){

        editarPaciente(
            idEditando,
            paciente
        );

        mensaje.innerHTML =
        "Paciente actualizado";

        guardarBtn.innerHTML =
        "Guardar Datos";

        editando = false;

    }
    else{

        guardarPaciente(
            paciente
        );

        mensaje.innerHTML =
        "Paciente guardado";

    }

    mostrarPacientes();

    formPaciente.reset();

});

limpiar.addEventListener(
"click",
()=>{

    formPaciente.reset();

});

window.editar = function(id){

    const pacientes =
    obtenerPacientes();

    const paciente =
    pacientes.find(
        p=>p.id === id
    );

    document.getElementById(
        "nombrePaciente"
    ).value = paciente.nombre;

    document.getElementById(
        "edad"
    ).value = paciente.edad;

    document.getElementById(
        "peso"
    ).value = paciente.peso;

    document.getElementById(
        "estatura"
    ).value = paciente.estatura;

    editando = true;

    idEditando = id;

    guardarBtn.innerHTML =
    "Guardar Cambios";

};