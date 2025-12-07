import Cl_mTablaWeb from "./tools/Cl_mTablaWeb.js";
export default class Cl_mPelicula extends Cl_mTablaWeb {
    constructor({ id, creadoEl, alias, codigo, nombre, precioInfantil, precioAdulto } = {
        id: null,
        creadoEl: null,
        alias: null,
        codigo: "",
        nombre: "",
        precioInfantil: 0,
        precioAdulto: 0,
    }) {
        super({ id, creadoEl, alias });
        this._codigo = "";
        this._nombre = "";
        this._precioInfantil = 0;
        this._precioAdulto = 0;
        this._codigo = codigo;
        this._nombre = nombre;
        this._precioInfantil = precioInfantil;
        this._precioAdulto = precioAdulto;
    }
    set codigo(codigo) {
        this._codigo = codigo.toUpperCase().trim();
    }
    get codigo() {
        return this._codigo;
    }
    set nombre(nombre) {
        this._nombre = nombre;
    }
    get nombre() {
        return this._nombre;
    }
    set precioInfantil(precioInfantil) {
        this._precioInfantil = +precioInfantil;
    }
    get precioInfantil() {
        return this._precioInfantil;
    }
    set precioAdulto(precioAdulto) {
        this._precioAdulto = +precioAdulto;
    }
    get precioAdulto() {
        return this._precioAdulto;
    }
    get codigoOk() {
        return this.codigo.length > 0;
    }
    get nombreOk() {
        return this.nombre.length > 0;
    }
    get precioInfantilOk() {
        return this.precioInfantil > 0;
    }
    get precioAdultoOk() {
        return this.precioAdulto > 0;
    }
    get peliculaOk() {
        if (!this.codigoOk)
            return "codigo";
        if (!this.nombreOk)
            return "nombre";
        if (!this.precioInfantilOk)
            return "precioInfantil";
        if (!this.precioAdultoOk)
            return "precioAdulto";
        return true;
    }
    toJSON() {
        // unir los datos de la clase base con los de la clase derivada, usando super.toJSON()
        return Object.assign(Object.assign({}, super.toJSON()), { codigo: this._codigo, nombre: this._nombre, precioInfantil: this._precioInfantil, precioAdulto: this._precioAdulto });
    }
}
