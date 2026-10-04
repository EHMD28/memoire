/**
 * The base inteface upon which every subsequent type of card is extended from.
 */
interface BaseCard {
    /** A value which uniquely identifies each flashcard in the set */
    id: number;
    /** The term in French with no pronoun/conjugation/tense. */
    fr: string;
    /** List of valid translations into English. */
    en: string[];
    /** Tags used for categorizing terms (e.g., food, sport, common, etc.) */
    tags: string[];
}

interface NounCard extends BaseCard {
    /** Part of speech. */
    pos: "noun";
    /** Gender of the noun */
    gender: "m" | "f";
    /** The plural form of the noun if it is irregular. Otherwise, it is null. */
    plural?: string;
}

/** First/second/third person singular/plural. */
type Pronoun = "je" | "tu" | "il" | "nous" | "vous" | "ils";
type Tense = "present" | "imparfait" | "passé simple" | "futur simple";
type Conjugations = Partial<Record<Tense, Record<Pronoun, string>>>;

interface VerbCard extends BaseCard {
    /** Part of speech */
    pos: "verb";
    /** Auxillary Verb */
    aux_verb: "avoir" | "être";
    /** Whether or not the verb is reflexive. */
    reflexive: boolean
    /** Conjugations */
    conjugations: Conjugations
}

interface AdjectiveCard extends BaseCard {
    /** Part of speech */
    pos: "adjective";
    /** Adjective forms (male/female singlular/plural) */
    forms: { ms: string, fs: string, mp: string, fp: string };
}


interface OtherCard extends BaseCard {
    pos: 'adverb' | 'preposition' | 'conjunction' | 'phrase';
}

/**
 * Creates a new instance of `NounCard`. If `plural` is null, then the plural of
 * the noun is created automatically.
 */
function new_noun_card(noun: string, plural: string | null): NounCard {
    // TODO
    return {
        pos: "noun",
        gender: "m",
        id: 0,
        fr: "",
        en: [],
        tags: []
    }
}

/**
 * Creates a new instance of `VerbCard`, automatically populating the conjugations.
 * `conjugations` being null indicates that the verb is a regular -er, -ir, or -re verb. Irregular conjugations
 * must be supplied manually.
*/
function new_verb_card(verb: string, conjugations: Conjugations | null): VerbCard {
    // TODO
    return {
        pos: "verb",
        aux_verb: "avoir",
        conjugations: {},
        reflexive: false,
        id: 0,
        fr: "",
        en: [],
        tags: []
    }
}

function generate_regular_conjugations(verb: string): Conjugations {
    // TODO
    return {}
}

function generate_regular_er_conjugations(verb: string): Conjugations {
    return {}
}

function generate_regular_ir_conjugations(verb: string): Conjugations {
    return {}
}

function generate_regular_re_conjugations(verb: string): Conjugations {
    return {}
}


function new_adjective_card(adjective: string): VerbCard {
    // TODO
    return {
        pos: "verb",
        aux_verb: "avoir",
        reflexive: false,
        id: 0,
        fr: "",
        en: [],
        tags: [],
        conjugations: {},
    }
}

export type FlashCard = NounCard | VerbCard | AdjectiveCard | OtherCard;

type TranslationDirection = "fr-en" | "en-fr"
type TranslateWrittenQuestion = { kind: "translate-written"; card: FlashCard; direction: TranslationDirection; };
type TranslateMultipleChoiceQuestion = { kind: "translate-mc"; card: FlashCard; direction: TranslationDirection, options: string[]; answerIdx: number };
type ConjugateQuestion = { kind: "conjugate"; card: VerbCard; tense: Tense; pronoun: Pronoun };
type NounGenderQuestion = { kind: "noun-gender"; card: NounCard };
export type Question = TranslateWrittenQuestion | TranslateMultipleChoiceQuestion | ConjugateQuestion | NounGenderQuestion;

type QuestionResult = { isCorrect: boolean, expected: string };
interface QuestionGenerator<Q extends Question = Question> {
    kind: Q["kind"],
    /** Returns true if the card provided is applicable for this kind of question. */
    applies(card: FlashCard): boolean;
    /** Generates a new question using the provided question type and card. */
    generate(card: FlashCard): Q;
    /** Checks to see if the provided answer is correct for the given question */
    check(q: Question, answer: string): QuestionResult;
}
