import type {
    PartOfSpeech,
    FlashCard,
    NounGender,
    NounCard,
    Conjugations,
    AuxiliaryVerb,
    VerbCard,
    AdjectiveForms,
    AdjectiveCard,
    PhraseCard,
    OtherCard
} from "./schema.ts";


// TODO: Move initialization logic to `init.ts`.
/**
 * Removes extra whitespace and converts everything to lowercase to make processing easier.
 */
function normalize_input(inp: string) {
    return inp.trim().toLowerCase();
}

/**
 * Generates a new card with the given parameters. Any parameter not specified is set to the default value.
 */
export function new_card(pos: PartOfSpeech, id: number, fr: string, en: string[], tags: string[] = []): FlashCard {
    switch (pos) {
        case "noun": return new_noun_card(id, fr, en, tags, "m", false, "");
        case "verb": return new_verb_card(id, fr, en, tags, new_conjugations());
        case "adjective": return new_adjective_card(id, fr, en, tags, new_adjective_forms());
        case "phrase": return new_phrase_card(id, fr, en, tags);
        case "other": return new_other_card(id, fr, en, tags);
    }
}
/**
 * Creates a new instance of `NounCard`. If `plural` is null, then the plural of
 * the noun is created automatically.
 */
export function new_noun_card(
    id: number,
    fr: string,
    en: string[],
    tags: string[],
    gender: NounGender,
    has_h_muet: boolean,
    plural?: string
): NounCard {
    // TODO
    return {
        pos: "noun",
        gender,
        index: id,
        fr,
        plural: (typeof plural === "undefined") ? fr + "s" : plural,
        en,
        tags,
        has_h_muet
    };
}

export function new_conjugations(): Conjugations {
    return {
        présent: {
            je: "",
            tu: "",
            il: "",
            nous: "",
            vous: "",
            ils: ""
        },
        imparfait: {
            je: "",
            tu: "",
            il: "",
            nous: "",
            vous: "",
            ils: ""
        },
        "passé simple": {
            je: "",
            tu: "",
            il: "",
            nous: "",
            vous: "",
            ils: ""
        },
        "futur simple": {
            je: "",
            tu: "",
            il: "",
            nous: "",
            vous: "",
            ils: ""
        }
    };
}
/**
 * Creates a new instance of `VerbCard`, automatically populating the conjugations.
 * `conjugations` being null indicates that the verb is a regular -er, -ir, or -re verb. Irregular conjugations
 * must be supplied manually.
*/

export function new_verb_card(
    id: number,
    fr: string,
    en: string[],
    tags: string[] = [],
    conjugations: Conjugations,
    aux_verb: AuxiliaryVerb = "avoir"
): VerbCard {
    fr = normalize_input(fr);
    return {
        pos: "verb",
        aux_verb,
        conjugations,
        reflexive: false,
        index: id,
        fr,
        en,
        tags,
    };
}
/**
 * Automatically generates the conjugations for a regular -er, -ir, or -re verb.
 * Assumes that the caller already checked if the verb is regular.
 */

export function generate_regular_conjugations(verb: string): Conjugations {
    const endingLen = 2;
    const ending = verb.slice(-endingLen);
    const root = verb.slice(0, -endingLen);
    switch (ending) {
        case "er": return generate_regular_er_conjugations(root);
        case "ir": return generate_regular_ir_conjugations(root);
        case "re": return generate_regular_re_conjugations(root);
        default: throw new Error(`Expected a regular verb. Received '${verb}'`);
    }
}
/**
 * Checks if the verb ends with -er, -ir, or -re. Note that this does not catch regular verbs with slightly
 * irregular conjugations (e.g., manger).
 */

export function is_regular_verb(verb: string): boolean {
    return (verb.endsWith("er") || verb.endsWith("ir") || verb.endsWith("re"));
}
/**
 * @param root The word with the -er ending removed.
 */
