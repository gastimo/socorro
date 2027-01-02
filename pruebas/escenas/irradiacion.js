/**
 * Irradiación
 * Copia fija de la escena de "enseres". Los actores salen del
 * centro hacia afuera, repartidos en 24 puestos.
 */
export default (S) => {
    S.O.S.def({
        escalable : true,
        estilo    : {color: '#1A1B41'},
        rombos    : S.O.S.Reparto('EXPELENTE', 360, 24, 2.4, 2)
            .defRepresentador('romboide')
            .defMaxRecorrido(980)
            .defRotacion(S.O.S.Variable('ciclo', -0.6, 0.6, 9000))
            .defEstilo({
                color   : S.O.S.Variable('dist', 0, 980, 'cadete'),
                grandor : S.O.S.Variable('dist', 0, 980, 3, 64)
            })
    });
};
