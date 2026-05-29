export function calcularIMC(
    peso,
    estatura
){

    return (
        peso /
        (estatura * estatura)
    ).toFixed(2);

}

export function diagnosticoIMC(imc){

    if(imc < 18.5){

        return "Bajo peso";

    }
    else if(imc < 25){

        return "Normal";

    }
    else if(imc < 30){

        return "Sobrepeso";

    }
    else{

        return "Obesidad";

    }

}