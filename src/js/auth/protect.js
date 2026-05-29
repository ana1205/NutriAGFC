export function protegerRuta(){

    const usuario =
    sessionStorage.getItem(
        "nutriologo"
    );

    if(!usuario){

        window.location.href =
        "/";

    }

}