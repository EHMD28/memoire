import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { FlashCard } from "$lib/model/schema";
import { ALL_PRONOUNS, ALL_TENSES } from "$lib/model/schema";
import { new_noun_card } from "$lib/model/init";

import { ALL_TEST_CARDS, AMI, BEAU, CHAT, CHOISIR, PARLER, PETIT, SOEUR, VENDRE } from "$lib/tests/mock-data";

import {
    ConjugateGenerator,
    NounGenderGenerator,
    QuestionGenerator,
    TranslateMultipleChoiceEnToFrGenerator,
    TranslateMultipleFrToEnChoiceGenerator,
    TranslateWrittenEnToFrGenerator,
    TranslateWrittenFrToEnGenerator,
    check_translation,
    new_question_filters,
    type QuestionFilters,
} from "$lib/model/questions";
import { globalDeck } from "$lib/model/deck.svelte";


afterEach(() => {
    vi.restoreAllMocks();
});

describe("check_translation", () => {
    describe("fr-en", () => {
        it("accepts any listed English translation", () => {
            expect(check_translation(CHAT, "fr-en", "cat")).toBe(true);
            expect(check_translation(PARLER, "fr-en", "speak")).toBe(true);
        });

        it("ignores capitalization and surrounding whitespace", () => {
            expect(check_translation(CHAT, "fr-en", "  CaT  ")).toBe(true);
        });

        it("rejects wrong answers and empty input", () => {
            expect(check_translation(CHAT, "fr-en", "dog")).toBe(false);
            expect(check_translation(CHAT, "fr-en", "")).toBe(false);
        });

        it("accepts every translation when a card has several", () => {
            const card = new_noun_card(0, "chat", ["cat", "tomcat"], [], "m");
            expect(check_translation(card, "fr-en", "cat")).toBe(true);
            expect(check_translation(card, "fr-en", "tomcat")).toBe(true);
        });
    });

    describe("en-fr", () => {
        it("accepts the bare French word, case-insensitively", () => {
            expect(check_translation(CHAT, "en-fr", "chat")).toBe(true);
            expect(check_translation(CHAT, "en-fr", "  CHAT ")).toBe(true);
            expect(check_translation(SOEUR, "en-fr", "Sœur")).toBe(true);
        });

        it("respects diacritics / ligatures", () => {
            expect(check_translation(SOEUR, "en-fr", "soeur")).toBe(false);
        });

        it("accepts a noun with its gendered article", () => {
            expect(check_translation(CHAT, "en-fr", "le chat")).toBe(true);
            expect(check_translation(SOEUR, "en-fr", "la sœur")).toBe(true);
        });

        it("accepts vowel-initial nouns with l'", () => {
            expect(check_translation(AMI, "en-fr", "l'ami")).toBe(true);
            expect(check_translation(AMI, "en-fr", "ami")).toBe(true);
        });

        it("rejects the wrong article", () => {
            expect(check_translation(CHAT, "en-fr", "la chat")).toBe(false);
            expect(check_translation(SOEUR, "en-fr", "le sœur")).toBe(false);
            expect(check_translation(CHAT, "en-fr", "l'chat")).toBe(false);
        });

        it("does not accept articles for non-nouns", () => {
            expect(check_translation(PARLER, "en-fr", "parler")).toBe(true);
            expect(check_translation(PARLER, "en-fr", "le parler")).toBe(false);
            expect(check_translation(PETIT, "en-fr", "petit")).toBe(true);
        });

        it("rejects wrong answers", () => {
            expect(check_translation(CHAT, "en-fr", "chien")).toBe(false);
            expect(check_translation(CHAT, "en-fr", "")).toBe(false);
        });
    });
});

