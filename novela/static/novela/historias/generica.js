/* global monogatari, guion, fondo, terminarNovela, NOVELA */
// Transición provisional hasta integrar el guion completo de cada materia.
monogatari.script({
    Start: [
        fondo(NOVELA.slug + '_1'),
        ...guion([
            ['rubi','normal','Llegamos. Aquí también necesitamos recuperar el acceso.'],
            [NOVELA.profesor,'normal','Pasen, muchachos. Trabajen con calma y revisen bien sus respuestas.'],
            ['rafa','pensando','¿Podemos empezar con los retos?'],
            [NOVELA.profesor,'normal','Sí. Practiquen los conceptos y preparen su examen.'],
            ['mony','normal','Va, aquí seguimos contigo.']
        ]),
        terminarNovela()
    ]
});
