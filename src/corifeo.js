/*
 * =============================================================================
 * 
 *                         M Ó D U L O    C O R I F E O
 * 
 * =============================================================================
 */
import CONFIG from './config';
import Reparto from './reparto';


/**
 * Corifeo
 * Un "Corifeo" es un caso particular de "Reparto" con un único "Actor", es
 * decir es un objeto "Reparto" donde la cantidad de actores es igual a uno. 
 * En la tragedia griega, el "Corifeo" es quien encabeza el coro y lo guía.
 * Dentro de este paquete, el "Corifeo" es encarnado por su único "Actor" a
 * quien se lo denomina "Influenciador", ya que es capaz de alterar las
 * trayectorias de los restantes actores del "Reparto". Para conseguir este 
 * objetivo, el "Corifeo" incorpora el argumento "influencia" que indica la
 * fuerza de atracción o repulsión ejercida por el "Influenciador":
 * 
 * - INFLUENCIA > 0: es la magnitud de la fuerza con la que atrae a los otros "Actores".
 * - INFLUENCIA < 0: es la magnitud de la fuerza con la que aleja a los otros "Actores".
 *  
 * Por otro lado, al haber un único "Actor" ("Influenciador"), el valor del 
 * argumento "intervalo" del "Reparto" no es utilizado en absoluto, ya que el
 * "Influenciador" es creado la primera vez que el "Corifeo" es actualizado.
 * 
 * EL SÉQUITO DEL CORIFEO
 * Un "Corifeo" puede contener "Repartos". Como cualquier "Subreparto", tienen por cabeza 
 * al "Actor" del "Reparto" superior, que en este caso es el "Influenciador", y se desplazan 
 * con él. Son su séquito: lo acompañan, pero la influencia la ejerce únicamente él, y sólo
 * sobre los "Repartos" que están a su mismo nivel (su séquito no la recibe). Si dentro del 
 * séquito hay otro "Corifeo", éste influye sobre los "Repartos" que acompañan al mismo 
 * "Influenciador" que él. Las influencias de ambos son independientes.
 * 
 * NOTA: no se debe definir un "Actor" directamente dentro de un "Corifeo". Ocuparía el 
 * único lugar disponible (cantidad=1), de modo que el "Influenciador" no sería creado y el 
 * "Corifeo" no ejercería ninguna influencia.
 */
function Corifeo(S, coreografia, intensidad, influencia, desvío, separacion) {
    const _COR = Reparto(S, coreografia, 
                            1,            // cantidad   => 1 único actor ("influeciador") 
                            1,            // puestos    => 1 única posición de salida para el "influenciador"
                            intensidad,   // intensidad => Valor escalar que representa la magnitud de la velocidad
                            0,            // intervalo  => Como cantidad=1, no se requiere intervalo
                            desvío,       // desvío     => Ángulo de desvío en la dirección preestablecida por la coreo
                            separacion);  // separación => Distancia que separa al puesto de partida de la posición origen
    const _DES = S.O.S.desglose(_COR);

    // Definición inicial de la "influencia" del "Corifeo"
    // (este valor es recalculado en cada iteración del ciclo)
    let _definicion = {};
    _definicion[CONFIG.RPT_INFLUENCIA] = influencia ?? 0;
    _COR.def(_definicion);

    // Se marca al "Reparto" (ahora "Corifeo") como la entidad generadora del "Influenciador"
    _COR[CONFIG.COR_INFLUENCIADOR] = true;
    
    /**
     * exportar
     * Redefinición del método "exportar" del "Desglose". Omite los atributos cuyo
     * valor es fijo en todo "Corifeo" ("cantidad", "puestos" e "intervalo").
     * De esta forma, al importar la definición, se la reconoce como "Corifeo".
     */
    _COR.exportar = (indentacion = "") => {
        return _DES.exportar(indentacion, [CONFIG.RPT_CANTIDAD, CONFIG.RPT_PUESTOS, CONFIG.RPT_INTERVALO]);
    };
    
    return _COR;
}

export default Corifeo;