<script lang="ts">
    import {
        generate_regular_adjective_forms,
        new_adjective_forms,
    } from "#lib/model/init.ts";
    import type { AdjectiveCard } from "#lib/model/schema.ts";
    import "./styles.css";

    interface Props {
        draft_card: AdjectiveCard;
    }

    const { draft_card = $bindable() }: Props = $props();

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

    function clear_adj_forms() {
        const PROMPT = `Are you sure you want to clear all currently adjective forms?`;
        if (window.confirm(PROMPT)) {
            draft_card.forms = new_adjective_forms();
        }
    }
</script>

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
                    <input type="text" bind:value={draft_card.forms.ms} />
                </td>
                <td>
                    <input type="text" bind:value={draft_card.forms.mp} />
                </td>
            </tr>
            <tr>
                <th scope="row">Female</th>
                <td>
                    <input type="text" bind:value={draft_card.forms.fs} />
                </td>
                <td>
                    <input type="text" bind:value={draft_card.forms.fp} />
                </td>
            </tr>
        </tbody>
    </table>
    <div class="vertical-buttons-container">
        <button type="button" onclick={auto_fill_adj_forms}>Auto Fill</button>
        <button type="button" onclick={clear_adj_forms}>Clear</button>
    </div>
</div>
