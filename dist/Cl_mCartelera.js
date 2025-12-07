import Cl_mPelicula from './Cl_mPelicula.js';
export default class Cl_mCartelera {
    constructor(peliculas = []) {
        this._peliculas = [];
        this._peliculas = peliculas;
    }
    get peliculas() {
        return this._peliculas;
    }
    agregarPelicula(pelicula) {
        this._peliculas.push(pelicula);
    }
    listado() {
        let resultado = [];
        for (let p of this.peliculas) {
            resultado.push({
                codigo: p.codigo,
                nombre: p.nombre,
                precioInfantil: p.precioInfantil,
                precioAdulto: p.precioAdulto
            });
        }
        return resultado;
    }
    toJSON() {
        return this._peliculas.map(p => p.toJSON());
    }
    static fromJSON(arr) {
        const peliculas = (arr || []).map(p => new Cl_mPelicula(p));
        return new Cl_mCartelera(peliculas);
    }
}
