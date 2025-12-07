import Cl_mCartelera from './Cl_mCartelera.js';
import Cl_mVentas from './Cl_mVentas.js';
import Cl_Controlador from './Cl_Controlador.js';

export default class Cl_vVentas {
    private cartelera: Cl_mCartelera;
    private ventas: Cl_mVentas[] = [];
    private controlador: Cl_Controlador;

    constructor(cartelera: Cl_mCartelera, controlador: Cl_Controlador) {
        this.cartelera = cartelera;
        this.controlador = controlador;
        this.inicializarEventos();
    }

    private inicializarEventos(): void {
        const formVenta = document.getElementById('formVenta') as HTMLFormElement;
        if (formVenta) {
            formVenta.addEventListener('submit', (e) => {
                e.preventDefault();
                this.registrarVenta();
            });
        }
    }

    private registrarVenta(): void {
        const cedula = parseInt((document.getElementById('ventaCedula') as HTMLInputElement).value);
        const codigoPelicula = (document.getElementById('selectPelicula') as HTMLSelectElement).value;
        const cantNiños = parseInt((document.getElementById('ventaNiños') as HTMLInputElement).value);
        const cantAdultos = parseInt((document.getElementById('ventaAdultos') as HTMLInputElement).value);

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
        (document.getElementById('formVenta') as HTMLFormElement).reset();
        this.actualizarEstadisticas();
    }

    actualizarEstadisticas(): void {
        const venta = new Cl_mVentas({ id: null, creadoEl: null, alias: null, cedula: 0, codigo: '', cantInfantil: 0, cantAdulto: 0 });
        const { cantNinos, cantAdultos } = venta.cantidadNiñosAdultos(this.ventas);

        (document.getElementById('statNiños') as HTMLElement).textContent = cantNinos.toString();
        (document.getElementById('statAdultos') as HTMLElement).textContent = cantAdultos.toString();
        (document.getElementById('statTotalPersonas') as HTMLElement).textContent = (cantNinos + cantAdultos).toString();
        (document.getElementById('statTotalVentas') as HTMLElement).textContent = this.ventas.length.toString();

        this.renderizarVentas();
    }

    renderizarVentas(): void {
        const tabla = document.getElementById('tablaVentas') as HTMLTableSectionElement;

        if (this.ventas.length === 0) {
            tabla.innerHTML = '<tr><td colspan="6" style="text-align: center; color: #999;">No hay ventas registradas</td></tr>';
            return;
        }

        tabla.innerHTML = this.ventas.map((v, idx) => {
            const pelicula = this.cartelera.peliculas.find(p => p.codigo === v.codigo);
            const totalPersonas = v.cantInfantil + v.cantAdulto;
            const monto = (v.cantInfantil * (pelicula?.precioInfantil || 0)) + (v.cantAdulto * (pelicula?.precioAdulto || 0));

            return `
                <tr>
                    <td>${v.cedula}</td>
                    <td>${pelicula?.nombre || 'N/A'}</td>
                    <td>${v.cantInfantil}</td>
                    <td>${v.cantAdulto}</td>
                    <td>${totalPersonas}</td>
                    <td>$${monto.toFixed(2)}</td>
                </tr>
            `;
        }).join('');
    }

    getVentas(): Cl_mVentas[] {
        return this.ventas;
    }
}
