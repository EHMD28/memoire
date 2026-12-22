<script lang="ts">
    import { type FlashCard } from "#lib/model/schema.ts";
    import {
        new_adjective_forms,
        new_card,
        new_conjugations,
    } from "#lib/model/init.ts";
    import dropdownArrowDown from "#lib/assets/app-icons/dropdown-arrow-down.svg";
    import dropdownArrowUp from "#lib/assets/app-icons/dropdown-arrow-up.svg";
    import saveIcon from "#lib/assets/app-icons/save.svg";
    import deleteIcon from "#lib/assets/app-icons/delete.svg";
    import undoIcon from "#lib/assets/app-icons/undo.svg";
    import editIcon from "#lib/assets/app-icons/pencil.svg";
    import circledXIcon from "#lib/assets/app-icons/circled-x.svg";
    import { globalDeck } from "#lib/model/deck.svelte.ts";
    import VerbDetails from "./VerbDetails.svelte";
    import NounDetails from "./NounDetails.svelte";
    import AdjectiveDetails from "./AdjectiveDetails.svelte";
    import "./styles.css";

    interface Props {
        flashcard: FlashCard;
        idx: number;
    }

    const { flashcard: ref_card, idx }: Props = $props();

    let edit_tags_dialog: HTMLDialogElement;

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
            .map((s) => s.trim().toLowerCase())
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
            Array.from(draft_card.tags),
        );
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

    function get_sorted_tags(): string[] {
        return Array.from(draft_card.tags).toSorted((a, b) =>
            a.localeCompare(b),
        );
    }

    function show_edit_tags_dialog() {
        console.debug("Opened dialog.");
        edit_tags_dialog.showModal();
    }

    function set_tag(tag: string, checked: boolean) {
        const tags = new Set(draft_card.tags);
        if (checked) tags.add(tag);
        else tags.delete(tag);
        draft_card.tags = tags; // reassigning triggers the UI update
    }
    /** Retrieves a list of all global and local tags. */
    function get_all_tags(): string[] {
        const tags = globalDeck.get_all_tags();
        tags.push(...draft_card.tags);
        return Array.from(new Set(tags));
    }

    function edit_global_tag(tag: string) {
        const PROMPT = `What would you like to change "${tag}" to?`;
        const response = window.prompt(PROMPT, tag);
        if (response !== null && response !== "") {
            globalDeck.update_tag(tag, response);
        }
    }

    function delete_global_tag(tag: string) {
        const PROMPT =
            "Are you sure you want to delete this tag? This will affect ALL terms.";
        if (confirm(PROMPT)) {
            globalDeck.remove_tag(tag);
        }
    }

    function add_new_tag() {
        const PROMPT = "Enter the name of the tag you would like to add.";
        const response = window.prompt(PROMPT);
        if (response !== null && response !== "") {
            draft_card.tags.add(response.toLowerCase());
        }
    }

    function close_edit_tags_dialog() {
        edit_tags_dialog.close();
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
            <NounDetails {idx} bind:draft_card />
        {:else if draft_card.pos == "adjective"}
            <AdjectiveDetails bind:draft_card />
        {:else if draft_card.pos == "verb"}
            <VerbDetails bind:draft_card />
        {/if}
        <div class="tags-container">
            <p>Tags:</p>
            {#each get_sorted_tags() as tag}
                <span class="tag">{tag}</span>
            {/each}
            <button class="tag" type="button" onclick={show_edit_tags_dialog}>
                Edit Tags
            </button>
        </div>
        <dialog class="dark" bind:this={edit_tags_dialog}>
            <h3>Edit Tags</h3>
            {#each get_all_tags() as tag}
                <div class="tags-checkbox-row">
                    <input
                        type="checkbox"
                        name="{tag}-cb"
                        id="{tag}-cb"
                        value={tag}
                        onchange={(e) => set_tag(tag, e.currentTarget.checked)}
                    />
                    <label for="{tag}-cb">{tag}</label>
                    <button
                        type="button"
                        class="action-icon"
                        onclick={() => edit_global_tag(tag)}
                    >
                        <img src={editIcon} alt="Edit {tag}." />
                    </button>
                    <button
                        type="button"
                        class="action-icon"
                        onclick={() => delete_global_tag(tag)}
                    >
                        <img
                            src={circledXIcon}
                            alt="Delete {tag} from tags list." /* The error occurs on this line. */
                        />
                    </button>
                </div>
            {/each}
            <br />
            <button type="button" onclick={add_new_tag}>Add New Tag</button>
            <br />
            <button type="button" onclick={close_edit_tags_dialog}>
                Close
            </button>
        </dialog>
    </div>
</div>

<style>
    .tags-container {
        display: flex;
        flex-direction: row;
        gap: 1em;

        margin: 1em 0;
    }

    .tag {
        border: 1px solid white;
        border-radius: 20% / 50%;
        padding: 0.5em;

        font-size: 10pt;
    }

    /* Edit tags button */
    button.tag {
        font-weight: bolder;
    }

    dialog {
        position: fixed;
        top: 50%;
        left: 50%;
        transform: translate(-50%, -50%);

        background-color: var(--md-sys-color-surface);

        padding: 1em;
    }

    dialog label,
    dialog button {
        font-size: 12pt;
        line-height: 200%;
        color: var(--md-sys-color-on-surface);
    }
</style>
