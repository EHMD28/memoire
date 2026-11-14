<script lang="ts">
    import {
        type FlashCard,
        type Pronoun,
        type Tense,
    } from "$lib/model/schema";
    import {
        generate_regular_adjective_forms,
        generate_regular_conjugations,
        is_regular_verb,
        new_adjective_forms,
        new_card,
        new_conjugations,
    } from "$lib/model/init";
    import dropdownArrowDown from "$lib/assets/app-icons/dropdown-arrow-down.svg";
    import dropdownArrowUp from "$lib/assets/app-icons/dropdown-arrow-up.svg";
    import saveIcon from "$lib/assets/app-icons/save.svg";
    import deleteIcon from "$lib/assets/app-icons/delete.svg";
    import undoIcon from "$lib/assets/app-icons/undo.svg";
    import { globalDeck } from "$lib/model/deck.svelte";

    interface Props {
        flashcard: FlashCard;
        idx: number;
    }

    const { flashcard: ref_card, idx }: Props = $props();

    // TODO: Remove and use schema definition directly instead.
    const ALL_PRONOUNS: Pronoun[] = ["je", "tu", "il", "nous", "vous", "ils"];
    const ALL_TENSES: Tense[] = [
        "présent",
        "imparfait",
        "passé simple",
        "futur simple",
    ];

    let isCollapsed = $state(true);
    let en_input = $derived(ref_card.en.join(", "));
    let selected_pos = $derived(ref_card.pos);
    // svelte-ignore state_referenced_locally
    let draft_card = $state($state.snapshot(ref_card));
    // Does the current state of `draft_card` match the state of `card` (which is directly from the deck).
    let isChanged = $derived(
        JSON.stringify(draft_card) !== JSON.stringify(ref_card) ||
            parse_en_input().toString() !== ref_card.en.toString(),
    );

    function parse_en_input(): string[] {
        return en_input
            .split(",")
            .map((s) => s.trim().toLocaleLowerCase())
            .filter(Boolean);
    }

    /**
     * Verifies that the user knows that changing the part of speech will discard all
     * POS-specific data.
     */
    function handle_pos_change() {
        // Whether or not the verb conjugations or the adjective forms are the same as the defaults.
        // Noun gender is ignored because it's trivial to change.
        let has_default_metadata = true;
        switch (draft_card.pos) {
            case "verb":
                has_default_metadata =
                    JSON.stringify(draft_card.conjugations) ==
                    JSON.stringify(new_conjugations());
                break;
            case "adjective":
                has_default_metadata =
                    JSON.stringify(draft_card.forms) ==
                    JSON.stringify(new_adjective_forms());
                break;
        }
        const metadata_type =
            draft_card.pos == "verb" ? "conjugation" : "forms";
        const PROMPT = `Are you sure you want to change this card's part of speech? This will override all currently saved ${metadata_type} data.`;
        // Prompt the user before deleting card specific data.
        if (!has_default_metadata) {
            if (!window.confirm(PROMPT)) {
                selected_pos = draft_card.pos;
                return; // exit early
            }
        }
        draft_card = new_card(
            selected_pos,
            draft_card.id,
            draft_card.fr,
            draft_card.en,
            draft_card.tags,
        );
    }

    /**
     * Automtaically fills in adjective forms according to standard rules.
     */
    function auto_fill_adj_forms() {
        const PROMPT =
            "Are you sure you want to use the automatic adjective form fill feature? This will overwrite all currently saved adjective forms for this card.";
        if (window.confirm(PROMPT) && draft_card.pos === "adjective") {
            draft_card.forms = generate_regular_adjective_forms(draft_card.fr);
        }
    }

    /**
     * Conjugates verb according to regular verb patterns.
     */
    function auto_conjugate() {
        const PROMPT =
            "Are you sure you want to use the automatic conjugation feature? This will overwrite all currently saved conjugations for this card.";
        if (window.confirm(PROMPT) && draft_card.pos === "verb") {
            if (is_regular_verb(draft_card.fr)) {
                draft_card.conjugations = generate_regular_conjugations(
                    draft_card.fr,
                );
            } else {
                alert("The provided verb is irregular.");
            }
        }
    }

    /**
     * Sets all conjugations or adjective to an empty string.
     */
    function clear_forms() {
        const forms_type =
            draft_card.pos === "verb" ? "conjugations" : "adjective forms";
        const PROMPT = `Are you sure you want to clear all currently saved ${forms_type}?`;
        if (window.confirm(PROMPT)) {
            if (draft_card.pos == "verb") {
                draft_card.conjugations = new_conjugations();
            } else if (draft_card.pos == "adjective") {
                draft_card.forms = new_adjective_forms();
            }
        }
    }

    /**
     * Save all edits to the deck.
     */
    function save_to_deck() {
        // Create a list of the EN terms using the input.
        draft_card.en = parse_en_input();
        globalDeck.upsert(draft_card);
    }

    function discard_changes() {
        const PROMPT = "Would you like to discard all unsaved changes?";
        if (confirm(PROMPT)) {
            draft_card = $state.snapshot(ref_card);
        }
    }

    function delete_card() {
        const PROMPT =
            "Are you sure you want to delete this card? This action cannot be undone.";
        if (confirm(PROMPT)) {
            globalDeck.remove_by_id(draft_card.id);
        }
    }
</script>

