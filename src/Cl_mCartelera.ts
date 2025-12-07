import Cl_mPelicula from './Cl_mPelicula.js';

export interface iPeliculaListado {
  codigo: number | string;
  nombre: string;
  precioInfantil: number;
  precioAdulto: number;
}

export default class Cl_mCartelera {
    private _peliculas: Cl_mPelicula[] = [];

    constructor(peliculas: Cl_mPelicula[] = []) {
        this._peliculas = peliculas;
    }

    get peliculas(): Cl_mPelicula[] {
        return this._peliculas;
    }

agregarPelicula(pelicula: Cl_mPelicula): void {
    this._peliculas.push(pelicula);
  }
listado(): {codigo: string, nombre: string, precioInfantil: number, precioAdulto: number}[] {
    let resultado = [];
    for(let p of this.peliculas){
        resultado.push({
            codigo: p.codigo,
            nombre: p.nombre,
            precioInfantil: p.precioInfantil,
            precioAdulto: p.precioAdulto
        })
    }
    return resultado;
}

    toJSON(): any[] {
        return this._peliculas.map(p => p.toJSON());
    }

    static fromJSON(arr: any[]): Cl_mCartelera {
        const peliculas = (arr || []).map(p => new Cl_mPelicula(p));
        return new Cl_mCartelera(peliculas);
    }
}
