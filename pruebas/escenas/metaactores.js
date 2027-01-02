/**
 * Metaactores
 * Actores definidos dentro de subrepartos: uno en el segundo nivel, otro en el
 * tercero y un tercero que tiene su propio reparto. Cada copia de los subrepartos
 * debe incluirlos, también cuando los actores de arriba salen y vuelven a entrar.
 * El actor "suelto", que está en la escena, se representa antes que los repartos.
 */
export default (S) => {
    S.O.S.def({
        escalable : true,
        estilo    : {color: '#102030'},
        nivel1    : S.O.S.Reparto('EXPELENTE', 5, 5, 1, 20).def({
            estilo : {color: 120, grandor: 9},
            nivel2 : S.O.S.Reparto('EXPELENTE', 4, 4, 0.6, 5).def({
                estilo : {color: 200, grandor: 5},
                rojo   : S.O.S.Actor(S.O.S.Vector(0, 0), S.O.S.Vector(0, 0.2), S.O.S.Estilo('#ff3030', null, 16)),
                solar  : S.O.S.Actor(S.O.S.Vector(40, 0), S.O.S.Vector(0.1, 0), S.O.S.Estilo('#ffcc00', null, 12)).def({
                    lunas : S.O.S.Reparto('EXPELENTE', 2, 2, 0.1, 0, 0, 15)
                }),
                nivel3 : S.O.S.Reparto('EXPELENTE', 2, 2, 0.4, 0).def({
                    verde : S.O.S.Actor(S.O.S.Vector(0, 10), S.O.S.Vector(0.2, 0), S.O.S.Estilo('#40ff40', null, 7))
                })
            })
        }).defMaxRecorrido(150),
        influjo   : S.O.S.Corifeo('EXPELENTE', 1, 30),
        suelto    : S.O.S.Actor(S.O.S.Vector(-20, 30), S.O.S.Vector(0.3, 0), S.O.S.Estilo('#8888ff', null, 30))
    });
};
