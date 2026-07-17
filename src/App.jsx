import { useState } from "react";
import peliculasData from "./data/peliculas";
import TablaPeliculas from "./components/TablaPeliculas";
import { eliminarPelicula } from "./data/accionesPeliculas";
import "./App.css";

function App() {
    const [peliculas, setPeliculas] = useState(peliculasData);

    const [titulo, setTitulo] = useState("");
    const [genero, setGenero] = useState("");
    const [director, setDirector] = useState("");
    const [estreno, setEstreno] = useState("");
    const [views, setViews] = useState("");
    const [disponible, setDisponible] = useState(false);

    function agregarNuevaPelicula() {
        if (
            titulo.trim() === "" ||
            genero.trim() === "" ||
            director.trim() === "" ||
            estreno === "" ||
            views === ""
        ) {
            alert("Completa todos los campos");
            return;
        }

        const nuevaPelicula = {
            id: Date.now(),
            titulo: titulo,
            genero: genero,
            director: director,
            estreno: Number(estreno),
            views: Number(views),
            disponible: disponible
        };

        setPeliculas([...peliculas, nuevaPelicula]);

        setTitulo("");
        setGenero("");
        setDirector("");
        setEstreno("");
        setViews("");
        setDisponible(false);
    }

    function manejarEliminar(id) {
        const nuevaLista = eliminarPelicula(peliculas, id);
        setPeliculas(nuevaLista);
    }

    return (
        <div>
            <h1>Tienda de Películas</h1>

            <div className="formulario-pelicula">
                <h2>Agregar nueva película</h2>

                <input
                    type="text"
                    placeholder="Título"
                    value={titulo}
                    onChange={(e) => setTitulo(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Género"
                    value={genero}
                    onChange={(e) => setGenero(e.target.value)}
                />

                <input
                    type="text"
                    placeholder="Director"
                    value={director}
                    onChange={(e) => setDirector(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Año de estreno"
                    value={estreno}
                    onChange={(e) => setEstreno(e.target.value)}
                />

                <input
                    type="number"
                    placeholder="Views de 0 a 100"
                    min="0"
                    max="100"
                    value={views}
                    onChange={(e) => setViews(e.target.value)}
                />

                <label>
                    <input
                        type="checkbox"
                        checked={disponible}
                        onChange={(e) => setDisponible(e.target.checked)}
                    />
                    Disponible
                </label>

                <button onClick={agregarNuevaPelicula}>
                    Agregar película
                </button>
            </div>

            <TablaPeliculas
                peliculas={peliculas}
                eliminarPelicula={manejarEliminar}
            />
        </div>
    );
}

export default App;