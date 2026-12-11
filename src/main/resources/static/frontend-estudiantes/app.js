
const API_URL = "/api/estudiantes";

const formulario = document.getElementById("formEstudiante");
const tabla = document.getElementById("tablaEstudiantes");
const mensaje = document.getElementById("mensaje");
const btnListar = document.getElementById("btnListar");

// CONSULTAR ESTUDIANTES
async function listarEstudiantes() {
    try {
        const respuesta = await fetch(API_URL);

        if (!respuesta.ok) {
            throw new Error("No se pudieron consultar los estudiantes");
        }

        const estudiantes = await respuesta.json();

        tabla.replaceChildren();

        estudiantes.forEach(estudiante => {
            const fila = document.createElement("tr");

            [
                estudiante.id,
                estudiante.nombres,
                estudiante.apellidos,
                estudiante.correo,
                estudiante.carrera
            ].forEach(valor => {
                const celda = document.createElement("td");
                celda.textContent = valor ?? "";
                fila.appendChild(celda);
            });

            // COLUMNA DE ACCIONES
            const celdaAcciones = document.createElement("td");

            const btnEditar = document.createElement("button");
            btnEditar.textContent = "Editar";
            btnEditar.style.marginRight = "8px";

            btnEditar.addEventListener("click", () => {
                editarEstudiante(estudiante);
            });

            const btnEliminar = document.createElement("button");
            btnEliminar.textContent = "Eliminar";
            btnEliminar.style.backgroundColor = "#dc2626";

            btnEliminar.addEventListener("click", () => {
                eliminarEstudiante(estudiante.id);
            });

            celdaAcciones.appendChild(btnEditar);
            celdaAcciones.appendChild(btnEliminar);

            fila.appendChild(celdaAcciones);
            tabla.appendChild(fila);
        });

        mensaje.textContent = estudiantes.length === 0
            ? "No hay estudiantes registrados."
            : "";

    } catch (error) {
        mensaje.textContent = "Error al consultar: " + error.message;
    }
}

// REGISTRAR ESTUDIANTE
formulario.addEventListener("submit", async function(evento) {
    evento.preventDefault();

    const estudiante = {
        nombres: document.getElementById("nombres").value.trim(),
        apellidos: document.getElementById("apellidos").value.trim(),
        correo: document.getElementById("correo").value.trim(),
        carrera: document.getElementById("carrera").value.trim()
    };

    try {
        const respuesta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(estudiante)
        });

        if (!respuesta.ok) {
            throw new Error("No se pudo registrar el estudiante");
        }

        const registrado = await respuesta.json();

        mensaje.textContent =
            "Estudiante registrado correctamente. ID: " + registrado.id;

        formulario.reset();

        await listarEstudiantes();

    } catch (error) {
        mensaje.textContent = "Error al registrar: " + error.message;
    }
});

// ACTUALIZAR ESTUDIANTE
async function editarEstudiante(estudiante) {

    const nombres = prompt("Ingrese los nuevos nombres:", estudiante.nombres);
    if (nombres === null) return;

    const apellidos = prompt("Ingrese los nuevos apellidos:", estudiante.apellidos);
    if (apellidos === null) return;

    const correo = prompt("Ingrese el nuevo correo:", estudiante.correo);
    if (correo === null) return;

    const carrera = prompt("Ingrese la nueva carrera:", estudiante.carrera);
    if (carrera === null) return;

    const datos = {
        nombres: nombres.trim(),
        apellidos: apellidos.trim(),
        correo: correo.trim(),
        carrera: carrera.trim()
    };

    if (Object.values(datos).some(valor => valor === "")) {
        mensaje.textContent = "Todos los campos son obligatorios.";
        return;
    }

    try {
        const respuesta = await fetch(`${API_URL}/${estudiante.id}`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(datos)
        });

        if (!respuesta.ok) {
            throw new Error("No se pudo actualizar el estudiante");
        }

        mensaje.textContent = "Estudiante actualizado correctamente.";

        await listarEstudiantes();

    } catch (error) {
        mensaje.textContent = "Error al actualizar: " + error.message;
    }
}

// ELIMINAR ESTUDIANTE
async function eliminarEstudiante(id) {

    const confirmar = confirm(
        "¿Estás seguro de eliminar al estudiante con ID " + id + "?"
    );

    if (!confirmar) return;

    try {
        const respuesta = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!respuesta.ok) {
            throw new Error("No se pudo eliminar el estudiante");
        }

        mensaje.textContent = "Estudiante eliminado correctamente.";

        await listarEstudiantes();

    } catch (error) {
        mensaje.textContent = "Error al eliminar: " + error.message;
    }
}

// BOTÓN CONSULTAR
btnListar.addEventListener("click", listarEstudiantes);

// CARGAR LISTA AL ABRIR LA PÁGINA
listarEstudiantes();

