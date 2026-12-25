import { QuestionGenerator, type Question, type GeneratorFilters } from "./questions";

interface QuestionState {
    /** The question being answered. */
    question: Question;
    /** Whether or not the user correctly answered the question. */
    correct: boolean;
}

class Session {
    generator: QuestionGenerator;
    questions: QuestionState[];

    constructor(filters: GeneratorFilters) {
        this.generator = new QuestionGenerator(filters);
        this.questions = []
    }
}