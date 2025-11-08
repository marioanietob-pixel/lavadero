//nombre del lavadero
export const NombreLavadero = "lava autos abc";
//Estados de lavado 
export const EstadosLavado = ["En espera", "Lavando", "Aspirando", "Secando", "Finalizado"];
//Tipos de lavado (para el administrador)
export const TiposLavado = ["Basico", "Medio", "VIP", "Polichado", "Lavado tapiceria"];
//Estado Actual
export function getEstadoActual(): string {
    return "En espera";
}

    //Puntos    
export function getPuntosUsuario(): number {
    return 11;
}



console.log ("Nombre del lavadero:", NombreLavadero);
console.log ("Estado de su lavado:", getEstadoActual());
console.log ("Puntos:", getPuntosUsuario());


