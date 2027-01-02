/**
 * Reparto en vivo
 * Cambios sobre una escena en marcha: se añaden repartos uno dentro del otro, de
 * afuera hacia adentro, y luego se define dentro de otro un reparto que ya tiene
 * actores en escena. Esos actores deben continuar donde estaban.
 * La función retorna las acciones a ejecutar, según el número de cuadro.
 */
export default (S) => {
    const _mayor = S.O.S.Reparto('EXPELENTE', 5, 5, 1, 12).defEstilo({color: '#e8e8e0', grandor: 12});
    const _menor = S.O.S.Reparto('EXPELENTE', 3, 3, 1, 2).defEstilo({color: '#40c0b0', grandor: 8});
    const _veloz = S.O.S.Reparto('EXPELENTE', 3, 3, 2, 3).defEstilo({color: '#ff5040', grandor: 8});
    S.O.S.def({escalable: true, estilo: {color: '#202030'}, mayor: _mayor, veloz: _veloz});
    return {
        20  : () => _mayor.def({menor: _menor}),
        30  : () => _menor.def({minimo: S.O.S.Reparto('EXPELENTE', 2, 2, 1, 0)}),
        60  : () => _mayor.def({cantidad: 8}),
        100 : () => S.O.S.def({otro: S.O.S.Reparto('EXPELENTE', 2, 2, 1, 5).def({veloz: _veloz})})
    };
};
