const btnLogin =
document.getElementById(
    "btnLogin"
);

btnLogin.addEventListener(
"click",
()=>{

    const nombre =
    document.getElementById(
        "nombre"
    ).value;

    if(nombre === ""){

        alert(
            "Ingrese un nombre"
        );

        return;

    }

    sessionStorage.setItem(
        "nutriologo",
        nombre
    );

    window.location.href =
    "/src/dashboard.html";

});