<div class="term-card dark">
    <div class="card-info">
        <div>
            <label for="{idx}-fr-input">French</label>
            <input
                name="{idx}-fr-input"
                id="{idx}-fr-input"
                type="text"
                bind:value={draft_card.fr}
            />
        </div>
        <div>
            <label for="{idx}-en-input">English</label>
            <input
                name="{idx}-en-input"
                id="{idx}-en-input"
                type="text"
                bind:value={en_input}
            />
        </div>
        <div>
            <label for="{idx}-pos-select">Part of Speech</label>
            <select
                class="dark"
                name="{idx}-pos-select"
                id="{idx}-pos-select"
                disabled={!isCollapsed}
                bind:value={selected_pos}
                onchange={handle_pos_change}
            >
                <option value="noun">Noun</option>
                <option value="verb">Verb</option>
                <option value="adjective">Adjective</option>
                <option value="phrase">Phrase</option>
                <option value="other">Other</option>
            </select>
        </div>
        <div class="action-icons-container">
            <button
                class="dark action-icon"
                type="button"
                onclick={save_to_deck}
                disabled={!isChanged}
                class:disabled={!isChanged}
            >
                <img src={saveIcon} alt="Save button." />
            </button>
            <button
                class="dark action-icon"
                type="button"
                onclick={discard_changes}
            >
                <img src={undoIcon} alt="Discard changes button." />
            </button>
            <button
                type="button"
                class="dark action-icon"
                onclick={delete_card}
            >
                <img src={deleteIcon} alt="Delete card button." />
            </button>
        </div>
        <button
            class="dark"
            type="button"
            onclick={() => (isCollapsed = !isCollapsed)}
            disabled={ref_card.pos == "other"}
        >
            {#if isCollapsed}
                <img src={dropdownArrowDown} alt="Dropdown arrow." />
            {:else}
                <img src={dropdownArrowUp} alt="Dropdown arrow." />
            {/if}
        </button>
    </div>
    <div class="card-details" hidden={isCollapsed}>
        {#if draft_card.pos == "noun"}
            <label for="{idx}-noun-gender-input">Noun Gender</label>
            <select
                name="{idx}-noun-gender-input"
                id="{idx}-noun-gender-input"
                bind:value={draft_card.gender}
            >
                <option value="m">Male</option>
                <option value="f">Female</option>
            </select>
        {:else if draft_card.pos == "adjective"}
            <div class="table-and-controls-container">
                <table>
                    <caption>Adjective Forms</caption>
                    <thead>
                        <tr>
                            <th scope="col">Gender</th>
                            <th scope="col">Singular</th>
                            <th scope="col">Plural</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <th scope="row">Male</th>
                            <td>
                                <input
                                    type="text"
                                    bind:value={draft_card.forms.ms}
                                />
                            </td>
                            <td>
                                <input
                                    type="text"
                                    bind:value={draft_card.forms.mp}
                                />
                            </td>
                        </tr>
                        <tr>
                            <th scope="row">Female</th>
                            <td>
                                <input
                                    type="text"
                                    bind:value={draft_card.forms.fs}
                                />
                            </td>
                            <td>
                                <input
                                    type="text"
                                    bind:value={draft_card.forms.fp}
                                />
                            </td>
                        </tr>
                    </tbody>
                </table>
                <div class="vertical-buttons-container">
                    <button type="button" onclick={auto_fill_adj_forms}
                        >Auto Fill</button
                    >
                    <button type="button" onclick={clear_forms}>Clear</button>
                </div>
            </div>
        {:else if draft_card.pos == "verb"}
            <div class="table-and-controls-container">
                <table>
                    <caption>Conjugations</caption>
                    <thead>
                        <tr>
                            <th scope="col">pronoun</th>
                            <th scope="col">présent</th>
                            <th scope="col">imparfait</th>
                            <th scope="col">passé simple</th>
                            <th scope="col">futur simple</th>
                        </tr>
                    </thead>
                    <tbody>
                        {#each ALL_PRONOUNS as pronoun}
                            <tr>
                                <th scope="row">{pronoun}</th>
                                {#each ALL_TENSES as tense}
                                    <td>
                                        <input
                                            type="text"
                                            bind:value={
                                                draft_card.conjugations[tense][
                                                    pronoun
                                                ]
                                            }
                                        />
                                    </td>
                                {/each}
                            </tr>
                        {/each}
                    </tbody>
                </table>
                <div class="vertical-buttons-container">
                    <button type="button" onclick={auto_conjugate}
                        >Auto Conjugate</button
                    >
                    <button type="button" onclick={clear_forms}
                        >Clear Conjugations</button
                    >
                </div>
            </div>
        {/if}
    </div>
</div>

<style>
    .term-card {
        width: 75%;
        padding: 20px 50px;

        border: 1px solid var(--md-sys-color-on-surface);
    }

    .card-info {
        display: flex;
        flex-direction: row;

        justify-content: space-between;
        align-items: center;
    }

    .card-details {
        padding: 20px 0;
    }

    select,
    option,
    button,
    input {
        background: none;
        border: 1px solid var(--md-sys-color-on-surface);

        font-family: Arial, Helvetica, sans-serif;
        font-size: 10pt;
    }

    option {
        background: black;
    }

    button {
        font-size: 14pt;
        padding: 10px;
    }

    button:hover {
        background-color: var(--md-sys-color-surface-container);
        cursor: pointer;
    }

    .action-icons-container {
        display: flex;
        flex-direction: row;
    }

    .action-icon {
        border: none;
    }

    .action-icon.disabled {
        filter: brightness(0.5);
    }

    input {
        line-height: 200%;
        padding: 0 5px;
    }

    table {
        border-spacing: 2em 0.5em;
    }

    .table-and-controls-container {
        display: flex;
        flex-direction: row;
    }

    .vertical-buttons-container {
        display: flex;
        flex-direction: column;
        justify-content: space-around;
    }
</style>
