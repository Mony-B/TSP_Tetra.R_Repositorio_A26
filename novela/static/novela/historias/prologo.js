/* global monogatari, guion, fondo, terminarNovela */
monogatari.script({
    Start: [
        fondo('campus_patio'),
        'centered Campus universitario — Siglo XXIII',
        ...guion([
            ['rafa','sorpresa','¿Es él?'],
            ['mony','burla','Pues espero, porque ya llevamos un buen rato aquí.'],
            ['rubi','seria','Ya, no hagan tanto ruido. Acércate, por favor.'],
            ['rey','duda','¿Y sí podemos confiar en esta persona?'],
            ['mony','normal','Rey, tampoco tenemos muchas opciones.'],
            ['rafa','pensando','Bueno, ¿quién le va a explicar?'],
            'Una cámara gira lentamente hacia el patio. Durante unos segundos, nadie habla.',
            ['rubi','normal','Somos Tetra.R. Algo tomó el control del campus. Los accesos dejaron de funcionar y los sistemas empezaron a cambiar por su cuenta.'],
            ['rey','serio','Le decimos el Kernel. No sabemos exactamente qué es ni por qué está haciendo esto.'],
            ['rafa','normal','Cada vez que intentamos averiguar algo, aparece otro bloqueo. Ya hasta perdimos la cuenta.'],
            ['mony','burla','Pero bueno, tampoco te queremos espantar apenas llegando.'],
            ['rubi','seria','Te estábamos esperando. Necesitamos tu ayuda para recuperar los cinco edificios.'],
            ['rey','normal','Los profesores todavía pueden enseñarnos. Si aprobamos las evaluaciones, recuperamos el acceso a cada edificio.'],
            ['rafa','pensando','¿Y si el Kernel se da cuenta de lo que estamos haciendo?'],
            ['mony','normal','Pues para eso vamos a hacer lo que se supone que hacemos aquí: estudiar.'],
            ['rubi','normal','Elige cualquier edificio. Escucha a los profesores, practica con los retos y aprueba sus exámenes. Nosotros vamos contigo.'],
            ['rey','serio','Cuando los cinco estén restaurados podremos entrar al núcleo. No antes.'],
            ['rafa','normal','¿Y después?'],
            ['mony','seria','Después veremos cómo quitamos esto de en medio.'],
            'Las luces del patio parpadean. La cámara deja de moverse.',
            ['rubi','seria','Tenemos que movernos. Ya.']
        ]),
        terminarNovela()
    ]
});
