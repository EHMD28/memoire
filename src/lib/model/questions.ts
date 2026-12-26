import { pick_random } from "#lib/utils.ts";
import { globalDeck } from "./deck.svelte";
import { ALL_PRONOUNS, ALL_TENSES, type FlashCard, type NounCard, type Pronoun, type Tense, type VerbCard } from "./schema.ts";

export type TranslationDirection = "fr-en" | "en-fr";
export const ALL_DIRECTIONS: TranslationDirection[] = ["fr-en", "en-fr"];

export type TranslateWrittenQuestion = {
    kind: "translate-written";
    direction: TranslationDirection;
    card: FlashCard;
}

export type TranslateMultipleChoiceQuestion = {
    kind: "translate-mc";
    direction: TranslationDirection;
    card: FlashCard;
}

export type ConjugateQuestion = {
    kind: "conjugate";
    tense: Tense;
    pronoun: Pronoun;
    card: VerbCard;
}

export type NounGenderQuestion = {
    kind: "noun-gender";
    card: NounCard;
}

export type Question = TranslateWrittenQuestion | TranslateMultipleChoiceQuestion | ConjugateQuestion | NounGenderQuestion;
export type QuestionKind = Question["kind"];
export const ALL_QUESTION_KINDS: QuestionKind[] = ["translate-written", "translate-mc", "conjugate", "noun-gender"];

interface QuestionGeneratorTemplate<Q extends Question = Question> {
    kind: Q["kind"],
    /** Returns true if the given card is applicable for this type of question (e.g., verb card for conjugation question). */
    applies(card: FlashCard, filters: GeneratorFilters): boolean;
    /** Generates a question of type `Q` using `card`. Only works if `applies()` returns true. */
    generate(card: FlashCard, filters: GeneratorFilters): Q;
    /** Returns true if the answer is correct for the given question. Otherwise, returns false. */
    check(question: Q, answer: string): boolean;
}

/**
 * Check to see if `actual` matches `expected`. Used to provide a centralized method for determine
 * if translations match. This method takes into account diacritic marks, but not capitalization.
 * Also, supports leaving off or including the article for nouns.
 */
export function check_translation(card: FlashCard, direction: TranslationDirection, answer: string): boolean {
    answer = answer.trim().toLowerCase();
    if (direction === "fr-en") {
        if (card.pos === "verb") {
            return card.en.some(a => [a, `to ${a}`].includes(answer.toLowerCase()));
        }
        return card.en.some(a => answer === a.toLowerCase());
    } else {
        // TODO: Try an add support for h-muet.
        if (card.pos === "noun") {
            let with_pronoun = "";
            const vowels = ["a", "e", "i", "o", "u"];
            const fr_starts_with_vowel = vowels.some(v => v.localeCompare(card.fr[0], "en", { sensitivity: "base" }) === 0);
            if (fr_starts_with_vowel || card.has_h_muet) {
                with_pronoun = `l'${card.fr}`;
            } else {
                const pronoun = card.gender === "m" ? "le" : "la";
                with_pronoun = `${pronoun} ${card.fr}`;
            }
            const valid_answers = [with_pronoun, card.fr];
            return valid_answers.some(v => answer === v.toLowerCase());
        }
        else {
            return answer === card.fr.toLowerCase();
        }
    }
}

export const TranslateWrittenFrToEnGenerator: QuestionGeneratorTemplate<TranslateWrittenQuestion> = {
    kind: "translate-written",
    applies(card: FlashCard): boolean { return true; },
    generate(card: FlashCard): TranslateWrittenQuestion {
        return {
            kind: "translate-written",
            direction: "fr-en",
            card
        }
    },
    check(question: TranslateWrittenQuestion, answer: string): boolean {
        return check_translation(question.card, question.direction, answer);
    }
}

export const TranslateWrittenEnToFrGenerator: QuestionGeneratorTemplate<TranslateWrittenQuestion> = {
    kind: "translate-written",
    applies(card: FlashCard): boolean { return true; },
    generate(card: FlashCard): TranslateWrittenQuestion {
        return {
            kind: "translate-written",
            direction: "en-fr",
            card
        }
    },
    check(question: TranslateWrittenQuestion, answer: string): boolean {
        return check_translation(question.card, question.direction, answer);
    }
}

export const TranslateMultipleFrToEnChoiceGenerator: QuestionGeneratorTemplate<TranslateMultipleChoiceQuestion> = {
    kind: "translate-mc",
    applies(card: FlashCard): boolean {
        return true;
    },
    generate(card: FlashCard): TranslateMultipleChoiceQuestion {
        return {
            kind: "translate-mc",
            direction: "fr-en",
            card
        }
    },
    check(question: TranslateMultipleChoiceQuestion, answer: string): boolean {
        return check_translation(question.card, question.direction, answer);
    }
};

