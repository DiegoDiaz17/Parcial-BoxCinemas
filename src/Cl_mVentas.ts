import Cl_mTablaWeb from "./tools/Cl_mTablaWeb.js";
import Cl_mPelicula from "./Cl_mPelicula.js";
import Cl_mCartelera from "./Cl_mCartelera.js";

export interface iVentas{
    id: number | null;
    creadoEl: string | null;
    alias: string | null;
    cedula: number;
    codigo: string;
    cantInfantil: number;
    cantAdulto: number;
}

export interface iInfoAsistente {
  cedula: number;
  cantidadPersonas: number;
  totalPagado: number;
}

export default class Cl_mVentas extends Cl_mTablaWeb{
    private _cedula: number = 0;
    private _codigo: string = "";
    private _cantInfantil: number = 0;
    private _cantAdulto: number = 0;

constructor({id, creadoEl, alias, cedula, codigo, cantInfantil, cantAdulto}: iVentas){
    super({id, creadoEl, alias});
    this.cedula = cedula;
    this.codigo = codigo;
    this.cantInfantil = cantInfantil;
    this.cantAdulto = cantAdulto;
}
    set cedula(cedula: number){
        this._cedula = +cedula;
    }
    get cedula(): number{
        return this._cedula;
    }
    set codigo(codigo: string){
        this._codigo = codigo;
    }
    get codigo(): string{
        return this._codigo;
    }
    set cantInfantil(cantInfantil: number){
        this._cantInfantil = cantInfantil;
    }
    get cantInfantil(): number{
        return this._cantInfantil;
    }
    set cantAdulto(cantAdulto: number){
        this._cantAdulto = cantAdulto;
    }
    get cantAdulto(): number{
        return this._cantAdulto;
    }
    get cedulaOk(): boolean{
        return this.cedula > 1000000 && this.cedula < 99999999;
    }
    get codigoOk(): boolean{
        return this.codigo.length > 0;
    }
    get cantInfantilOk(): boolean{
        return this.cantInfantil >= 0;
    }
    get cantAdultoOk(): boolean{
        return this.cantAdulto >= 0;
    }
    get ventaOk(): string | true{
        if(!this.cedulaOk) return "cedula";
        if(!this.codigoOk) return "codigo";
        if(!this.cantInfantilOk) return "cantInfantil";
        if(!this.cantAdultoOk) return "cantAdulto";
        return true;
    }

    // Para la clase Cl_mVentas cree las especificaciones bien detalladas para el método peliculasDeCedula(cedula), 
    // el cual debe retornar la siguiente info por cada película: código, nombre, cantidad niños, adultos y monto pagado. 

    peliculasDeCedula({cedula, ventas, cartelera}: {cedula: number, ventas: Cl_mVentas[], cartelera: Cl_mCartelera}): 
    {codigo: string, nombre: string, cantNiños: number, cantAdultos: number, montoPagado: number}[] {
        let filtrarCedula = ventas.filter(v => v.cedula === cedula);
        let resultados = []
        for(let v of filtrarCedula){
            let pelicula = cartelera.peliculas.find(p => p.codigo === v.codigo)
            if (pelicula){
                let montoPagado = (pelicula.precioInfantil * v.cantInfantil) + (pelicula.precioAdulto * v.cantAdulto);
                resultados.push({
                    codigo: pelicula.codigo,
                    nombre: pelicula.nombre,
                    cantNiños: v.cantInfantil,
                    cantAdultos: v.cantAdulto,
                    montoPagado: montoPagado,
                });
            }
        }
        return resultados;
    }

    cantidadNiñosAdultos(ventas: Cl_mVentas[]): { cantNinos: number; cantAdultos: number }{
        let cantNinos = 0;
        let cantAdultos = 0;
        for (let v of ventas) {
            cantNinos += v.cantInfantil;
            cantAdultos += v.cantAdulto;
        }
        return { cantNinos, cantAdultos };
    }

    vendidoPelicula({codigo, ventas, cartelera}: {codigo: string, ventas: Cl_mVentas[], cartelera: Cl_mCartelera}): number{
        let filtrarCodigo = ventas.filter(v => v.codigo === codigo);
        let pelicula = cartelera.peliculas.find(p => p.codigo === codigo);
        if(!pelicula){
            return 0;
        }
        let montoTotal = 0
        filtrarCodigo.forEach(v =>{
            montoTotal += (v.cantInfantil*pelicula.precioInfantil) + (v.cantAdulto*pelicula.precioAdulto);
        })
        return montoTotal;
    }

    informacionAsistentes({codigo, ventas, cartelera}: {codigo: string, ventas: Cl_mVentas[], cartelera: Cl_mCartelera})
    : {cedulaPagador: number, cantPersonas: number, totalPagado: number}[] {
        let filtrarCedula = ventas.filter(v => v.codigo === codigo);
        let resultados = [];
        let pelicula = cartelera.peliculas.find(p => p.codigo === codigo);
        if (!pelicula){
            return [];
        }
        for(let v of filtrarCedula){
            let cantPersonas = v.cantInfantil + v.cantAdulto;
            let totalPagado = pelicula.precioInfantil * v.cantInfantil + pelicula.precioAdulto * v.cantAdulto;

            resultados.push({
                cedulaPagador: v.cedula,
                cantPersonas,
                totalPagado,
            })
        }
        return resultados;
    }
}