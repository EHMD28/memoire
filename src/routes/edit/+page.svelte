<script>
    import { ALL_CARDS } from "$lib/tests/mock-data";
    import TermCard from "$lib/components/edit/TermCard.svelte";
</script>

<h2>Edit Cards</h2>

<div id="term-cards-container">
    {#each ALL_CARDS as flashcard, idx}
        <TermCard {flashcard} {idx} />
    {/each}
</div>

<style>
    h2 {
        text-align: center;
        padding: 1em 0;
    }

    #term-cards-container {
        display: flex;
        flex-direction: column;
        gap: 20px;
    }
</style>