export const TranslateMultipleChoiceEnToFrGenerator: QuestionGeneratorTemplate<TranslateMultipleChoiceQuestion> = {
    kind: "translate-mc",
    applies(card: FlashCard): boolean {
        return true;
    },
    generate(card: FlashCard): TranslateMultipleChoiceQuestion {
        return {
            kind: "translate-mc",
            direction: "en-fr",
            card
        }
    },
    check(question: TranslateMultipleChoiceQuestion, answer: string): boolean {
        return check_translation(question.card, question.direction, answer);
    }
};

export const ConjugateGenerator: QuestionGeneratorTemplate<ConjugateQuestion> = {
    kind: "conjugate",
    applies(card: FlashCard, filters: GeneratorFilters): boolean {
        // TODO: Add check for verb conjugations
        return card.pos === "verb";
    },
    generate(card: FlashCard, filters: GeneratorFilters): ConjugateQuestion {
        if (card.pos !== "verb") throw new TypeError("Provided card is not a verb");
        const all_tenses = [...filters.tenses];
        // Check that every single pronoun for a given tense is a non-empty string.
        const valid_tenses = all_tenses.filter(t =>
            ALL_PRONOUNS.every(p => card.conjugations[t][p] !== "")
        );
        return {
            kind: "conjugate",
            tense: pick_random(valid_tenses),
            pronoun: pick_random(ALL_PRONOUNS),
            card,
        }
    },
    check(question: ConjugateQuestion, answer: string): boolean {
        const expected = question.card.conjugations[question.tense][question.pronoun];
        return expected.toLowerCase() === answer.toLowerCase();
    }
};

export const NounGenderGenerator: QuestionGeneratorTemplate<NounGenderQuestion> = {
    kind: "noun-gender",
    applies(card: FlashCard): boolean {
        return card.pos === "noun";
    },
    generate(card: FlashCard): NounGenderQuestion {
        if (card.pos !== "noun") throw new TypeError("Provided card is not a noun");
        return {
            kind: "noun-gender",
            card
        }
    },
    check(question: NounGenderQuestion, answer: string): boolean {
        return answer === question.card.gender;
    }
};


export interface GeneratorFilters {
    kinds: Set<QuestionKind>;
    direction: Set<TranslationDirection>;
    tags: Set<string>;
    tenses: Set<Tense>
}

export function new_generator_filters(opts: Partial<GeneratorFilters> = {}): GeneratorFilters {
    return {
        kinds: opts.kinds ?? new Set(["noun-gender", "conjugate", "translate-mc", "translate-written"]),
        direction: opts.direction ?? new Set(["fr-en", "en-fr"]),
        tags: opts.tags ?? new Set(),
        tenses: opts.tenses ?? new Set(ALL_TENSES),
    }
}

export class QuestionGenerator {
    generators: QuestionGeneratorTemplate[];
    filters: GeneratorFilters;
    private get_cards: () => readonly FlashCard[]; // for testing purposes

    constructor(
        filters: GeneratorFilters = new_generator_filters(),
        get_cards: () => readonly FlashCard[] = () => globalDeck.get_all_cards()
    ) {
        this.filters = filters;
        this.get_cards = get_cards;
        this.generators = this.get_all_generators();
    }

    /** Generates an array of all valid generators given the current filters. */
    private get_all_generators(): QuestionGeneratorTemplate[] {
        const ALL_GENERATORS = [
            TranslateWrittenFrToEnGenerator,
            TranslateWrittenEnToFrGenerator,
            TranslateMultipleFrToEnChoiceGenerator,
            TranslateMultipleChoiceEnToFrGenerator,
            ConjugateGenerator,
            NounGenderGenerator
        ];
        const ret = ALL_GENERATORS.filter(g => this.filters.kinds.has(g.kind));
        return ret;
    }

    /** Generates a new, random question utilizing the filters and a random flash card. Assumes that
     * the deck is not empty.
    */
    new_question(): Question {
        const cards = this.get_cards();
        if (cards.length === 0) throw new RangeError("The deck is empty.");
        const card_candidates = cards.filter(c =>
            this.filters.tags.size === 0
            || this.filters.tags.intersection(new Set(c.tags)).size !== 0
        );
        if (card_candidates.length === 0) throw new RangeError("No cards match the filter's tags.");
        const randCard = pick_random(card_candidates);
        const validGenerators = this.generators.filter(g => g.applies(randCard, this.filters));
        if (validGenerators.length === 0) { throw new RangeError("There is no valid generator for these filters."); }
        const chosenGenerator = pick_random(validGenerators);
        return chosenGenerator.generate(randCard, this.filters);
    }
}
