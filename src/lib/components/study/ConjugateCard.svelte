<script lang="ts">
    import "#lib/components/edit/styles.css";
    import "./styles.css";
    import {
        ConjugateGenerator,
        type ConjugateQuestion,
    } from "#lib/model/questions.ts";
    import { clear_focus } from "#lib/utils.ts";

    interface Props {
        question: ConjugateQuestion;
        index: number;
    }

    let { question, index }: Props = $props();
    const term = $derived(question.card.fr);
    const tense = $derived(question.tense);
    const pronoun = $derived(question.pronoun);

    let user_input = $state("");
    let border_color = $state("white");
    // Has the user entered the correct answer yet?
    let is_correct = $state(false);

    function handle_key_input(ev: KeyboardEvent) {
        if (ev.key === "Enter") {
            check_answer();
            clear_focus();
        }
    }

    function check_answer() {
        if (ConjugateGenerator.check(question, user_input)) {
            border_color = "green";
            is_correct = true;
        } else {
            border_color = "red";
        }
    }
</script>

<div class="question-card">
    <p class="question-prompt">
        {index + 1}. Conjugate "{term}" in the {tense} tense using the pronoun "{pronoun}"
    </p>
    <div class="question-card-inputs">
        <input
            type="text"
            style:border-color={border_color}
            bind:value={user_input}
            onkeypress={handle_key_input}
            disabled={is_correct}
        />
        <button onclick={check_answer}>Check Answer</button>
    </div>
</div>

<style>
    .question-card-inputs {
        display: grid;
        grid-template-columns: 9fr 1fr;
    }

    input,
    button {
        margin: 1em;
        border: 1px solid white;

        font-size: 16pt;
    }
</style>