describe("translation generators", () => {
    const cases = [
        { name: "TranslateWrittenFrToEnGenerator", gen: TranslateWrittenFrToEnGenerator, kind: "translate-written", direction: "fr-en" },
        { name: "TranslateWrittenEnToFrGenerator", gen: TranslateWrittenEnToFrGenerator, kind: "translate-written", direction: "en-fr" },
        { name: "TranslateMultipleFrToEnChoiceGenerator", gen: TranslateMultipleFrToEnChoiceGenerator, kind: "translate-mc", direction: "fr-en" },
        { name: "TranslateMultipleChoiceEnToFrGenerator", gen: TranslateMultipleChoiceEnToFrGenerator, kind: "translate-mc", direction: "en-fr" },
    ] as const;

    describe.each(cases)("$name", ({ gen, kind, direction }) => {
        it("has the expected kind", () => {
            expect(gen.kind).toBe(kind);
        });

        it.each(ALL_TEST_CARDS)("applies to every card type ($fr)", (card) => {
            expect(gen.applies(card, new_question_filters())).toBe(true);
        });

        it.each(ALL_TEST_CARDS)("generates a question with the right direction and card ($fr)", (card) => {
            const q = gen.generate(card, new_question_filters());
            expect(q).toEqual({ kind, direction, card });
        });

        it("checks answers in its own direction", () => {
            const q = gen.generate(PETIT, new_question_filters());
            const good = direction === "fr-en" ? "small" : "petit";
            const bad = direction === "fr-en" ? "petit" : "small";
            expect(gen.check(q as any, good)).toBe(true);
            expect(gen.check(q as any, bad)).toBe(false);
        });
    });
});

describe("ConjugateGenerator", () => {
    const verbs = [PARLER, CHOISIR, VENDRE];
    const nonVerbs = ALL_TEST_CARDS.filter(c => c.pos !== "verb");

    it("has kind 'conjugate'", () => {
        expect(ConjugateGenerator.kind).toBe("conjugate");
    });

    it.each(verbs)("applies to verbs ($fr)", (card) => {
        expect(ConjugateGenerator.applies(card, new_question_filters())).toBe(true);
    });

    it.each(nonVerbs)("does not apply to non-verbs ($fr)", (card) => {
        expect(ConjugateGenerator.applies(card, new_question_filters())).toBe(false);
    });

    it("throws when generating from a non-verb", () => {
        expect(() => ConjugateGenerator.generate(CHAT, new_question_filters())).toThrow("Provided card is not a verb");
    });

    it("generates a question for the given verb", () => {
        const q = ConjugateGenerator.generate(PARLER, new_question_filters());
        expect(q.kind).toBe("conjugate");
        expect(q.card).toBe(PARLER);
        expect(ALL_TENSES).toContain(q.tense);
        expect(ALL_PRONOUNS).toContain(q.pronoun);
    });

    it("only picks tenses and pronouns allowed by the filters", () => {
        const tense = ALL_TENSES[0];
        const pronoun = ALL_PRONOUNS[0];
        const filters = new_question_filters({ tenses: new Set([tense]), pronouns: new Set([pronoun]) });
        for (let i = 0; i < 25; i++) {
            const q = ConjugateGenerator.generate(PARLER, filters);
            expect(q.tense).toBe(tense);
            expect(q.pronoun).toBe(pronoun);
        }
    });

    it("can reach every filtered tense/pronoun (random pick covers the range)", () => {
        const filters = new_question_filters();
        const rand = vi.spyOn(Math, "random");

        rand.mockReturnValue(0);
        const first = ConjugateGenerator.generate(PARLER, filters);
        expect(first.tense).toBe(ALL_TENSES[0]);
        expect(first.pronoun).toBe(ALL_PRONOUNS[0]);

        rand.mockReturnValue(0.999999);
        const last = ConjugateGenerator.generate(PARLER, filters);
        expect(last.tense).toBe(ALL_TENSES[ALL_TENSES.length - 1]);
        expect(last.pronoun).toBe(ALL_PRONOUNS[ALL_PRONOUNS.length - 1]);
    });

    describe("check", () => {
        const tense = ALL_TENSES[0];
        const pronoun = ALL_PRONOUNS[0];
        const question = { kind: "conjugate", tense, pronoun, card: PARLER } as const;
        const expected = PARLER.conjugations[tense][pronoun];

        it("accepts the correct conjugation", () => {
            expect(ConjugateGenerator.check(question, expected)).toBe(true);
        });

        it("is case-insensitive", () => {
            expect(ConjugateGenerator.check(question, expected.toUpperCase())).toBe(true);
        });

        it("rejects incorrect conjugations", () => {
            expect(ConjugateGenerator.check(question, expected + "x")).toBe(false);
            expect(ConjugateGenerator.check(question, "")).toBe(false);
        });

        it("rejects the conjugation of a different verb", () => {
            const other = CHOISIR.conjugations[tense][pronoun];
            expect(other).not.toBe(expected); // sanity check on the fixture
            expect(ConjugateGenerator.check(question, other)).toBe(false);
        });
    });
});

