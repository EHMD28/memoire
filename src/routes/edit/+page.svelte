<script lang="ts">
    import TermCard from "$lib/components/edit/TermCard.svelte";
    import { globalDeck } from "$lib/model/deck.svelte";
    import { new_card, new_noun_card } from "$lib/model/init";

    let importFileInput: HTMLInputElement;
    let importFile: File | undefined = $state();

    function download_deck() {
        globalDeck.export_deck();
    }

    async function import_deck() {
        importFileInput.click();
        if (typeof importFile !== "undefined") {
            await globalDeck.import_deck(importFile);
            alert("Succesfully imported deck!");
        }
    }

    function add_card_to_deck() {
        globalDeck.upsert(new_noun_card(-1, "", [], [], "m", ""));
    }
</script>

<h2>Edit Cards</h2>
<div id="buttons-container">
    <button class="dark" type="button" onclick={download_deck}
        >Download Deck</button
    >
    <input
        class="hidden"
        type="file"
        bind:this={importFileInput}
        bind:value={importFile}
        accept=".json,application/json"
    />
    <button type="button" class="dark" onclick={import_deck}>Import Deck</button
    >
</div>
<div id="term-cards-container">
    {#each globalDeck.getAllCards() as flashcard, idx}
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

    button:hover {
        background-color: var(--md-sys-color-surface-container);
        cursor: pointer;
    }

    .hidden {
        display: none;
    }

    #term-cards-container {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }

    #add-card-btn {
        width: 80%;
    }
</style>
