import { new_generator_filters, type GeneratorFilters, type QuestionKind, type TranslationDirection } from "./model/questions";

export function parse_filters(params: URLSearchParams): GeneratorFilters {
    const kinds = params.getAll("kind");
    const directions = params.getAll("direction");
    const tags = params.getAll("tag");
    const tenses = params.getAll("tense");
    return new_generator_filters({
        kinds: new Set(kinds as QuestionKind[]),
        direction: new Set(directions as TranslationDirection[]),
        tags: new Set(tags),
        tenses: new Set(tenses)
    })
}