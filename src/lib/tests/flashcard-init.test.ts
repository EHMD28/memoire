import { new_adjective_card, new_noun_card, new_verb_card, type FlashCard } from "$lib/model/types";
import { expect, test } from "vitest";

/* Nouns */
const CHAT = new_noun_card(0, "chat", ["cat"], "m", ["common", "animal"]);
const SOEUR = new_noun_card(0, "sœur", ["sister"], "f", ["common", "family"]);
test("Plural noun initialization", () => {
    expect(CHAT.plural).toBe("chats");
    expect(SOEUR.plural).toBe("sœurs");
});

/* Verbs */
const PARLER = new_verb_card(0, "parler", ["speak"], ["common"]);
const CHOISIR = new_verb_card(0, "choisir", ["choose"], ["common"]);
const VENDRE = new_verb_card(0, "vendre", ["sell"])
test("Automated verb conjugation", () => {
    expect(PARLER.conjugations.present?.je).toBe("parle");
    expect(PARLER.conjugations.present?.tu).toBe("parles");
    expect(PARLER.conjugations.present?.il).toBe("parle");
    expect(PARLER.conjugations.present?.nous).toBe("parlons");
    expect(PARLER.conjugations.present?.vous).toBe("parlez");
    expect(PARLER.conjugations.present?.ils).toBe("parlent");

    expect(CHOISIR.conjugations.present?.je).toBe("choisis");
    expect(CHOISIR.conjugations.present?.tu).toBe("choisis");
    expect(CHOISIR.conjugations.present?.il).toBe("choisit");
    expect(CHOISIR.conjugations.present?.nous).toBe("choisissons");
    expect(CHOISIR.conjugations.present?.vous).toBe("choisissez");
    expect(CHOISIR.conjugations.present?.ils).toBe("choisissent");

    expect(VENDRE.conjugations.present?.je).toBe("vends");
    expect(VENDRE.conjugations.present?.tu).toBe("vends");
    expect(VENDRE.conjugations.present?.il).toBe("vend");
    expect(VENDRE.conjugations.present?.nous).toBe("vendons");
    expect(VENDRE.conjugations.present?.vous).toBe("vendez");
    expect(VENDRE.conjugations.present?.ils).toBe("vendent");
});

/* Adjectives */
const PETIT = new_adjective_card(0, "petit");
const SURPRIS = new_adjective_card(0, "surpris");
const CALME = new_adjective_card(0, "calme");
const BEAU = new_adjective_card(0, "beau", [], { ms: "beau", fs: "bel", mp: "beaux", fp: "belles" });
test("Automated adjective form generation", () => {
    expect(PETIT.forms.ms).toBe("petit");
    expect(PETIT.forms.fs).toBe("petite");
    expect(PETIT.forms.mp).toBe("petits");
    expect(PETIT.forms.fp).toBe("petites");

    expect(SURPRIS.forms.ms).toBe("surpris");
    expect(SURPRIS.forms.fs).toBe("surprise");
    expect(SURPRIS.forms.mp).toBe("surpris");
    expect(SURPRIS.forms.fp).toBe("surprises");

    expect(CALME.forms.ms).toBe("calme");
    expect(CALME.forms.fs).toBe("calme");
    expect(CALME.forms.mp).toBe("calmes");
    expect(CALME.forms.fp).toBe("calmes");

    expect(BEAU.forms.ms).toBe("beau");
    expect(BEAU.forms.fs).toBe("bel");
    expect(BEAU.forms.mp).toBe("beaux");
    expect(BEAU.forms.fp).toBe("belles");
})

/* All Cards */
export const ALL_CARDS: FlashCard[] = [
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