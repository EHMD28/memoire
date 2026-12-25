<script lang="ts">
    import type { Question } from "#lib/model/questions.ts";
    import ConjugateCard from "./ConjugateCard.svelte";
    import NounGenderCard from "./NounGenderCard.svelte";
    import TranslateMultipleChoiceCard from "./TranslateMultipleChoiceCard.svelte";
    import TranslateWrittenCard from "./TranslateWrittenCard.svelte";

    interface Props {
        question: Question;
        index: number;
    }

    const { question, index }: Props = $props();
</script>

{#if question.kind === "translate-written"}
    <TranslateWrittenCard {question} {index} />
{:else if question.kind === "translate-mc"}
    <TranslateMultipleChoiceCard {question} {index} />
{:else if question.kind === "conjugate"}
    <ConjugateCard {question} {index} />
{:else if question.kind === "noun-gender"}
    <NounGenderCard {question} {index} />
{/if}
