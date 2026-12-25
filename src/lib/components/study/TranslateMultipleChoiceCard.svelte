<script lang="ts">
    import "#lib/components/edit/styles.css";
    import { globalDeck } from "#lib/model/deck.svelte.ts";
    import {
        TranslateMultipleChoiceEnToFrGenerator,
        TranslateMultipleFrToEnChoiceGenerator,
        type TranslateMultipleChoiceQuestion,
    } from "#lib/model/questions.ts";
    import { pick_random, shuffle } from "#lib/utils.ts";
    import "./styles.css";

    interface Props {
        question: TranslateMultipleChoiceQuestion;
        index: number;
    }

    let { question, index }: Props = $props();

    // The term in the language used when asking the question.
    const term = $derived(
        question.direction === "fr-en" ? question.card.fr : question.card.en,
    );
    const from = $derived(
        question.direction === "fr-en" ? "French" : "English",
    );
    const to = $derived(question.direction === "fr-en" ? "English" : "French");
    const answer_opts = get_answer_options();

    let is_answered = $state(false);
    let selected = $state("");

    /**
     * Get a list of four answer options. If there are less than four valid terms, then this function will
     * return as many answer options as possible.
     */
    function get_answer_options(): string[] {
        const answer_opts =
            question.direction === "fr-en"
                ? question.card.en
                : [question.card.fr];
        const answer = pick_random(answer_opts);
        const answer_pool =
            question.direction === "fr-en"
                ? globalDeck.get_all_en_terms()
                : globalDeck.get_all_fr_terms();
        const possible_answers = answer_pool.filter(
            (pos_ans) => !answer_opts.some((opt) => opt == pos_ans),
        );
        shuffle(possible_answers);
        const wrong_answers = possible_answers.slice(0, 3);
        const ret = [answer, ...wrong_answers];
        shuffle(ret);
        return ret;
    }

    /**
     * Function to be called when the user chooses an answer.
     */
    function on_submit(ans_opt: string) {
        is_answered = true;
        selected = ans_opt;
    }

    function get_button_color(btn_text: string): string {
        const generator =
            question.direction === "fr-en"
                ? TranslateMultipleFrToEnChoiceGenerator
                : TranslateMultipleChoiceEnToFrGenerator;
        if (!is_answered) {
            return "none";
        } else {
            // Checks to see if the text of this button is the correct answer.
            const is_correct = generator.check(question, btn_text);
            // Checks to see if this is the button that was selected as an answer.
            const was_selected = btn_text === selected;
            if (is_correct) {
                return "green";
            } else if (!is_correct && was_selected) {
                return "red";
            } else {
                return "none";
            }
        }
    }
</script>

<div class="question-card">
    <p class="question-prompt">
        {index + 1}. Translate "{term}" from {from} to {to}
    </p>
    <div class="answers-container">
        {#each answer_opts as ans_opt}
            <button
                type="button"
                style:background-color={get_button_color(ans_opt)}
                onclick={(_) => on_submit(ans_opt)}
                disabled={is_answered}
            >
                {ans_opt}
            </button>
        {/each}
    </div>
</div>

<style>
    .answers-container {
        display: grid;
        grid-template-columns: auto auto;
        gap: 1em;
        margin: 1em;
    }
</style>
