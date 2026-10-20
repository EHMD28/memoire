import { type FlashCard } from "$lib/model/schema";
import { new_adjective_card, new_noun_card, new_verb_card } from "$lib/model/init";

/* Nouns */
export const CHAT = new_noun_card(0, "chat", ["cat"], "m", ["common", "animal"]);
export const SOEUR = new_noun_card(0, "sœur", ["sister"], "f", ["common", "family"]);

/* Verbs */
export const PARLER = new_verb_card(0, "parler", ["speak"], ["common"]);
export const CHOISIR = new_verb_card(0, "choisir", ["choose"], ["common"]);
export const VENDRE = new_verb_card(0, "vendre", ["sell"])

/* Adjectives */
export const PETIT = new_adjective_card(0, "petit", ["small"]);
export const SURPRIS = new_adjective_card(0, "surpris", ["surprised"]);
export const CALME = new_adjective_card(0, "calme", ["calm"]);
export const BEAU = new_adjective_card(0, "beau", ["beautiful"], [], { ms: "beau", fs: "bel", mp: "beaux", fp: "belles" });

/* All Cards */
export const ALL_TEST_CARDS: FlashCard[] = [
    CHAT,
    SOEUR,
    PARLER,
    CHOISIR,
    VENDRE,
    PETIT,
    SURPRIS,
    CALME,
    BEAU
];
