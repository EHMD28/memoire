import * as z from "zod";

const NounGenderSchema = z.enum(["m", "f"]);
export const AllPronouns = ["je", "tu", "il", "nous", "vous", "ils"];
const PronounSchema = z.enum(AllPronouns);
export const AllTenses = ["présent", "imparfait", "passé simple", "futur simple"];
const TenseSchema = z.enum(AllTenses);
const AuxiliaryVerbSchema = z.enum(["avoir", "être"]);

const ConjugationsSchema = z.record(
    TenseSchema,
    z.record(PronounSchema, z.string())
)

const AdjectiveFormsSchema = z.object({
    ms: z.string(), // male singular
    fs: z.string(), // female singular
    mp: z.string(), // male plural
    fp: z.string(), // female plural
})

const BaseCardSchema = z.object({
    id: z.number(),
    fr: z.string(),
    en: z.array(z.string()),
    // TODO: Change from array to Set.
    tags: z.array(z.string()),
});

const NounCardSchema = BaseCardSchema.extend({
    pos: z.literal("noun"),
    gender: NounGenderSchema,
    plural: z.string(),
});

const VerbCardSchema = BaseCardSchema.extend({
    pos: z.literal("verb"),
    aux_verb: AuxiliaryVerbSchema,
    reflexive: z.boolean(),
    conjugations: ConjugationsSchema,
});

const AdjectiveCardSchema = BaseCardSchema.extend({
    pos: z.literal("adjective"),
    forms: AdjectiveFormsSchema,
});

const PhraseCardSchema = BaseCardSchema.extend({
    pos: z.literal("phrase"),
});

const OtherCardSchema = BaseCardSchema.extend({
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

// type TranslationDirection = "fr-en" | "en-fr"
// type TranslateWrittenQuestion = { kind: "translate-written"; card: FlashCard; direction: TranslationDirection; };
// type TranslateMultipleChoiceQuestion = { kind: "translate-mc"; card: FlashCard; direction: TranslationDirection, options: string[]; answerIdx: number };
// type ConjugateQuestion = { kind: "conjugate"; card: VerbCard; tense: Tense; pronoun: Pronoun };
// type NounGenderQuestion = { kind: "noun-gender"; card: NounCard };
// export type Question = TranslateWrittenQuestion | TranslateMultipleChoiceQuestion | ConjugateQuestion | NounGenderQuestion;

// type QuestionResult = { isCorrect: boolean, expected: string };
// interface QuestionGeneratorTemplate<Q extends Question = Question> {
//     kind: Q["kind"],
//     /** Returns true if the card provided is applicable for this kind of question. */
//     applies(card: FlashCard): boolean;
//     /** Generates a new question using the provided question type and card. */
//     generate(card: FlashCard): Q;
//     /** Checks to see if the provided answer is correct for the given question */
//     check(q: Question, answer: string): QuestionResult;
// }
