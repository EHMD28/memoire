<script>
    import ConjugateCard from "#lib/components/study/ConjugateCard.svelte";
    import NounGenderCard from "#lib/components/study/NounGenderCard.svelte";
    import TranslateMultipleChoiceCard from "#lib/components/study/TranslateMultipleChoiceCard.svelte";
    import TranslateWrittenCard from "#lib/components/study/TranslateWrittenCard.svelte";
    import {
        ConjugateGenerator,
        new_question_filters,
        NounGenderGenerator,
        TranslateMultipleChoiceEnToFrGenerator,
        TranslateMultipleFrToEnChoiceGenerator,
        TranslateWrittenEnToFrGenerator,
        TranslateWrittenFrToEnGenerator,
    } from "#lib/model/questions.ts";
    import { CHAT, PARLER } from "#lib/tests/mock-data.ts";

    // TEMP: FOR TESTING PURPOSES
    const q1 = TranslateWrittenFrToEnGenerator.generate(
        CHAT,
        new_question_filters(),
    );
    const q2 = TranslateWrittenEnToFrGenerator.generate(
        CHAT,
        new_question_filters(),
    );
    const q3 = TranslateMultipleFrToEnChoiceGenerator.generate(
        CHAT,
        new_question_filters(),
    );
    const q4 = TranslateMultipleChoiceEnToFrGenerator.generate(
        CHAT,
        new_question_filters(),
    );
    const q5 = ConjugateGenerator.generate(PARLER, new_question_filters());
    const q6 = NounGenderGenerator.generate(CHAT, new_question_filters());
</script>

<h2>Study Terms</h2>

<TranslateWrittenCard question={q1} />
<br />
<TranslateWrittenCard question={q2} />
<br />
<TranslateMultipleChoiceCard question={q3} />
<br />
<TranslateMultipleChoiceCard question={q4} />
<br />
<ConjugateCard question={q5} />
<br />
<NounGenderCard question={q6} />
<br />
