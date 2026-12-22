import { expect, test } from "vitest";
import { CHAT, SOEUR, PARLER, CHOISIR, VENDRE, PETIT, SURPRIS, BEAU, CALME } from "#lib/tests/mock-data.ts";

test("Plural noun initialization", () => {
    expect(CHAT.plural).toBe("chats");
    expect(SOEUR.plural).toBe("sœurs");
});

test("Automated verb conjugation", () => {
    expect(PARLER.conjugations["présent"].je).toBe("parle");
    expect(PARLER.conjugations["présent"].tu).toBe("parles");
    expect(PARLER.conjugations["présent"].il).toBe("parle");
    expect(PARLER.conjugations["présent"].nous).toBe("parlons");
    expect(PARLER.conjugations["présent"].vous).toBe("parlez");
    expect(PARLER.conjugations["présent"].ils).toBe("parlent");

    expect(CHOISIR.conjugations["présent"].je).toBe("choisis");
    expect(CHOISIR.conjugations["présent"].tu).toBe("choisis");
    expect(CHOISIR.conjugations["présent"].il).toBe("choisit");
    expect(CHOISIR.conjugations["présent"].nous).toBe("choisissons");
    expect(CHOISIR.conjugations["présent"].vous).toBe("choisissez");
    expect(CHOISIR.conjugations["présent"].ils).toBe("choisissent");

    expect(VENDRE.conjugations["présent"].je).toBe("vends");
    expect(VENDRE.conjugations["présent"].tu).toBe("vends");
    expect(VENDRE.conjugations["présent"].il).toBe("vend");
    expect(VENDRE.conjugations["présent"].nous).toBe("vendons");
    expect(VENDRE.conjugations["présent"].vous).toBe("vendez");
    expect(VENDRE.conjugations["présent"].ils).toBe("vendent");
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
