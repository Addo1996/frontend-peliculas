import "./TablaPeliculas.css";

function TablaPeliculas({ peliculas, eliminarPelicula }) {
    return (
        <div className="tabla-peliculas">
            <h2>Catálogo de Películas</h2>

            <table>
                <thead>
                    <tr>
                        <th>Título</th>
                        <th>Género</th>
                        <th>Director</th>
                        <th>Estreno</th>
                        <th>Views</th>
                        <th>Disponible</th>
                        <th>Acciones</th>
                    </tr>
                </thead>

                <tbody>
                    {peliculas.map((pelicula) => (
                        <tr key={pelicula.id}>
                            <td>{pelicula.titulo}</td>
                            <td>{pelicula.genero}</td>
                            <td>{pelicula.director}</td>
                            <td>{pelicula.estreno}</td>

                            <td>
                                <div className="barra">
                                    <div
                                        className={`progreso ${
                                            pelicula.views < 50
                                                ? "rojo"
                                                : "verde"
                                        }`}
                                        style={{
                                            width: `${pelicula.views}%`
                                        }}
                                    ></div>
                                </div>

                                <span>{pelicula.views}%</span>
                            </td>

                            <td>
                                {pelicula.disponible ? "Sí" : "No"}
                            </td>

                            <td className="acciones">
                                <button
                                    className="boton-eliminar"
                                    onClick={() =>
                                        eliminarPelicula(pelicula.id)
                                    }
                                >
                                    Eliminar
                                </button>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default TablaPeliculas;