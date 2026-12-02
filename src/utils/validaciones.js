export const nombreRegex = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ ]{2,50}$/;
export const matriculaRegex = /^\d{9}$/;
export const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,30}$/;

export function normalizarTexto(valor) {
    return (valor ?? "").toString().trim();
}

export function textoSeguro(valor) {
    const normalizado = normalizarTexto(valor).toLowerCase();

    return !normalizado.includes("<")
        && !normalizado.includes(">")
        && !normalizado.includes("drop table")
        && !normalizado.includes(" or ")
        && !normalizado.includes("--")
        && !normalizado.includes(";");
}

export function validarNombre(valor) {
    const limpio = normalizarTexto(valor);

    if (!limpio) {
        return "Este campo es obligatorio.";
    }

    if (!nombreRegex.test(limpio) || !textoSeguro(limpio)) {
        return "Solo se permiten letras y espacios (2 a 50 caracteres).";
    }

    return "";
}

export function validarApellidoMaterno(valor) {
    const limpio = normalizarTexto(valor);

    if (!limpio) {
        return "";
    }

    if (!nombreRegex.test(limpio) || !textoSeguro(limpio)) {
        return "Solo se permiten letras y espacios.";
    }

    return "";
}

export function validarMatricula(valor) {
    const limpio = normalizarTexto(valor);

    if (!limpio) {
        return "La matrícula es obligatoria.";
    }

    if (!matriculaRegex.test(limpio)) {
        return "La matrícula debe contener exactamente 9 dígitos.";
    }

    return "";
}

export function validarContrasena(valor) {
    const limpio = normalizarTexto(valor);

    if (!limpio) {
        return "La contraseña es obligatoria.";
    }

    if (!passwordRegex.test(limpio)) {
        return "Debe tener entre 8 y 30 caracteres, incluyendo mayúscula, minúscula y número.";
    }

    return "";
}

export function obtenerMensajeError(error, fallback = "No fue posible completar la solicitud.") {
    return error?.response?.data?.mensaje
        || error?.response?.data?.message
        || error?.message
        || fallback;
}
