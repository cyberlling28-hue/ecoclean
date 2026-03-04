function mostrarSeccion(id) {

    let secciones = document.querySelectorAll(".contenido");

    secciones.forEach(function(seccion) {
        seccion.classList.remove("activo");
    });

    document.getElementById(id).classList.add("activo");
}