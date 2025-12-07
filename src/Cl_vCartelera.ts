import Cl_mCartelera from './Cl_mCartelera.js';
import Cl_mVentas from './Cl_mVentas.js';
import Cl_Controlador from './Cl_Controlador.js';

export default class Cl_vCartelera {
    private cartelera: Cl_mCartelera;
    private controlador: Cl_Controlador;

    constructor(cartelera: Cl_mCartelera, controlador: Cl_Controlador) {
        this.cartelera = cartelera;
        this.controlador = controlador;
        this.inicializarEventos();
    }

    private inicializarEventos(): void {
        const btnPeliculasCedula = document.getElementById('btnPeliculasCedula');
        const btnAsistentesPelicula = document.getElementById('btnAsistentesPelicula');
        const btnMontoVendidoPelicula = document.getElementById('btnMontoVendidoPelicula');

        btnPeliculasCedula?.addEventListener('click', () => this.reportePeliculasCedula());
        btnAsistentesPelicula?.addEventListener('click', () => this.reporteAsistentesPelicula());
        btnMontoVendidoPelicula?.addEventListener('click', () => this.reporteMontoVendidoPelicula());
    }

    private reportePeliculasCedula(): void {
        const cedula = parseInt((document.getElementById('buscarCedula') as HTMLInputElement).value);

        if (!cedula || cedula <= 1000000) {
            this.controlador.mostrarAlerta('⚠️ Ingresa una cédula válida', 'error', 'alertReportes');
            return;
        }

        const venta = new Cl_mVentas({ id: null, creadoEl: null, alias: null, cedula: 0, codigo: '', cantInfantil: 0, cantAdulto: 0 });
        const resultado = venta.peliculasDeCedula({ cedula, ventas: this.controlador.getVentas(), cartelera: this.cartelera });

        const tabla = document.getElementById('tablaReportePeliculas') as HTMLTableSectionElement;

        if (resultado.length === 0) {
            tabla.innerHTML = '<tr><td colspan="5" style="text-align: center; color: #999;">No hay películas para esta cédula</td></tr>';
            return;
        }

        tabla.innerHTML = resultado.map(r => `
            <tr>
                <td>${r.codigo}</td>
                <td>${r.nombre}</td>
                <td>${r.cantNiños}</td>
                <td>${r.cantAdultos}</td>
                <td>$${r.montoPagado.toFixed(2)}</td>
            </tr>
        `).join('');
    }

    private reporteAsistentesPelicula(): void {
        const codigo = (document.getElementById('buscarPelicula') as HTMLSelectElement).value;

        if (!codigo) {
            this.controlador.mostrarAlerta('⚠️ Selecciona una película', 'error', 'alertReportes');
            return;
        }

        const venta = new Cl_mVentas({ id: null, creadoEl: null, alias: null, cedula: 0, codigo: '', cantInfantil: 0, cantAdulto: 0 });
        const resultado = venta.informacionAsistentes({ codigo, ventas: this.controlador.getVentas(), cartelera: this.cartelera });

        const tabla = document.getElementById('tablaReporteAsistentes') as HTMLTableSectionElement;

        if (resultado.length === 0) {
            tabla.innerHTML = '<tr><td colspan="3" style="text-align: center; color: #999;">No hay asistentes para esta película</td></tr>';
            return;
        }

        tabla.innerHTML = resultado.map(r => `
            <tr>
                <td>${r.cedulaPagador}</td>
                <td>${r.cantPersonas}</td>
                <td>$${r.totalPagado.toFixed(2)}</td>
            </tr>
        `).join('');
    }

    private reporteMontoVendidoPelicula(): void {
        const codigo = (document.getElementById('buscarPeliculaMonto') as HTMLSelectElement).value;

        if (!codigo) {
            this.controlador.mostrarAlerta('⚠️ Selecciona una película', 'error', 'alertReportes');
            return;
        }

        const venta = new Cl_mVentas({ id: null, creadoEl: null, alias: null, cedula: 0, codigo: '', cantInfantil: 0, cantAdulto: 0 });
        const montoTotal = venta.vendidoPelicula({ codigo, ventas: this.controlador.getVentas(), cartelera: this.cartelera });

        const tabla = document.getElementById('tablaReporteMonto') as HTMLTableSectionElement;

        tabla.innerHTML = `
            <tr>
                <td>${(this.cartelera.peliculas.find(p => p.codigo === codigo)?.nombre) || codigo}</td>
                <td>$${montoTotal.toFixed(2)}</td>
            </tr>
        `;
    }

    obtenerSelectPeliculasReporte(): void {
        const select = document.getElementById('buscarPelicula') as HTMLSelectElement;
        const selectMonto = document.getElementById('buscarPeliculaMonto') as HTMLSelectElement;
        const listado = this.cartelera.listado();

        select.innerHTML = '<option value="">-- Selecciona una película --</option>' +
            listado.map(p => `<option value="${p.codigo}">${p.nombre}</option>`).join('');

        if (selectMonto) {
            selectMonto.innerHTML = '<option value="">-- Selecciona una película --</option>' +
                listado.map(p => `<option value="${p.codigo}">${p.nombre}</option>`).join('');
        }
    }
}
