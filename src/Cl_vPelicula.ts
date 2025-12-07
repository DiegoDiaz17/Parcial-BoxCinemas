import Cl_mCartelera from './Cl_mCartelera.js';
import Cl_Controlador from './Cl_Controlador.js';

export default class Cl_vPelicula {
    private cartelera: Cl_mCartelera;
    private controlador: Cl_Controlador;

    constructor(cartelera: Cl_mCartelera, controlador: Cl_Controlador) {
        this.cartelera = cartelera;
        this.controlador = controlador;
        this.inicializarEventos();
    }

    private inicializarEventos(): void {
        const formAgregarPelicula = document.getElementById('formAgregarPelicula') as HTMLFormElement;
        if (formAgregarPelicula) {
            formAgregarPelicula.addEventListener('submit', (e) => {
                e.preventDefault();
                this.agregarPelicula();
            });
        }
    }

    private agregarPelicula(): void {
        const codigo = (document.getElementById('peliculaCodigo') as HTMLInputElement).value;
        const nombre = (document.getElementById('peliculaNombre') as HTMLInputElement).value;
        const precioInfantil = parseFloat((document.getElementById('peliculaPrecioInf') as HTMLInputElement).value);
        const precioAdulto = parseFloat((document.getElementById('peliculaPrecioAd') as HTMLInputElement).value);

        if (!codigo || !nombre || !precioInfantil || !precioAdulto) {
            this.controlador.mostrarAlerta('⚠️ Completa todos los campos', 'error', 'alertCartelera');
            return;
        }

        const pelicula = this.cartelera.peliculas.find(p => p.codigo.toUpperCase() === codigo.toUpperCase());
        if (pelicula) {
            this.controlador.mostrarAlerta('❌ La película ya existe', 'error', 'alertCartelera');
            return;
        }

        const nuevaPelicula = {
            id: null,
            creadoEl: null,
            alias: null,
            codigo,
            nombre,
            precioInfantil,
            precioAdulto
        };

        this.cartelera.agregarPelicula(nuevaPelicula as any);
        this.controlador.mostrarAlerta('✅ Película agregada exitosamente', 'success', 'alertCartelera');
        (document.getElementById('formAgregarPelicula') as HTMLFormElement).reset();
        this.renderizarCartelera();
    }

    renderizarCartelera(): void {
        const tabla = document.getElementById('tablaCartelera') as HTMLTableSectionElement;
        const listado = this.cartelera.listado();

        if (listado.length === 0) {
            tabla.innerHTML = '<tr><td colspan="4" style="text-align: center; color: #999;">No hay películas en cartelera</td></tr>';
            return;
        }

        tabla.innerHTML = listado.map(p => `
            <tr>
                <td><strong>${p.codigo}</strong></td>
                <td>${p.nombre}</td>
                <td>$${p.precioInfantil.toFixed(2)}</td>
                <td>$${p.precioAdulto.toFixed(2)}</td>
            </tr>
        `).join('');
    }

    obtenerSelectPeliculas(): void {
        const select = document.getElementById('selectPelicula') as HTMLSelectElement;
        const listado = this.cartelera.listado();

        select.innerHTML = '<option value="">-- Selecciona una película --</option>' +
            listado.map(p => `<option value="${p.codigo}">${p.nombre} (${p.codigo})</option>`).join('');
    }
}
