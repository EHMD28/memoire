<script lang="ts">
    import "#lib/components/edit/styles.css";
    import {
        NounGenderGenerator,
        type NounGenderQuestion,
    } from "#lib/model/questions.ts";
    import "./styles.css";

    interface Props {
        question: NounGenderQuestion;
        index: number;
    }

    let { question, index }: Props = $props();
    const term = $derived(question.card.fr);

    let is_answered = $state(false);
    let selected = $state("");

    /**
     * Function to be called when the user chooses an answer.
     */
    function on_submit(ans_opt: string) {
        is_answered = true;
        selected = ans_opt;
    }

    function get_button_color(answer: string): string {
        if (!is_answered) {
            return "none";
        } else {
            // Checks to see if the text of this button is the correct answer.
            const is_correct = NounGenderGenerator.check(question, answer);
            // Checks to see if this is the button that was selected as an answer.
            const was_selected = answer === selected;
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
    <p class="question-prompt">{index + 1}. What is the gender of "{term}"?</p>
    <div class="answers-container">
        <button
            type="button"
            style:background-color={get_button_color("m")}
            onclick={(_) => on_submit("m")}
            disabled={is_answered}
        >
            Male
        </button>
        <button
            type="button"
            style:background-color={get_button_color("f")}
            onclick={(_) => on_submit("f")}
            disabled={is_answered}
        >
            Female
        </button>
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
