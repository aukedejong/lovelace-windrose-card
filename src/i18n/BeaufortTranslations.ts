/**
 * Translations for the Beaufort scale texts (bar label and tooltips).
 *
 * To add a language, add an entry to the `translations` object below, keyed by
 * the language code used in the card option `language`. `names` must contain
 * 13 entries, for Beaufort 0 up to and including 12. `sea` and `land` also need 13 entries each,
 * they are shown in the popup that opens when a Beaufort segment is clicked.
 */
export interface BeaufortLanguage {
    label: string;
    names: string[];
    ui: { speed: string; knots: string; sea: string; land: string; hint: string };
    /** Sea state description, 13 entries. */
    sea: string[];
    /** Effects on land description, 13 entries. */
    land: string[];
}

const translations: Record<string, BeaufortLanguage> = {
    en: {
        label: 'Beaufort',
        names: ['Calm', 'Light air', 'Light breeze', 'Gentle breeze', 'Moderate breeze', 'Fresh breeze',
            'Strong breeze', 'Near gale', 'Gale', 'Strong gale', 'Storm', 'Violent storm', 'Hurricane'],
        ui: {speed: 'Wind speed', knots: 'knots', sea: 'Sea state', land: 'Effects on land', hint: 'Click to close'},
        sea: [
            'Sea like a mirror',
            'Ripples with the appearance of scales, no foam crests',
            'Small wavelets, crests glassy and not breaking',
            'Large wavelets, crests begin to break, scattered whitecaps',
            'Small waves, fairly frequent whitecaps',
            'Moderate waves of some length, many whitecaps, some spray',
            'Larger waves forming, whitecaps everywhere, more spray',
            'Sea heaps up, white foam from breaking waves blown in streaks',
            'Moderately high waves, crests break into spindrift, well-marked streaks of foam',
            'High waves, dense streaks of foam, crests begin to roll over, considerable spray',
            'Very high waves with long overhanging crests, sea surface white, visibility reduced',
            'Exceptionally high waves, sea covered with white foam patches, visibility further reduced',
            'Air filled with foam and spray, sea completely white, visibility greatly reduced'
        ],
        land: [
            'Calm, smoke rises vertically',
            'Smoke drift indicates wind direction, vanes do not move',
            'Wind felt on face, leaves rustle, vanes begin to move',
            'Leaves and small twigs in constant motion, light flags extended',
            'Raises dust and loose paper, small branches begin to move',
            'Small trees in leaf begin to sway, crested wavelets on inland waters',
            'Large branches in motion, whistling in wires, umbrellas used with difficulty',
            'Whole trees in motion, effort needed to walk against the wind',
            'Twigs break off trees, walking is seriously impeded, vehicles veer on the road',
            'Slight structural damage (chimney pots and slates removed)',
            'Trees uprooted, considerable structural damage',
            'Widespread vegetation and structural damage',
            'Severe and extensive damage'
        ]
    },
    es: {
        label: 'Escala\nBeaufort',
        names: ['Calma', 'Ventolina', 'Flojito (Brisa muy débil)', 'Flojo (Brisa ligera)',
            'Bonancible (Brisa moderada)', 'Fresquito (Brisa fresca)', 'Fresco (Brisa fuerte)',
            'Frescachón (Viento fuerte)', 'Temporal (Viento duro)', 'Temporal fuerte (Muy duro)',
            'Temporal duro (Temporal)', 'Temporal muy duro (Borrasca)', 'Temporal huracanado (Huracán)'],
        ui: {speed: 'Velocidad del viento', knots: 'nudos', sea: 'Aspecto del mar', land: 'Efectos en tierra', hint: 'Pulsa para cerrar'},
        sea: [
            'Despejado',
            'Pequeñas olas, pero sin espuma',
            'Crestas de apariencia vítrea, sin romper',
            'Pequeñas olas, crestas rompientes',
            'Borreguillos numerosos, olas cada vez más largas',
            'Olas medianas y alargadas, borreguillos muy abundantes',
            'Comienzan a formarse olas grandes, crestas rompientes, espuma',
            'Mar gruesa, con espuma arrastrada en dirección del viento',
            'Grandes olas rompientes, franjas de espuma',
            'Olas muy grandes, rompientes. Visibilidad mermada',
            'Olas muy gruesas con crestas empenachadas. Superficie del mar blanca',
            'Olas excepcionalmente grandes, mar completamente blanca, visibilidad muy reducida',
            'Olas excepcionalmente grandes, mar blanca, visibilidad nula'
        ],
        land: [
            'Calma, el humo asciende verticalmente',
            'El humo indica la dirección del viento',
            'Se caen las hojas de los árboles, empiezan a moverse los molinos de los campos',
            'Se agitan las hojas, ondulan las banderas',
            'Se levanta polvo y papeles, se agitan las copas de los árboles',
            'Pequeños movimientos de los árboles, superficie de los lagos ondulada',
            'Se mueven las ramas de los árboles, dificultad para mantener abierto el paraguas',
            'Se mueven los árboles grandes, dificultad para caminar contra el viento',
            'Se quiebran las copas de los árboles, circulación de personas muy difícil, los vehículos se mueven por sí mismos',
            'Daños en árboles, imposible caminar con normalidad. Se empiezan a dañar las construcciones. Arrastre de vehículos',
            'Árboles arrancados, daños en la estructura de las construcciones. Daños mayores en objetos a la intemperie',
            'Destrucción en todas partes, lluvias muy intensas, inundaciones muy altas. Voladura de personas y de otros muchos objetos',
            'Voladura de vehículos, árboles, casas, techos y personas. Puede generar un huracán o tifón'
        ]
    }
};

/** Beaufort ranges in knots, for the popup. */
export const BEAUFORT_KNOTS = ['<1', '1–3', '4–6', '7–10', '11–16', '17–21', '22–27', '28–33', '34–40', '41–47', '48–55', '56–63', '64+'];

export class BeaufortTranslations {

    static readonly defaultLanguage = 'en';

    static isSupported(language: string): boolean {
        return Object.prototype.hasOwnProperty.call(translations, language);
    }

    static supportedLanguages(): string[] {
        return Object.keys(translations);
    }

    static get(language?: string): BeaufortLanguage {
        if (language && BeaufortTranslations.isSupported(language)) {
            return translations[language];
        }
        return translations[BeaufortTranslations.defaultLanguage];
    }
}
