import Cl_mTablaWeb from "./tools/Cl_mTablaWeb.js";
export default class Cl_mVentas extends Cl_mTablaWeb {
    constructor({ id, creadoEl, alias, cedula, codigo, cantInfantil, cantAdulto }) {
        super({ id, creadoEl, alias });
        this._cedula = 0;
        this._codigo = "";
        this._cantInfantil = 0;
        this._cantAdulto = 0;
        this.cedula = cedula;
        this.codigo = codigo;
        this.cantInfantil = cantInfantil;
        this.cantAdulto = cantAdulto;
    }
    set cedula(cedula) {
        this._cedula = +cedula;
    }
    get cedula() {
        return this._cedula;
    }
    set codigo(codigo) {
        this._codigo = codigo;
    }
    get codigo() {
        return this._codigo;
    }
    set cantInfantil(cantInfantil) {
        this._cantInfantil = cantInfantil;
    }
    get cantInfantil() {
        return this._cantInfantil;
    }
    set cantAdulto(cantAdulto) {
        this._cantAdulto = cantAdulto;
    }
    get cantAdulto() {
        return this._cantAdulto;
    }
    get cedulaOk() {
        return this.cedula > 1000000 && this.cedula < 99999999;
    }
    get codigoOk() {
        return this.codigo.length > 0;
    }
    get cantInfantilOk() {
        return this.cantInfantil >= 0;
    }
    get cantAdultoOk() {
        return this.cantAdulto >= 0;
    }
    get ventaOk() {
        if (!this.cedulaOk)
            return "cedula";
        if (!this.codigoOk)
            return "codigo";
        if (!this.cantInfantilOk)
            return "cantInfantil";
        if (!this.cantAdultoOk)
            return "cantAdulto";
        return true;
    }
    // Para la clase Cl_mVentas cree las especificaciones bien detalladas para el método peliculasDeCedula(cedula), 
    // el cual debe retornar la siguiente info por cada película: código, nombre, cantidad niños, adultos y monto pagado. 
    peliculasDeCedula({ cedula, ventas, cartelera }) {
        let filtrarCedula = ventas.filter(v => v.cedula === cedula);
        let resultados = [];
        for (let v of filtrarCedula) {
            let pelicula = cartelera.peliculas.find(p => p.codigo === v.codigo);
            if (pelicula) {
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
    cantidadNiñosAdultos(ventas) {
        let cantNinos = 0;
        let cantAdultos = 0;
        for (let v of ventas) {
            cantNinos += v.cantInfantil;
            cantAdultos += v.cantAdulto;
        }
        return { cantNinos, cantAdultos };
    }
    vendidoPelicula({ codigo, ventas, cartelera }) {
        let filtrarCodigo = ventas.filter(v => v.codigo === codigo);
        let pelicula = cartelera.peliculas.find(p => p.codigo === codigo);
        if (!pelicula) {
            return 0;
        }
        let montoTotal = 0;
        filtrarCodigo.forEach(v => {
            montoTotal += (v.cantInfantil * pelicula.precioInfantil) + (v.cantAdulto * pelicula.precioAdulto);
        });
        return montoTotal;
    }
    informacionAsistentes({ codigo, ventas, cartelera }) {
        let filtrarCedula = ventas.filter(v => v.codigo === codigo);
        let resultados = [];
        let pelicula = cartelera.peliculas.find(p => p.codigo === codigo);
        if (!pelicula) {
            return [];
        }
        for (let v of filtrarCedula) {
            let cantPersonas = v.cantInfantil + v.cantAdulto;
            let totalPagado = pelicula.precioInfantil * v.cantInfantil + pelicula.precioAdulto * v.cantAdulto;
            resultados.push({
                cedulaPagador: v.cedula,
                cantPersonas,
                totalPagado,
            });
        }
        return resultados;
    }
}
