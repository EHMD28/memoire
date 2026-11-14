<script lang="ts">
    import {
        generate_regular_conjugations,
        is_regular_verb,
        new_conjugations,
    } from "$lib/model/init";
    import { AllTenses, AllPronouns, type VerbCard } from "$lib/model/schema";
    import "./styles.css";

    interface Props {
        draft_card: VerbCard;
    }

    const { draft_card = $bindable() }: Props = $props();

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

    function clear_conjugations() {
        const PROMPT = `Are you sure you want to clear all currently saved conjugations?`;
        if (window.confirm(PROMPT)) {
            draft_card.conjugations = new_conjugations();
        }
    }
</script>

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
            {#each AllPronouns as pronoun}
                <tr>
                    <th scope="row">{pronoun}</th>
                    {#each AllTenses as tense}
                        <td>
                            <input
                                type="text"
                                bind:value={
                                    draft_card.conjugations[tense][pronoun]
                                }
                            />
                        </td>
                    {/each}
                </tr>
            {/each}
        </tbody>
    </table>
    <div class="vertical-buttons-container">
        <button type="button" onclick={auto_conjugate}>Auto Conjugate</button>
        <button type="button" onclick={clear_conjugations}
            >Clear Conjugations</button
        >
    </div>
</div>
