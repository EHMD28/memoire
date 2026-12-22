<script lang="ts">
    import type { NounCard } from "#lib/model/schema.ts";
    import "./styles.css";

    interface Props {
        idx: number;
        draft_card: NounCard;
    }

    const { idx, draft_card = $bindable() }: Props = $props();
</script>

<label for="{idx}-noun-gender-input">Noun Gender</label>
<select
    name="{idx}-noun-gender-input"
    id="{idx}-noun-gender-input"
    bind:value={draft_card.gender}
>
    <option value="m">Male</option>
    <option value="f">Female</option>
</select>
