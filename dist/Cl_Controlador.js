import Cl_mCartelera from './Cl_mCartelera.js';
import Cl_vPelicula from './Cl_vPelicula.js';
import Cl_vVentas from './Cl_vVentas.js';
import Cl_vCartelera from './Cl_vCartelera.js';
export default class Cl_Controlador {
    constructor() {
        this.cartelera = new Cl_mCartelera();
        this.vPelicula = new Cl_vPelicula(this.cartelera, this);
        this.vVentas = new Cl_vVentas(this.cartelera, this);
        this.vCartelera = new Cl_vCartelera(this.cartelera, this);
        this.inicializarDatos();
        this.irSeccion('dashboard');
    }
    inicializarDatos() {
        // Agregar películas de demo
        this.cartelera.agregarPelicula({
            id: null,
            creadoEl: null,
            alias: null,
            codigo: 'AVG001',
            nombre: 'Avengers: Endgame',
            precioInfantil: 8.50,
            precioAdulto: 12.00
        });
        this.cartelera.agregarPelicula({
            id: null,
            creadoEl: null,
            alias: null,
            codigo: 'SP001',
            nombre: 'Spider-Man: No Way Home',
            precioInfantil: 9.00,
            precioAdulto: 13.00
        });
        this.vPelicula.renderizarCartelera();
        this.vPelicula.obtenerSelectPeliculas();
        this.vCartelera.obtenerSelectPeliculasReporte();
    }
    irSeccion(seccionId) {
        var _a;
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        (_a = document.getElementById(seccionId)) === null || _a === void 0 ? void 0 : _a.classList.add('active');
    }
    irDashboard() {
        this.irSeccion('dashboard');
        this.vVentas.actualizarEstadisticas();
    }
    irCartelera() {
        this.irSeccion('cartelera');
        this.vPelicula.renderizarCartelera();
    }
    irVentas() {
        this.irSeccion('ventas');
        this.vPelicula.obtenerSelectPeliculas();
        this.vVentas.actualizarEstadisticas();
    }
    irReportes() {
        this.irSeccion('reportes');
        this.vCartelera.obtenerSelectPeliculasReporte();
    }
    mostrarAlerta(msg, tipo, divId = 'alertGlobal') {
        const div = document.getElementById(divId);
        if (div) {
            div.innerHTML = `<div class="alert alert-${tipo}">${msg}</div>`;
            setTimeout(() => div.innerHTML = '', 3000);
        }
    }
    getVentas() {
        return this.vVentas.getVentas();
    }
}
