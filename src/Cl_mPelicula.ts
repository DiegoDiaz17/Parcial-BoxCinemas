import Cl_mTablaWeb from "./tools/Cl_mTablaWeb.js";

export interface iPelicula {    
    id: number | null;
    creadoEl: string | null;
    alias: string | null;
    codigo: string;
    nombre: string;
    precioInfantil: number;
    precioAdulto: number;
}
export default class Cl_mPelicula extends Cl_mTablaWeb {
    private _codigo: string = "";
    private _nombre: string = ""
    private _precioInfantil: number = 0;
    private _precioAdulto: number = 0;

constructor(
    {id, creadoEl, alias, codigo, nombre, precioInfantil, precioAdulto}: iPelicula = {
        id: null,
        creadoEl: null,
        alias: null,
        codigo: "",
        nombre: "",
        precioInfantil: 0,
        precioAdulto: 0,
    }
) {
    super({id, creadoEl, alias});
    this._codigo = codigo;
    this._nombre = nombre;
    this._precioInfantil = precioInfantil;
    this._precioAdulto = precioAdulto;
}
set  codigo(codigo: string) {
    this._codigo = codigo.toUpperCase().trim();
}
get codigo(): string{
    return this._codigo;
}
set nombre(nombre: string) {
    this._nombre = nombre;  
}
get nombre(): string{
    return this._nombre;
}
set precioInfantil(precioInfantil: number) {
    this._precioInfantil = +precioInfantil;  
}
get precioInfantil(): number{
    return this._precioInfantil;
}
set precioAdulto(precioAdulto: number) {
    this._precioAdulto = +precioAdulto;  
}
get precioAdulto(): number{
    return this._precioAdulto;
}
get codigoOk(): boolean {
    return this.codigo.length > 0;
}
get nombreOk(): boolean {
    return this.nombre.length > 0;
}
get precioInfantilOk(): boolean {
    return this.precioInfantil > 0;
}
get precioAdultoOk(): boolean {
    return this.precioAdulto > 0;
}
get peliculaOk(): string | true {
    if (!this.codigoOk) return "codigo";
    if (!this.nombreOk) return "nombre";
    if (!this.precioInfantilOk) return "precioInfantil";
    if (!this.precioAdultoOk) return "precioAdulto";
    return true;
}
toJSON(): iPelicula {
    // unir los datos de la clase base con los de la clase derivada, usando super.toJSON()
    return {
        ...super.toJSON(),
        codigo: this._codigo,
        nombre: this._nombre,
        precioInfantil: this._precioInfantil,
        precioAdulto: this._precioAdulto,
    };
}
}