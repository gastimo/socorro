/**
 * Velocidad compartida
 * Dos actores definidos con el mismo "Vector" de velocidad, bajo la influencia de
 * un corifeo. Al ser un único objeto, acumula la aceleración de los dos. En el
 * cuadro 100, el "Vector" se modifica desde afuera y ambos cambian de rumbo.
 */
export default (S) => {
    const _velocidad = S.O.S.Vector(1, 0.5);
    S.O.S.def({
        escalable : true,
        estilo    : {color: '#1a2a3a'},
        pareja    : S.O.S.Reparto('EXPELENTE', 3, 3, 1, 0).def({
            uno : S.O.S.Actor(S.O.S.Vector(0, 0), _velocidad),
            dos : S.O.S.Actor(S.O.S.Vector(40, 0), _velocidad)
        }).defEstilo({color: '#ffcc00', grandor: 12}),
        influjo   : S.O.S.Corifeo('EXPELENTE', 1, 50)
    });
    return {
        100 : () => _velocidad.y = -2
    };
};
