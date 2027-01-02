/**
 * Influjo
 * Copia fija de la escena de "enseres". Un "Corifeo" atrae y otro
 * aleja a los actores del reparto "corriente".
 */
export default (S) => {
    S.O.S.def({
        escalable : true,
        estilo    : {color: '#12303a'},
        atraccion : S.O.S.Corifeo('EXPELENTE', 0, 55, 0, 260)
            .defRepresentador('ninguno')
            .defRotacion(S.O.S.Variable('lapso', 0, 2 * Math.PI, 14000)),
        rechazo   : S.O.S.Corifeo('EXPELENTE', 0, -25, 0, 200)
            .defRepresentador('ninguno')
            .defRotacion(S.O.S.Variable('lapso', 2 * Math.PI, 0, 23000)),
        corriente : S.O.S.Reparto('EXPELENTE', 120, 16, 2, 3, 0, 30)
            .defRepresentador('circularia')
            .defMaxDuracion(7000)
            .defEstilo({
                color       : S.O.S.Variable('recorrido', 0, 1200, 'flamingo'),
                grandor     : S.O.S.Variable('perlin', 4, 34, 0.01),
                color$trazo : '#1f5a63'
            })
    });
};
