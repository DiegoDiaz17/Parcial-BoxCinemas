import Cl_mVentas from './Cl_mVentas.js';
export default class Cl_vCartelera {
    constructor(cartelera, controlador) {
        this.cartelera = cartelera;
        this.controlador = controlador;
        this.inicializarEventos();
    }
    inicializarEventos() {
        const btnPeliculasCedula = document.getElementById('btnPeliculasCedula');
        const btnAsistentesPelicula = document.getElementById('btnAsistentesPelicula');
        const btnMontoVendidoPelicula = document.getElementById('btnMontoVendidoPelicula');
        btnPeliculasCedula === null || btnPeliculasCedula === void 0 ? void 0 : btnPeliculasCedula.addEventListener('click', () => this.reportePeliculasCedula());
        btnAsistentesPelicula === null || btnAsistentesPelicula === void 0 ? void 0 : btnAsistentesPelicula.addEventListener('click', () => this.reporteAsistentesPelicula());
        btnMontoVendidoPelicula === null || btnMontoVendidoPelicula === void 0 ? void 0 : btnMontoVendidoPelicula.addEventListener('click', () => this.reporteMontoVendidoPelicula());
    }
    reportePeliculasCedula() {
        const cedula = parseInt(document.getElementById('buscarCedula').value);
        if (!cedula || cedula <= 1000000) {
            this.controlador.mostrarAlerta('⚠️ Ingresa una cédula válida', 'error', 'alertReportes');
            return;
        }
        const venta = new Cl_mVentas({ id: null, creadoEl: null, alias: null, cedula: 0, codigo: '', cantInfantil: 0, cantAdulto: 0 });
        const resultado = venta.peliculasDeCedula({ cedula, ventas: this.controlador.getVentas(), cartelera: this.cartelera });
        const tabla = document.getElementById('tablaReportePeliculas');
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
    reporteAsistentesPelicula() {
        const codigo = document.getElementById('buscarPelicula').value;
        if (!codigo) {
            this.controlador.mostrarAlerta('⚠️ Selecciona una película', 'error', 'alertReportes');
            return;
        }
        const venta = new Cl_mVentas({ id: null, creadoEl: null, alias: null, cedula: 0, codigo: '', cantInfantil: 0, cantAdulto: 0 });
        const resultado = venta.informacionAsistentes({ codigo, ventas: this.controlador.getVentas(), cartelera: this.cartelera });
        const tabla = document.getElementById('tablaReporteAsistentes');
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
    reporteMontoVendidoPelicula() {
        var _a;
        const codigo = document.getElementById('buscarPeliculaMonto').value;
        if (!codigo) {
            this.controlador.mostrarAlerta('⚠️ Selecciona una película', 'error', 'alertReportes');
            return;
        }
        const venta = new Cl_mVentas({ id: null, creadoEl: null, alias: null, cedula: 0, codigo: '', cantInfantil: 0, cantAdulto: 0 });
        const montoTotal = venta.vendidoPelicula({ codigo, ventas: this.controlador.getVentas(), cartelera: this.cartelera });
        const tabla = document.getElementById('tablaReporteMonto');
        tabla.innerHTML = `
            <tr>
                <td>${((_a = this.cartelera.peliculas.find(p => p.codigo === codigo)) === null || _a === void 0 ? void 0 : _a.nombre) || codigo}</td>
                <td>$${montoTotal.toFixed(2)}</td>
            </tr>
        `;
    }
    obtenerSelectPeliculasReporte() {
        const select = document.getElementById('buscarPelicula');
        const selectMonto = document.getElementById('buscarPeliculaMonto');
        const listado = this.cartelera.listado();
        select.innerHTML = '<option value="">-- Selecciona una película --</option>' +
            listado.map(p => `<option value="${p.codigo}">${p.nombre}</option>`).join('');
        if (selectMonto) {
            selectMonto.innerHTML = '<option value="">-- Selecciona una película --</option>' +
                listado.map(p => `<option value="${p.codigo}">${p.nombre}</option>`).join('');
        }
    }
}
