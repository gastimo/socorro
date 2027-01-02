/**
 * Ruido
 * Valores distorsionados con ruido, en los dos casos que fallaban. El reparto
 * celeste se desplaza según un "Vector" fijo con ruido: debe moverse cerca de
 * su lugar, sin alejarse. El grandor del actor amarillo define "ruidoVelocidad" 
 * sin "ruidoEscala": debe variar entre 60 y 61. El del actor rojo define las dos.
 */
export default (S) => {
    S.O.S.def({
        escalable : true,
        estilo    : {color: '#201a30'},
        celeste   : S.O.S.Reparto('EXPELENTE', 12, 12, 0.5, 0, 0, 40)
            .defMaxRecorrido(60)
            .defDesplazamiento(S.O.S.Variable(S.O.S.Vector(0.05, 0.05)).ruido(0.05, 0.1))
            .defEstilo({color: '#60d0ff', grandor: 14}),
        amarillo  : S.O.S.Actor(S.O.S.Vector(-250, 0), null, S.O.S.Estilo('#ffcc00', null, S.O.S.Variable(60).def({ruidoVelocidad: 0.05}))),
        rojo      : S.O.S.Actor(S.O.S.Vector(-250, 150), null, S.O.S.Estilo('#ff5040', null, S.O.S.Variable('ciclo', 20, 40, 3000).ruido(0.05, 30)))
    });
};
