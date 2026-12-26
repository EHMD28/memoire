<script lang="ts">
    import type { NounCard } from "#lib/model/schema.ts";
    import "./styles.css";

    interface Props {
        idx: number;
        draft_card: NounCard;
    }

    const { idx, draft_card = $bindable() }: Props = $props();
</script>

<div id="noun-details-container">
    <div>
        <label for="{idx}-plural-noun">Plural</label>
        <input
            type="text"
            name="{idx}-plural-noun"
            id="{idx}-plural-noun"
            bind:value={draft_card.plural}
        />
    </div>
    <div>
        <label for="{idx}-noun-gender-input">Noun Gender</label>
        <select
            name="{idx}-noun-gender-input"
            id="{idx}-noun-gender-input"
            bind:value={draft_card.gender}
        >
            <option value="m">Male</option>
            <option value="f">Female</option>
        </select>
    </div>
    <div>
        <input
            type="checkbox"
            name="h-muet"
            id="{idx}-h-muet"
            bind:checked={draft_card.has_h_muet}
        />
        <label for="{idx}-h-muet">Has a muted H</label>
    </div>
</div>

<style>
    #noun-details-container {
        display: flex;
        flex-direction: row;
        align-items: center;
        gap: 1.5em;
    }
</style>