function generate_regular_er_conjugations(root: string): Conjugations {
    // TOOD: Add other tenses
    return {
        "présent": {
            "je": `${root}e`,
            "tu": `${root}es`,
            "il": `${root}e`,
            "nous": `${root}ons`,
            "vous": `${root}ez`,
            "ils": `${root}ent`
        },
        "imparfait": {
            je: "",
            tu: "",
            il: "",
            vous: "",
            nous: "",
            ils: "",
        },
        "passé simple": {
            je: "",
            tu: "",
            il: "",
            vous: "",
            nous: "",
            ils: "",
        },
        "futur simple": {
            je: "",
            tu: "",
            il: "",
            vous: "",
            nous: "",
            ils: "",
        }
    };
}
/**
 * @param root The word with the -ir ending removed.
 */
function generate_regular_ir_conjugations(root: string): Conjugations {
    // TOOD: Add other tenses
    return {
        "présent": {
            "je": `${root}is`,
            "tu": `${root}is`,
            "il": `${root}it`,
            "nous": `${root}issons`,
            "vous": `${root}issez`,
            "ils": `${root}issent`
        },
        "imparfait": {
            je: "",
            tu: "",
            il: "",
            vous: "",
            nous: "",
            ils: "",
        },
        "passé simple": {
            je: "",
            tu: "",
            il: "",
            vous: "",
            nous: "",
            ils: "",
        },
        "futur simple": {
            je: "",
            tu: "",
            il: "",
            vous: "",
            nous: "",
            ils: "",
        }
    };
}
/**
 * @param root The word with the -re ending removed.
*/
function generate_regular_re_conjugations(root: string): Conjugations {
    // TOOD: Add other tenses
    return {
        "présent": {
            "je": `${root}s`,
            "tu": `${root}s`,
            "il": `${root}`,
            "nous": `${root}ons`,
            "vous": `${root}ez`,
            "ils": `${root}ent`
        },
        "imparfait": {
            je: "",
            tu: "",
            il: "",
            vous: "",
            nous: "",
            ils: "",
        },
        "passé simple": {
            je: "",
            tu: "",
            il: "",
            vous: "",
            nous: "",
            ils: "",
        },
        "futur simple": {
            je: "",
            tu: "",
            il: "",
            vous: "",
            nous: "",
            ils: "",
        }
    };
}
/**
 @param fr The male singular form of the adjective.
 */

export function new_adjective_card(
    id: number,
    fr: string,
    en: string[],
    tags: string[] = [],
    forms?: AdjectiveForms
): AdjectiveCard {
    // TODO
    fr = normalize_input(fr);
    forms = (typeof forms === "undefined") ? generate_regular_adjective_forms(fr) : forms;
    return {
        pos: "adjective",
        forms,
        index: id,
        fr,
        en,
        tags
    };
}

export function new_adjective_forms(): AdjectiveForms {
    return {
        ms: "",
        fs: "",
        mp: "",
        fp: ""
    };
}

/**
 * Generates the male/female singular/plural forms for a regular adjective. This method 
 * assumes that `ms` is  a regular adjective. 
 * 
 * @param ms Male singular form of the adjective.
 */
export function generate_regular_adjective_forms(ms: string): AdjectiveForms {
    const lastChar = ms.at(-1);
    const forms: AdjectiveForms = {
        ms,
        fs: "",
        mp: "",
        fp: ""
    };
    // If the root ends in -s or -x, then the male singular and male plural are the same.
    if (lastChar === "s" || lastChar === "x") {
        forms.mp = ms;
        forms.fs = ms + "e";
        forms.fp = ms + "es";
    }

    // If the root ends in -a, -e, or -o, then the masculine and feminine forms are the same.
    else if (lastChar === "a" || lastChar === "e" || lastChar === "o") {
        forms.mp = ms + "s";
        forms.fs = ms;
        forms.fp = ms + "s";
    } else {
        forms.mp = ms + "s";
        forms.fs = ms + "e";
        forms.fp = ms + "es";
    }
    return forms;
}
function new_phrase_card(id: number, fr: string, en: string[], tags: string[]): PhraseCard {
    return {
        index: id,
        fr,
        en,
        tags,
        pos: "phrase"
    };
}
function new_other_card(id: number, fr: string, en: string[], tags: string[]): OtherCard {
    return {
        index: id,
        fr,
        en,
        tags,
        pos: "other"
    };
}