describe("NounGenderGenerator", () => {
    it("has kind 'noun-gender'", () => {
        expect(NounGenderGenerator.kind).toBe("noun-gender");
    });

    it.each([CHAT, SOEUR])("applies to nouns ($fr)", (card) => {
        expect(NounGenderGenerator.applies(card, new_question_filters())).toBe(true);
    });

    it.each([PARLER, PETIT, BEAU])("does not apply to non-nouns ($fr)", (card) => {
        expect(NounGenderGenerator.applies(card, new_question_filters())).toBe(false);
    });

    it("generates a question for the noun", () => {
        expect(NounGenderGenerator.generate(CHAT, new_question_filters())).toEqual({ kind: "noun-gender", card: CHAT });
    });

    it("throws when generating from a non-noun", () => {
        expect(() => NounGenderGenerator.generate(PARLER, new_question_filters())).toThrow("Provided card is not a noun");
    });

    it("checks the gender", () => {
        const chat = NounGenderGenerator.generate(CHAT, new_question_filters());
        expect(NounGenderGenerator.check(chat, "m")).toBe(true);
        expect(NounGenderGenerator.check(chat, "f")).toBe(false);

        const soeur = NounGenderGenerator.generate(SOEUR, new_question_filters());
        expect(NounGenderGenerator.check(soeur, "f")).toBe(true);
        expect(NounGenderGenerator.check(soeur, "m")).toBe(false);
        expect(NounGenderGenerator.check(soeur, "")).toBe(false);
    });
});

describe("new_question_filters", () => {
    it("defaults to all kinds, all tenses, all pronouns, and no tags", () => {
        const f = new_question_filters();
        expect(f.kinds).toEqual(new Set(["noun-gender", "conjugate", "translate-mc", "translate-written"]));
        expect(f.tags.size).toBe(0);
        expect(f.tenses).toEqual(new Set(ALL_TENSES));
        expect(f.pronouns).toEqual(new Set(ALL_PRONOUNS));
    });

    it("lets individual options be overridden while keeping other defaults", () => {
        const f = new_question_filters({ tags: new Set(["common"]), kinds: new Set(["conjugate"]) });
        expect(f.tags).toEqual(new Set(["common"]));
        expect(f.kinds).toEqual(new Set(["conjugate"]));
        expect(f.tenses).toEqual(new Set(ALL_TENSES));
    });

    it("returns a fresh object each call", () => {
        const a = new_question_filters();
        const b = new_question_filters();
        expect(a).not.toBe(b);
        expect(a.kinds).not.toBe(b.kinds);
    });
});

