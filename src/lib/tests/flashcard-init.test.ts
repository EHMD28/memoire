import { new_adjective_card, new_noun_card, new_verb_card, type FlashCard } from "$lib/model/types";
import { expect, test } from "vitest";
import { CHAT, SOEUR, PARLER, CHOISIR, VENDRE, PETIT, SURPRIS, BEAU, CALME } from "$lib/tests/mock-data";

test("Plural noun initialization", () => {
    expect(CHAT.plural).toBe("chats");
    expect(SOEUR.plural).toBe("sœurs");
});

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
