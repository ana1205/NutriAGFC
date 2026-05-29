let consultas =
JSON.parse(
localStorage.getItem("consultas")
) || [];

export function guardarConsulta(
    consulta
){

    consultas.unshift(consulta);

    localStorage.setItem(
        "consultas",
        JSON.stringify(consultas)
    );

}

export function obtenerConsultas(){

    return consultas;

}