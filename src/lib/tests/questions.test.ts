import { new_question_filters, QuestionGenerator } from "$lib/model/questions";

const filters = new_question_filters();
const generator = new QuestionGenerator(filters);