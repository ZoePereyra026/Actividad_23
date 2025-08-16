/*let titulo = document.querySelector('h1');
titulo.classList.add('contenedor');
console.log(titulo);

let confirmarEliminarClase = confirm('¿Desea eliminar la clase "contenedor"?');

if (confirmarEliminarClase) {
    titulo.classList.remove('contenedor');
    console.log(titulo);
}
*/

let boton = document.querySelector('.boton');
let confirmaAgregar;
boton.addEventListener('click', () => {
    confirmaAgregar = confirm('¿Desea Cambiar el Modo de la Página?');

    if (confirmaAgregar){
        boton.classList.toggle('boton-oscuro')

        let titulo = document.querySelector('.titulo');
        titulo.classList.toggle('titulo_oscuro');

        let encabezado = document.querySelector('.encabezado');
        encabezado.classList.toggle('encabezado_oscuro');

        let fondoPagina = document.querySelector('body');
        fondoPagina.classList.toggle('body_oscuro');

        let articulos = document.querySelectorAll('.item');
        articulos.forEach((articulos) => {
            articulos.classList.toggle('articulo_oscuro');
        });
    } else {
        alert('No se aceptó el Cambio de Modo');
    }
});




