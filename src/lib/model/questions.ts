import { globalDeck } from "./deck.svelte";
import { ALL_PRONOUNS, ALL_TENSES, type FlashCard, type NounCard, type Pronoun, type Tense, type VerbCard } from "./schema";

type TranslationDirection = "fr-en" | "en-fr";

type TranslateWrittenQuestion = {
    kind: "translate-written";
    direction: TranslationDirection;
    card: FlashCard;
}

type TranslateMultipleChoiceQuestion = {
    kind: "translate-mc";
    direction: TranslationDirection;
    card: FlashCard;
}

type ConjugateQuestion = {
    kind: "conjugate";
    tense: Tense;
    pronoun: Pronoun;
    card: VerbCard;
}

type NounGenderQuestion = {
    kind: "noun-gender";
    card: NounCard;
}

export type Question = TranslateWrittenQuestion | TranslateMultipleChoiceQuestion | ConjugateQuestion | NounGenderQuestion;
type QuestionKind = Question["kind"];

interface QuestionGeneratorTemplate<Q extends Question = Question> {
    kind: Q["kind"],
    /** Returns true if the given card is applicable for this type of question (e.g., verb card for conjugation question). */
    applies(card: FlashCard, filters: QuestionFilters): boolean;
    /** Generates a question of type `Q` using `card`. Only works if `applies()` returns true. */
    generate(card: FlashCard, filters: QuestionFilters): Q;
    /** Returns true if the answer is correct for the given question. Otherwise, returns false. */
    check(question: Q, answer: string): boolean;
}

/**
 * Check to see if `actual` matches `expected`. Used to provide a centralized method for determine
 * if translations match. This method takes into account diacritic marks, but not capitalization.
 * Also, supports leaving off or including the article for nouns.
 */
function check_translation(card: FlashCard, direction: TranslationDirection, answer: string): boolean {
    throw new Error("Function not implemented.");
}

const TranslateWrittenFrToEnGenerator: QuestionGeneratorTemplate<TranslateWrittenQuestion> = {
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

const TranslateWrittenEnToFrGenerator: QuestionGeneratorTemplate<TranslateWrittenQuestion> = {
    kind: "translate-written",
    applies(card: FlashCard): boolean { return true; },
    generate(card: FlashCard,): TranslateWrittenQuestion {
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

const TranslateMultipleFrToEnChoiceGenerator: QuestionGeneratorTemplate<TranslateMultipleChoiceQuestion> = {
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

const TranslateMultipleChoiceEnToFrGenerator: QuestionGeneratorTemplate<TranslateMultipleChoiceQuestion> = {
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

const ConjugateGenerator: QuestionGeneratorTemplate<ConjugateQuestion> = {
    kind: "conjugate",
    applies(card: FlashCard, filters: QuestionFilters): boolean {
        // TODO: Add check for verb conjugations
        return card.pos === "verb";
    },
    generate(card: FlashCard, filters: QuestionFilters): ConjugateQuestion {
        if (card.pos !== "verb") throw new Error("Provided card is not a verb");
        return {
            kind: "conjugate",
            tense: pick_random([...filters.tenses]),
            pronoun: pick_random([...filters.pronouns]),
            card,
        }
    },
    check(question: ConjugateQuestion, answer: string): boolean {
        const expected = question.card.conjugations[question.tense][question.pronoun];
        return expected.toLowerCase() === answer.toLowerCase();
    }
};

const NounGenderGenerator: QuestionGeneratorTemplate<NounGenderQuestion> = {
    kind: "noun-gender",
    applies(card: FlashCard): boolean {
        return card.pos === "noun";
    },
    generate(card: FlashCard): NounGenderQuestion {
        if (card.pos !== "noun") throw new Error("Provided card is not a noun");
        return {
            kind: "noun-gender",
            card
        }
    },
    check(question: NounGenderQuestion, answer: string): boolean {
        return answer === question.card.gender;
    }
};


export interface QuestionFilters {
    kinds: Set<QuestionKind>;
    tags: Set<string>;
    tenses: Set<Tense>
    pronouns: Set<Pronoun>
}

export function new_question_filters(opts: Partial<QuestionFilters>): QuestionFilters {
    return {
        kinds: opts.kinds ?? new Set(["noun-gender", "conjugate", "translate-mc", "translate-written"]),
        tags: opts.tags ?? new Set(),
        tenses: opts.tenses ?? new Set(ALL_TENSES),
        pronouns: opts.pronouns ?? new Set(ALL_PRONOUNS),
    }
}

function pick_random<T>(items: readonly T[]): T {
    return items[Math.floor(Math.random() * items.length)];
}

export class QuestionGenerator {
    generators: QuestionGeneratorTemplate[];
    filters: QuestionFilters;

    constructor(filters: QuestionFilters) {
        this.filters = filters;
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
        const cardCandidates = globalDeck.get_all_cards().filter(c =>
            this.filters.tags.size === 0
            || this.filters.tags.intersection(c.tags).size !== 0
        );
        if (cardCandidates.length === 0) throw new Error("Empty deck");
        const randCardIdx = Math.floor(Math.random() * cardCandidates.length);
        const randCard = cardCandidates[randCardIdx];
        const validGenerators = this.generators.filter(g => g.applies(randCard, this.filters)); // TODO: Handle case where there are no valid generators.
        const randGeneratorIdx = Math.floor(Math.random() * validGenerators.length);
        const chosenGenerator = validGenerators[randGeneratorIdx];
        return chosenGenerator.generate(randCard, this.filters);
    }
}
