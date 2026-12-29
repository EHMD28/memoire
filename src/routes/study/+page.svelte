<script lang="ts">
    import { globalDeck } from "#lib/model/deck.svelte.ts";
    import { ALL_POS, ALL_TENSES } from "#lib/model/schema.ts";
    import "#lib/components/edit/styles.css";
    import { resolve } from "$app/paths";
    import type { PartOfSpeech } from "#lib/model/schema.ts";
    import {
        ALL_DIRECTIONS,
        ALL_QUESTION_KINDS,
        type QuestionKind,
        type TranslationDirection,
    } from "#lib/model/questions.ts";

    const KIND_TO_UI_TEXT: Record<QuestionKind, string> = {
        "translate-written": "Written",
        "translate-mc": "Multiple Choice",
        conjugate: "Conjugation",
        "noun-gender": "Gender Classification",
    };

    const POS_TO_UI_TEXT: Record<PartOfSpeech, string> = {
        noun: "Noun",
        verb: "Verb",
        adjective: "Adjective",
        phrase: "Phrase",
        other: "Other",
    };

    const DIRECTION_TO_UI_TEXT: Record<TranslationDirection, string> = {
        "fr-en": "French to English",
        "en-fr": "English to French",
    };

    function check_all() {
        set_all_checkboxes(true);
    }

    function uncheck_all() {
        set_all_checkboxes(false);
    }

    function set_all_checkboxes(state: boolean) {
        const dom_checkboxes =
            document.getElementsByClassName("filter-checkbox");
        const checkboxes = Array.from(dom_checkboxes);
        for (const checkbox of checkboxes) {
            if (checkbox instanceof HTMLInputElement) {
                checkbox.checked = state;
            }
        }
    }
</script>

<h1>Select the filters you would like to apply.</h1>

<form action={resolve("/study/questions")} method="GET">
    <h2>Question Categories</h2>
    <div class="checkbox-container">
        {#each ALL_QUESTION_KINDS as kind}
            <div>
                <input
                    class="filter-checkbox"
                    type="checkbox"
                    checked
                    name="kind"
                    id={kind}
                    value={kind}
                />
                <label for={kind}>{KIND_TO_UI_TEXT[kind]}</label>
            </div>
        {/each}
    </div>
    <h2>Parts of Speech</h2>
    <div class="checkbox-container">
        {#each ALL_POS as pos}
            <div>
                <input
                    class="filter-checkbox"
                    type="checkbox"
                    checked
                    name="pos"
                    id={pos}
                    value={pos}
                />
                <label for={pos}>{POS_TO_UI_TEXT[pos]}</label>
            </div>
        {/each}
    </div>
    <h2>Translation Direction</h2>
    <div class="checkbox-container">
        {#each ALL_DIRECTIONS as direction}
            <div>
                <input
                    class="filter-checkbox"
                    type="checkbox"
                    checked
                    name="direction"
                    id={direction}
                    value={direction}
                />
                <label for={direction}>{DIRECTION_TO_UI_TEXT[direction]}</label>
            </div>
        {/each}
    </div>
    <h2>Tags</h2>
    <div class="checkbox-container">
        {#each globalDeck.get_all_tags() as tag}
            <div>
                <input
                    class="filter-checkbox"
                    type="checkbox"
                    checked
                    name="tag"
                    id={tag}
                    value={tag}
                />
                <label for={tag}>{tag}</label>
            </div>
        {:else}
            <p>none</p>
        {/each}
    </div>
    <h2>Verb Tenses</h2>
    <div class="checkbox-container">
        {#each ALL_TENSES as tense}
            <div>
                <input
                    class="filter-checkbox"
                    type="checkbox"
                    checked
                    name="tense"
                    id={tense}
                    value={tense}
                />
                <label for={tense}>{tense}</label>
            </div>
        {/each}
    </div>
    <div id="buttons-container">
        <button type="button" onclick={check_all}>Check All</button>
        <button type="button" onclick={uncheck_all}>Uncheck All</button>
        <button type="submit">Start</button>
    </div>
</form>

<style>
    label {
        font-size: 16pt;
    }

    form {
        display: flex;
        flex-direction: column;
        gap: 1em;

        border: 1px solid white;
        padding: 1em;
    }

    .checkbox-container {
        display: flex;
        flex-direction: row;
        flex-wrap: wrap;
        gap: 1em;
    }

    #buttons-container {
        display: grid;
        grid-template-columns: auto auto auto;
        gap: 1.5em;
    }
</style>
