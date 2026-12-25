<script lang="ts">
    import type { PageProps } from "./$types";

    const { data }: PageProps = $props();
    const { filters } = $derived(data);
</script>

<p>{[...filters.kinds]}</p>
<p>{[...filters.direction]}</p>
<p>{[...filters.tags]}</p>
<p>{[...filters.tenses]}</p>
