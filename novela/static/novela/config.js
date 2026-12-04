/* global monogatari, NOVELA */
// Configuración de Monogatari para Re:Code.
// Los datos de la página (urls de la API, etc.) vienen en window.NOVELA,
// que define el template novela/novela.html.

monogatari.settings({
	'Name': 'ReCode',
	'Version': '0.1.0',
	'Label': 'Start',
	'Slots': 3,
	'MultiLanguage': false,
	'LanguageSelectionScreen': false,
	'Language': 'Español',
	// Sin menú principal: la novela empieza directo al entrar a la materia.
	'ShowMainScreen': false,
	// No hay imágenes todavía; cuando agreguen, se puede activar.
	'Preload': false,
	'AutoSave': 0,
	// Django sirve los archivos, no hace falta el service worker de Monogatari.
	'ServiceWorkers': false,
	'AspectRatio': '16:9',
	'ForceAspectRatio': 'None',
	'TypeAnimation': true,
	'InstantText': true,
	'NVLTypeAnimation': true,
	'NarratorTypeAnimation': true,
	'CenteredTypeAnimation': true,
	'Orientation': 'any',
	'Skip': 0,
	// Las imágenes/sonidos irían en novela/static/novela/assets/<tipo>/
	'AssetsPath': {
		'root': NOVELA.assets,
		'characters': 'characters',
		'icons': 'icons',
		'images': 'images',
		'music': 'music',
		'scenes': 'scenes',
		'sounds': 'sounds',
		'ui': 'ui',
		'videos': 'videos',
		'voices': 'voices',
		'gallery': 'gallery'
	},
	'Storage': {
		'Adapter': 'LocalStorage',
		'Store': 'ReCode-novela-' + NOVELA.slug,
		'Endpoint': ''
	},
	'AllowRollback': false,
	'ExperimentalFeatures': false,
	'Screenshots': false
});

monogatari.preferences({
	'Language': 'Español',
	'Volume': { 'Music': 1, 'Voice': 1, 'Sound': 1, 'Video': 1 },
	'TextSpeed': 20,
	'AutoPlaySpeed': 5
});

monogatari.storage({
	player: { name: '' }
});

// Los retratos son cuadrados, no sprites de cuerpo completo.
const reparto = {
    rafa: ['Rafa', '#7bd7ff'],
    rubi: ['Rubí', '#f19ec4'],
    rey: ['Rey', '#f2cc81'],
    mony: ['Mony', '#e3b3ff'],
    vanessa: ['Vanessa', '#9ee4d5'],
    sodel: ['Sodel', '#9ee4d5'],
    carlos: ['Carlos', '#9ee4d5'],
    aldonso: ['Aldonso', '#9ee4d5'],
    zepeda: ['Zepeda', '#9ee4d5']
};
const disponibles = new Set(NOVELA.disponibles);
const personajes = {};
for (const [id, [name, color]] of Object.entries(reparto)) {
    const sprites = {};
    for (const ruta of disponibles) {
        const prefijo = 'characters/' + id + '/';
        if (ruta.startsWith(prefijo)) {
            const archivo = ruta.slice(prefijo.length);
            sprites[archivo.replace(/\.jpg$/, '')] = archivo;
        }
    }
    personajes[id] = { name, color, directory: id, sprites };
}
monogatari.characters(personajes);
const escenas = {};
for (const ruta of disponibles) {
    if (ruta.startsWith('scenes/')) {
        const archivo = ruta.slice('scenes/'.length);
        escenas[archivo.replace(/\.jpg$/, '')] = archivo;
    }
}
monogatari.assets('scenes', escenas);

// Cada línea usa un solo retrato; si falta la imagen, se conserva el diálogo.
window.guion = function (filas) {
    const comandos = [];
    let anterior = null;
    for (const fila of filas) {
        if (typeof fila === 'string') {
            if (anterior) comandos.push('hide character ' + anterior);
            anterior = null;
            comandos.push(fila);
            continue;
        }
        const [id, expresion, dialogo] = fila;
        const sprite = personajes[id].sprites[expresion] ? expresion :
            (personajes[id].sprites.normal ? 'normal' : null);
        if (anterior && (anterior !== id || !sprite)) {
            comandos.push('hide character ' + anterior);
            anterior = null;
        }
        if (sprite) {
            comandos.push('show character ' + id + ' ' + sprite + ' at center');
            anterior = id;
        }
        comandos.push(id + ' ' + dialogo);
    }
    if (anterior) comandos.push('hide character ' + anterior);
    return comandos;
};
window.fondo = function (id) {
    return 'show scene ' + (escenas[id] ? id : '#101019') + ' with fadeIn';
};

// Paso final de cada historia: avisa a Django (progreso) y regresa a la materia.
window.terminarNovela = function () {
	return {
		'Function': {
			'Apply': async function () {
				await ReCode.postJSON(NOVELA.apiVista);
				window.location.href = NOVELA.alTerminar;
				return false;
			},
			'Revert': function () {}
		}
	};
};
