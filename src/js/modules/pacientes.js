import {
    calcularIMC,
    diagnosticoIMC
}
from "./imc.js";

let pacientes =
JSON.parse(
localStorage.getItem("pacientes")
) || [];

export function obtenerPacientes(){

    return pacientes;

}

export function guardarPaciente(
    paciente
){

    pacientes.push(paciente);

    actualizarStorage();

}

export function actualizarStorage(){

    localStorage.setItem(
        "pacientes",
        JSON.stringify(pacientes)
    );

}

export function crearPaciente(
    nombre,
    edad,
    peso,
    estatura
){

    const imc =
    calcularIMC(
        Number(peso),
        Number(estatura)
    );

    const diagnostico =
    diagnosticoIMC(imc);

    return{

        id:Date.now(),

        nombre,

        edad:Number(edad),

        peso:Number(peso),

        estatura:Number(estatura),

        imc,

        diagnostico

    };

}

export function editarPaciente(
    id,
    datos
){

    pacientes =
    pacientes.map(paciente=>{

        if(paciente.id === id){

            return{
                ...datos,
                id
            };

        }

        return paciente;

    });

    actualizarStorage();

}