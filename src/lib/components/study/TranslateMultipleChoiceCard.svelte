<script lang="ts">
    import "#lib/components/edit/styles.css";
    import { globalDeck } from "#lib/model/deck.svelte.ts";
    import { type TranslateMultipleChoiceQuestion } from "#lib/model/questions.ts";
    import { pick_random, shuffle } from "#lib/utils.ts";
    import "./styles.css";

    interface Props {
        question: TranslateMultipleChoiceQuestion;
    }

    let { question }: Props = $props();

    // The term in the language used when asking the question.
    const term = $derived(
        question.direction === "fr-en" ? question.card.fr : question.card.en,
    );
    const from = $derived(
        question.direction === "fr-en" ? "French" : "English",
    );
    const to = $derived(question.direction === "fr-en" ? "English" : "French");
    const answer_opts = get_answer_options();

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
</script>

<div class="question-card">
    <p class="question-prompt">Translate "{term}" from {from} to {to}</p>
    <div class="answers-container">
        {#each answer_opts as ans_opt}
            <button type="button">{ans_opt}</button>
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
