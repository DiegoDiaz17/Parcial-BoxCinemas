import Cl_mCartelera from './Cl_mCartelera.js';
import Cl_mVentas from './Cl_mVentas.js';
import Cl_vPelicula from './Cl_vPelicula.js';
import Cl_vVentas from './Cl_vVentas.js';
import Cl_vCartelera from './Cl_vCartelera.js';

export default class Cl_Controlador {
    public cartelera: Cl_mCartelera;
    public vPelicula: Cl_vPelicula;
    public vVentas: Cl_vVentas;
    public vCartelera: Cl_vCartelera;

    constructor() {
        this.cartelera = new Cl_mCartelera();
        this.vPelicula = new Cl_vPelicula(this.cartelera, this);
        this.vVentas = new Cl_vVentas(this.cartelera, this);
        this.vCartelera = new Cl_vCartelera(this.cartelera, this);
        
        this.inicializarDatos();
        this.irSeccion('dashboard');
    }

    private inicializarDatos(): void {
        // Agregar películas de demo
        this.cartelera.agregarPelicula({
            id: null,
            creadoEl: null,
            alias: null,
            codigo: 'AVG001',
            nombre: 'Avengers: Endgame',
            precioInfantil: 8.50,
            precioAdulto: 12.00
        } as any);

        this.cartelera.agregarPelicula({
            id: null,
            creadoEl: null,
            alias: null,
            codigo: 'SP001',
            nombre: 'Spider-Man: No Way Home',
            precioInfantil: 9.00,
            precioAdulto: 13.00
        } as any);

        this.vPelicula.renderizarCartelera();
        this.vPelicula.obtenerSelectPeliculas();
        this.vCartelera.obtenerSelectPeliculasReporte();
    }

    private irSeccion(seccionId: string): void {
        document.querySelectorAll('.section').forEach(s => s.classList.remove('active'));
        document.getElementById(seccionId)?.classList.add('active');
    }

    irDashboard(): void {
        this.irSeccion('dashboard');
        this.vVentas.actualizarEstadisticas();
    }

    irCartelera(): void {
        this.irSeccion('cartelera');
        this.vPelicula.renderizarCartelera();
    }

    irVentas(): void {
        this.irSeccion('ventas');
        this.vPelicula.obtenerSelectPeliculas();
        this.vVentas.actualizarEstadisticas();
    }

    irReportes(): void {
        this.irSeccion('reportes');
        this.vCartelera.obtenerSelectPeliculasReporte();
    }

    mostrarAlerta(msg: string, tipo: string, divId = 'alertGlobal'): void {
        const div = document.getElementById(divId);
        if (div) {
            div.innerHTML = `<div class="alert alert-${tipo}">${msg}</div>`;
            setTimeout(() => div.innerHTML = '', 3000);
        }
    }

    getVentas(): Cl_mVentas[] {
        return this.vVentas.getVentas();
    }
}
