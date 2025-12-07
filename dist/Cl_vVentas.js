import Cl_mVentas from './Cl_mVentas.js';
export default class Cl_vVentas {
    constructor(cartelera, controlador) {
        this.ventas = [];
        this.cartelera = cartelera;
        this.controlador = controlador;
        this.inicializarEventos();
    }
    inicializarEventos() {
        const formVenta = document.getElementById('formVenta');
        if (formVenta) {
            formVenta.addEventListener('submit', (e) => {
                e.preventDefault();
                this.registrarVenta();
            });
        }
    }
    registrarVenta() {
        const cedula = parseInt(document.getElementById('ventaCedula').value);
        const codigoPelicula = document.getElementById('selectPelicula').value;
        const cantNiños = parseInt(document.getElementById('ventaNiños').value);
        const cantAdultos = parseInt(document.getElementById('ventaAdultos').value);
        if (!cedula || !codigoPelicula || cantNiños < 0 || cantAdultos < 0) {
            this.controlador.mostrarAlerta('⚠️ Completa todos los campos correctamente', 'error', 'alertVentas');
            return;
        }
        if (cantNiños === 0 && cantAdultos === 0) {
            this.controlador.mostrarAlerta('❌ Debe haber al menos 1 persona', 'error', 'alertVentas');
            return;
        }
        const nuevaVenta = new Cl_mVentas({
            id: null,
            creadoEl: null,
            alias: null,
            cedula,
            codigo: codigoPelicula,
            cantInfantil: cantNiños,
            cantAdulto: cantAdultos
        });
        if (nuevaVenta.ventaOk !== true) {
            this.controlador.mostrarAlerta('❌ Datos de venta inválidos', 'error', 'alertVentas');
            return;
        }
        this.ventas.push(nuevaVenta);
        this.controlador.mostrarAlerta('✅ Venta registrada exitosamente', 'success', 'alertVentas');
        document.getElementById('formVenta').reset();
        this.actualizarEstadisticas();
    }
    actualizarEstadisticas() {
        const venta = new Cl_mVentas({ id: null, creadoEl: null, alias: null, cedula: 0, codigo: '', cantInfantil: 0, cantAdulto: 0 });
        const { cantNinos, cantAdultos } = venta.cantidadNiñosAdultos(this.ventas);
        document.getElementById('statNiños').textContent = cantNinos.toString();
        document.getElementById('statAdultos').textContent = cantAdultos.toString();
        document.getElementById('statTotalPersonas').textContent = (cantNinos + cantAdultos).toString();
        document.getElementById('statTotalVentas').textContent = this.ventas.length.toString();
        this.renderizarVentas();
    }
    renderizarVentas() {
        const tabla = document.getElementById('tablaVentas');
        if (this.ventas.length === 0) {
            tabla.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #999;">No hay ventas registradas</td></tr>';
            return;
        }
        tabla.innerHTML = this.ventas.map((v, idx) => {
            const pelicula = this.cartelera.peliculas.find(p => p.codigo === v.codigo);
            const totalPersonas = v.cantInfantil + v.cantAdulto;
            const monto = (v.cantInfantil * ((pelicula === null || pelicula === void 0 ? void 0 : pelicula.precioInfantil) || 0)) + (v.cantAdulto * ((pelicula === null || pelicula === void 0 ? void 0 : pelicula.precioAdulto) || 0));
            return `
                <tr>
                    <td>${v.cedula}</td>
                    <td>${(pelicula === null || pelicula === void 0 ? void 0 : pelicula.nombre) || 'N/A'}</td>
                    <td>${v.cantInfantil}</td>
                    <td>${v.cantAdulto}</td>
                    <td>${totalPersonas}</td>
                    <td>$${monto.toFixed(2)}</td>
                </tr>
            `;
        }).join('');
    }
    getVentas() {
        return this.ventas;
    }
}