describe("QuestionGenerator", () => {
    function make(opts: Partial<QuestionFilters> = {}, cards: readonly FlashCard[] = ALL_TEST_CARDS): QuestionGenerator {
        return new QuestionGenerator(new_question_filters(opts), () => cards);
    }

    describe("generator selection", () => {
        it("includes every generator by default", () => {
            const qg = make();
            expect(qg.generators).toHaveLength(6);
        });

        it("only includes generators whose kind is enabled", () => {
            const qg = make({ kinds: new Set(["translate-written"]) });
            expect(qg.generators).toEqual([TranslateWrittenFrToEnGenerator, TranslateWrittenEnToFrGenerator]);
        });

        it("includes both directions for translate-mc", () => {
            const qg = make({ kinds: new Set(["translate-mc"]) });
            expect(qg.generators).toEqual([TranslateMultipleFrToEnChoiceGenerator, TranslateMultipleChoiceEnToFrGenerator]);
        });

        it("has no generators when no kinds are enabled", () => {
            const qg = make({ kinds: new Set() });
            expect(qg.generators).toEqual([]);
        });
    });

    describe("new_question", () => {
        it("throws on an empty deck", () => {
            expect(() => make({}, []).new_question()).toThrow("The deck is empty.");
        });

        it("throws when the tag filter matches no cards", () => {
            const qg = make(new_question_filters({ tags: new Set(["nonexistent"]) }));
            expect(() => qg.new_question()).toThrow("No cards match the filter's tags.");
        });

        it("only uses cards that match the tag filter", () => {
            const qg = make({ tags: new Set(["animal"]) });
            expect(qg.new_question().card).toBe(CHAT);
        });
        it("matches cards that share at least one of several tags", () => {
            const qg = make({
                tags: new Set(["animal", "family"]),
                kinds: new Set(["noun-gender"]),
            }, ALL_TEST_CARDS);
            const seen = new Set<FlashCard>();
            for (let i = 0; i < 100; i++) seen.add(qg.new_question().card);
            expect(seen).toEqual(new Set([CHAT, SOEUR]));
        });

        it("considers every card when no tag filter is set", () => {
            const qg = make({ kinds: new Set(["translate-written"]) });
            const seen = new Set<FlashCard>();
            for (let i = 0; i < 500; i++) seen.add(qg.new_question().card);
            expect(seen.size).toBe(ALL_TEST_CARDS.length);
        });

        it("only produces conjugation questions for verbs", () => {
            const qg = make({ kinds: new Set(["conjugate"]) }, [PARLER, CHOISIR, VENDRE]);
            expect(qg.new_question().kind).toBe("conjugate");
        });

        it("respects tense and pronoun filters in generated conjugation questions", () => {
            const tense = ALL_TENSES[0];
            const pronoun = ALL_PRONOUNS[0];
            const filters = new_question_filters({
                kinds: new Set(["conjugate"]),
                tenses: new Set([tense]),
                pronouns: new Set([pronoun]),
            });
            const qg = make(filters, [PARLER]);
            const q = qg.new_question();
            expect(q).toMatchObject({ kind: "conjugate", tense, pronoun, card: PARLER });
        });

        it("never picks a generator that doesn't apply to the chosen card", () => {
            // Mixed deck, all kinds: noun-gender/conjugate must only show up for nouns/verbs.
            for (let i = 0; i < 300; i++) {
                const q = make().new_question();
                if (q.kind === "noun-gender") expect(q.card.pos).toBe("noun");
                if (q.kind === "conjugate") expect(q.card.pos).toBe("verb");
            }
        });

        it("is deterministic given Math.random", () => {
            const qg = make();
            vi.spyOn(Math, "random").mockReturnValue(0);
            const q = qg.new_question();
            // First card (CHAT), first applicable generator (written fr -> en).
            expect(q).toEqual({ kind: "translate-written", direction: "fr-en", card: CHAT });
        });

        it("handles a card for which no enabled generator applies", () => {
            const qg = make({ kinds: new Set(["conjugate"]), tags: new Set(["animal"]) })
            expect(() => qg.new_question()).toThrow("There is no valid generator for these filters.");
        });
    });
});