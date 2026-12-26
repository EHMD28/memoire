<script lang="ts">
    import { QuestionGenerator, type Question } from "#lib/model/questions.ts";
    import type { PageProps } from "./$types";
    import "#lib/components/edit/styles.css";
    import QuestionCard from "#lib/components/study/QuestionCard.svelte";
    import _ from "lodash";

    const { data }: PageProps = $props();
    const { filters } = $derived(data);

    const questions: Question[] = $state([]);
    const generator = $derived(new QuestionGenerator(filters));

    function add_new_question() {
        let new_question = generator.new_question();
        const MAX_TRIES = 50;
        let try_count = 1;
        while (!is_unique_question(new_question)) {
            if (try_count >= MAX_TRIES) break;
            new_question = generator.new_question();
            try_count++;
        }
        if (try_count === MAX_TRIES) {
            window.alert("Every type of question has already been answered.");
            return;
        }
        questions.push(new_question);
    }

    function is_unique_question(question: Question): boolean {
        return !questions.some((q) => _.isEqual(q, question));
    }
</script>

<div id="questions-container">
    {#each questions as question, index}
        <QuestionCard {question} {index} />
    {/each}
    <button type="button" onclick={add_new_question}> New Question + </button>
</div>

<style>
    #questions-container {
        display: flex;
        flex-direction: column;
        gap: 1em;

        margin: 2em;
    }
</style>
