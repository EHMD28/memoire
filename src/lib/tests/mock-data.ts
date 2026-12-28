import { type FlashCard } from "#lib/model/schema.ts";
import { generate_regular_conjugations, new_adjective_card, new_conjugations, new_noun_card, new_verb_card } from "#lib/model/init.ts";

/* Nouns */
export const CHAT = new_noun_card(0, "chat", ["cat"], ["common", "animal"], "m", false);
export const SOEUR = new_noun_card(0, "sœur", ["sister"], ["common", "family"], "f", false);
export const AMI = new_noun_card(0, "ami", ["friend"], ["common"], "m", false);

/* Verbs */
export const PARLER = new_verb_card(0, "parler", ["speak"], ["common"], generate_regular_conjugations("parler"));
export const CHOISIR = new_verb_card(0, "choisir", ["choose"], ["common"], generate_regular_conjugations("choisir"));
export const VENDRE = new_verb_card(0, "vendre", ["sell"], [], generate_regular_conjugations("vendre"));

/* Adjectives */
export const PETIT = new_adjective_card(0, "petit", ["small"]);
export const SURPRIS = new_adjective_card(0, "surpris", ["surprised"]);
export const CALME = new_adjective_card(0, "calme", ["calm"]);
export const BEAU = new_adjective_card(0, "beau", ["beautiful"], [], { ms: "beau", fs: "bel", mp: "beaux", fp: "belles" });

/* All Cards */
export const ALL_TEST_CARDS: FlashCard[] = [
    CHAT,
    SOEUR,
    AMI,
    PARLER,
    CHOISIR,
    VENDRE,
    PETIT,
    SURPRIS,
    CALME,
    BEAU
];
