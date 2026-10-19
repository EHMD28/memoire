import * as z from "zod";

const NounGenderSchema = z.enum(["m", "f"]);
const PronounSchema = z.enum(["je", "tu", "il", "nous", "vous", "ils"]);
const TenseSchema = z.enum(["présent", "imparfait", "passé simple", "futur simple"]);
const AuxiliaryVerbSchema = z.enum(["avoir", "être"]);

const ConjugationsSchema = z.record(
    TenseSchema,
    z.record(PronounSchema, z.string())
)

const AdjectiveFormsSchema = z.object({
    ms: z.string(), // male singular
    fs: z.string(), // female singular
    mp: z.string(), // male plural
    fp: z.string(), // female plural
})

const BaseCardSchema = z.object({
    id: z.number(),
    fr: z.string(),
    en: z.array(z.string()),
    tags: z.array(z.string()),
});

const NounCardSchema = BaseCardSchema.extend({
    pos: z.literal("noun"),
    gender: NounGenderSchema,
    plural: z.string(),
});

const VerbCardSchema = BaseCardSchema.extend({
    pos: z.literal("verb"),
    aux_verb: AuxiliaryVerbSchema,
    reflexive: z.boolean(),
    conjugations: ConjugationsSchema,
});

const AdjectiveCardSchema = BaseCardSchema.extend({
    pos: z.literal("adjective"),
    forms: AdjectiveFormsSchema,
});

const PhraseCardSchema = BaseCardSchema.extend({
    pos: z.literal("phrase"),
});

const OtherCardSchema = BaseCardSchema.extend({
    pos: z.literal("other"),
});

export const FlashCardSchema = z.discriminatedUnion("pos", [
    NounCardSchema,
    VerbCardSchema,
    AdjectiveCardSchema,
    PhraseCardSchema,
    OtherCardSchema
])

export const DeckSchema = z.array(FlashCardSchema);

type NounGender = z.infer<typeof NounGenderSchema>;
export type Pronoun = z.infer<typeof PronounSchema>;
type Conjugations = z.infer<typeof ConjugationsSchema>;
export type Tense = z.infer<typeof TenseSchema>;
type AdjectiveForms = z.infer<typeof AdjectiveFormsSchema>;
type AuxiliaryVerb = z.infer<typeof AuxiliaryVerbSchema>;
type NounCard = z.infer<typeof NounCardSchema>;
type VerbCard = z.infer<typeof VerbCardSchema>;
type AdjectiveCard = z.infer<typeof AdjectiveCardSchema>;
export type FlashCard = z.infer<typeof FlashCardSchema>;
export type DeckSchemaType = z.infer<typeof DeckSchema>;

// TODO: Move initialization logic to `init.ts`.

/**
 * Removes extra whitespace and converts everything to lowercase to make processing easier.
 */
function normalize_input(inp: string) {
    return inp.trim().toLocaleLowerCase();
}

/**
 * Creates a new instance of `NounCard`. If `plural` is null, then the plural of
 * the noun is created automatically.
 */
export function new_noun_card(
    id: number,
    fr: string,
    en: string[],
    gender: NounGender,
    tags: string[] = [],
    plural?: string
): NounCard {
    // TODO
    return {
        pos: "noun",
        gender,
        id,
        fr,
        plural: (typeof plural === "undefined") ? fr + "s" : plural,
        en,
        tags
    }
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
    }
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
        id,
        fr,
        en,
        tags,
    }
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
    }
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
    }
}

/**
 @param fr The male singular form of the adjective.
 */
export function new_adjective_card(
    id: number,
    fr: string,
    en: string[],
    tags: string[] = [],
    forms?: AdjectiveForms,
): AdjectiveCard {
    // TODO
    fr = normalize_input(fr);
    forms = (typeof forms === "undefined") ? generate_regular_adjective_forms(fr) : forms;
    return {
        pos: "adjective",
        forms,
        id,
        fr,
        en,
        tags: []
    }
}

function generate_regular_adjective_forms(root: string): AdjectiveForms {
    const lastChar = root.at(-1);
    const forms: AdjectiveForms = {
        ms: root,
        fs: "",
        mp: "",
        fp: ""
    }
    // If the root ends in -s or -x, then the male singular and male plural are the same.
    if (lastChar === "s" || lastChar === "x") {
        forms.mp = root;
        forms.fs = root + "e";
        forms.fp = root + "es";
    }
    // If the root ends in -a, -e, or -o, then the masculine and feminine forms are the same.
    else if (lastChar === "a" || lastChar === "e" || lastChar === "o") {
        forms.mp = root + "s";
        forms.fs = root;
        forms.fp = root + "s";
    } else {
        forms.mp = root + "s";
        forms.fs = root + "e";
        forms.fp = root + "es";
    }
    return forms;
}

type TranslationDirection = "fr-en" | "en-fr"
type TranslateWrittenQuestion = { kind: "translate-written"; card: FlashCard; direction: TranslationDirection; };
type TranslateMultipleChoiceQuestion = { kind: "translate-mc"; card: FlashCard; direction: TranslationDirection, options: string[]; answerIdx: number };
type ConjugateQuestion = { kind: "conjugate"; card: VerbCard; tense: Tense; pronoun: Pronoun };
type NounGenderQuestion = { kind: "noun-gender"; card: NounCard };
export type Question = TranslateWrittenQuestion | TranslateMultipleChoiceQuestion | ConjugateQuestion | NounGenderQuestion;

type QuestionResult = { isCorrect: boolean, expected: string };
interface QuestionGeneratorTemplate<Q extends Question = Question> {
    kind: Q["kind"],
    /** Returns true if the card provided is applicable for this kind of question. */
    applies(card: FlashCard): boolean;
    /** Generates a new question using the provided question type and card. */
    generate(card: FlashCard): Q;
    /** Checks to see if the provided answer is correct for the given question */
    check(q: Question, answer: string): QuestionResult;
}
