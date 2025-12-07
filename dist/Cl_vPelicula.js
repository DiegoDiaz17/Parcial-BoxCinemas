export default class Cl_vPelicula {
    constructor(cartelera, controlador) {
        this.cartelera = cartelera;
        this.controlador = controlador;
        this.inicializarEventos();
    }
    inicializarEventos() {
        const formAgregarPelicula = document.getElementById('formAgregarPelicula');
        if (formAgregarPelicula) {
            formAgregarPelicula.addEventListener('submit', (e) => {
                e.preventDefault();
                this.agregarPelicula();
            });
        }
    }
    agregarPelicula() {
        const codigo = document.getElementById('peliculaCodigo').value;
        const nombre = document.getElementById('peliculaNombre').value;
        const precioInfantil = parseFloat(document.getElementById('peliculaPrecioInf').value);
        const precioAdulto = parseFloat(document.getElementById('peliculaPrecioAd').value);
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
        this.cartelera.agregarPelicula(nuevaPelicula);
        this.controlador.mostrarAlerta('✅ Película agregada exitosamente', 'success', 'alertCartelera');
        document.getElementById('formAgregarPelicula').reset();
        this.renderizarCartelera();
    }
    renderizarCartelera() {
        const tabla = document.getElementById('tablaCartelera');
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
    obtenerSelectPeliculas() {
        const select = document.getElementById('selectPelicula');
        const listado = this.cartelera.listado();
        select.innerHTML = '<option value="">-- Selecciona una película --</option>' +
            listado.map(p => `<option value="${p.codigo}">${p.nombre} (${p.codigo})</option>`).join('');
    }
}
