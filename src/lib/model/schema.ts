import * as z from "zod";

const NounGenderSchema = z.enum(["m", "f"]);
export const ALL_PRONOUNS: readonly string[] = ["je", "tu", "il", "nous", "vous", "ils"];
const PronounSchema = z.enum(ALL_PRONOUNS);
export const ALL_TENSES: readonly string[] = ["présent", "imparfait", "passé simple", "futur simple"];
const TenseSchema = z.enum(ALL_TENSES);
const AuxiliaryVerbSchema = z.enum(["avoir", "être"]);

const ConjugationsSchema = z.record(
    TenseSchema,
    z.record(PronounSchema, z.string())
)

const AdjectiveFormsSchema = z.object({
    /** Male singular form. */
    ms: z.string(),
    /** Female singular form. */
    fs: z.string(),
    /** Male plural form. */
    mp: z.string(),
    /** Female plural form. */
    fp: z.string(),
})

/**
 * This schema serves as the base for all types of flash cards.
 */
const BaseCardSchema = z.object({
    /** The index of the card within the deck. */
    index: z.number(),
    /** The French term, including proper accent marks. */
    fr: z.string(),
    /** The list of valid English translations for the given French term. */
    en: z.array(z.string()),
    /** A list of tags which can be used to filter out specific cards from the deck. */
    tags: z.array(z.string()),
});

const NounCardSchema = BaseCardSchema.extend({
    /** Part of speech */
    pos: z.literal("noun"),
    /** The gender of the noun. */
    gender: NounGenderSchema,
    /** Whether or not the noun begins with an h muet. */
    has_h_muet: z.boolean(),
    /** The plural form of the noun. */
    plural: z.string(),
});

const VerbCardSchema = BaseCardSchema.extend({
    /** Part of speech */
    pos: z.literal("verb"),
    /** The auxillary verb for this verb. */
    aux_verb: AuxiliaryVerbSchema,
    /** Whether or not this verb is reflexive. */
    reflexive: z.boolean(),
    /** The a dictionary contianing conjugations of the verb for each tense and pronoun. */
    conjugations: ConjugationsSchema,
});

const AdjectiveCardSchema = BaseCardSchema.extend({
    /** Part of speech */
    pos: z.literal("adjective"),
    /** The male/female singular/plural forms of the adjective. */
    forms: AdjectiveFormsSchema,
});

const PhraseCardSchema = BaseCardSchema.extend({
    /** Part of speech */
    pos: z.literal("phrase"),
});

const OtherCardSchema = BaseCardSchema.extend({
    /** Part of speech */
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

export type NounGender = z.infer<typeof NounGenderSchema>;
export type Pronoun = z.infer<typeof PronounSchema>;
export type Conjugations = z.infer<typeof ConjugationsSchema>;
export type Tense = z.infer<typeof TenseSchema>;
export type AdjectiveForms = z.infer<typeof AdjectiveFormsSchema>;
export type AuxiliaryVerb = z.infer<typeof AuxiliaryVerbSchema>;
export type NounCard = z.infer<typeof NounCardSchema>;
export type VerbCard = z.infer<typeof VerbCardSchema>;
export type AdjectiveCard = z.infer<typeof AdjectiveCardSchema>;
export type PhraseCard = z.infer<typeof PhraseCardSchema>;
export type OtherCard = z.infer<typeof OtherCardSchema>;
export type FlashCard = z.infer<typeof FlashCardSchema>;
export type PartOfSpeech = FlashCard["pos"];
export type DeckSchemaType = z.infer<typeof DeckSchema>;

export const ALL_POS: PartOfSpeech[] = ["noun", "verb", "adjective", "phrase", "other"];
