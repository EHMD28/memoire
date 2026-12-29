<script lang="ts">
    import TermCard from "#lib/components/edit/TermCard.svelte";
    import { globalDeck } from "#lib/model/deck.svelte.ts";
    import { new_card, new_noun_card } from "#lib/model/init.ts";

    let fileImportInput: HTMLInputElement;
    let importFiles: FileList | undefined = $state();

    function download_deck() {
        globalDeck.export_deck();
    }

    async function handle_file_change(ev: Event) {
        const input = ev.currentTarget as HTMLInputElement;
        const file = input.files?.[0];
        if (file === undefined) return; // User cancelled file selection.
        const is_ok = await globalDeck.import_deck(file);
        if (!is_ok) {
            alert("Unable to import deck.");
        } else {
            console.log("Imported deck.");
        }
        input.value = ""; // resets the value of the file select element
    }

    function add_card_to_deck() {
        globalDeck.upsert(new_noun_card(-1, "", [], [], "m", false, ""));
    }
</script>

<h2>Edit Cards</h2>
<div id="buttons-container">
    <button class="dark" type="button" onclick={download_deck}>
        Download Deck
    </button>
    <input
        class="hidden"
        type="file"
        bind:this={fileImportInput}
        bind:files={importFiles}
        accept=".json,application/json"
        onchange={handle_file_change}
    />
    <button type="button" class="dark" onclick={() => fileImportInput.click()}>
        Import Deck
    </button>
</div>
<div id="term-cards-container">
    {#each globalDeck.get_all_cards() as flashcard, idx (flashcard)}
        <TermCard {flashcard} {idx} />
    {/each}
    <button id="add-card-btn" onclick={add_card_to_deck}>Add Card</button>
</div>

<style>
    h2 {
        text-align: center;
        padding: 1em 0;
    }

    #buttons-container {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 1em;

        margin: 1em;
    }

    button,
    input {
        background: none;
        border: 1px solid var(--md-sys-color-on-surface);

        font-family: Arial, Helvetica, sans-serif;
        font-size: 14pt;

        padding: 0.5em;
    }

    button:hover:enabled {
        background-color: var(--md-sys-color-surface-container);
        cursor: pointer;
    }

    .hidden {
        display: none;
    }

    #term-cards-container {
        display: flex;
        flex-direction: column;
        align-items: center;
        gap: 20px;
    }

    #add-card-btn {
        width: 80%;
    }
</style>
