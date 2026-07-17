export function eliminarPelicula(listaPeliculas, id) {
    return listaPeliculas.filter(
        (pelicula) => pelicula.id !== id
    );
}