<script lang="ts">
    import { type FlashCard } from "$lib/model/types";
    import dropdownArrowDown from "$lib/assets/app-icons/dropdown-arrow-down.svg";
    import dropdownArrowUp from "$lib/assets/app-icons/dropdown-arrow-up.svg";

    interface Props {
        flashcard: FlashCard;
        idx: number;
    }

    const { flashcard: card, idx }: Props = $props();
    let isCollapsed = $state(true);
</script>

<div class="term-card dark">
    <div class="card-info">
        <div>
            <label for="{idx}-fr-input">French</label>
            <input
                name="{idx}-fr-input"
                id="{idx}-fr-input"
                type="text"
                value={card.fr}
            />
        </div>
        <div>
            <label for="{idx}-en-input">English</label>
            <input
                name="{idx}-en-input"
                id="{idx}-en-input"
                type="text"
                value={card.en.join(", ")}
            />
        </div>
        <div>
            <label for="{idx}-pos-select">Part of Speech</label>
            <select
                class="dark"
                name="{idx}-pos-select"
                id="{idx}-pos-select"
                disabled={!isCollapsed}
            >
                <option value="noun" selected={card.pos == "noun"}>Noun</option>
                <option value="verb" selected={card.pos == "verb"}>Verb</option>
                <option value="adjective" selected={card.pos == "adjective"}
                    >Adjective</option
                >
                <option value="phrase" selected={card.pos == "phrase"}
                    >Phrase</option
                >
                <option value="other" selected={card.pos == "other"}
                    >Other</option
                >
            </select>
        </div>
        <button
            class="dark"
            onclick={() => (isCollapsed = !isCollapsed)}
            disabled={card.pos == "other"}
        >
            {#if isCollapsed}
                <img src={dropdownArrowDown} alt="Dropdown arrow." />
            {:else}
                <img src={dropdownArrowUp} alt="Dropdown arrow." />
            {/if}
        </button>
    </div>
    <div class="card-details" hidden={isCollapsed}>
        {#if card.pos == "noun"}
            <label for="{idx}-noun-gender-input">Noun Gender</label>
            <select name="{idx}-noun-gender-input" id="{idx}-noun-gender-input">
                <option value="m">Male</option>
                <option value="f">Female</option>
            </select>
        {:else if card.pos == "adjective"}
            <label for="{idx}-adj-m-input">Male</label>
            <input
                type="text"
                name="{idx}-adj-m-input"
                id="{idx}-adj-m-input"
                value={card.forms.ms}
            />
            <label for="{idx}-adj-mp-input">Male Plural</label>
            <input
                type="text"
                name="{idx}-adj-mp-input"
                id="{idx}-adj-mp-input"
                value={card.forms.mp}
            />
            <label for="{idx}-adj-f-input">Female</label>
            <input
                type="text"
                name="{idx}-adj-f-input"
                id="{idx}-adj-f-input"
                value={card.forms.fs}
            />
            <label for="{idx}-adj-fp-input">Female Plural</label>
            <input
                type="text"
                name="{idx}-adj-fp-input"
                id="{idx}-adj-fp-input"
                value={card.forms.fp}
            />
        {:else if card.pos == "verb"}
            <table>
                <caption> Conjugations </caption>
                <thead>
                    <tr>
                        <th scope="col">Pronoun</th>
                        <th scope="col">Présent</th>
                        <th scope="col">imparfait</th>
                        <th scope="col">passé simple</th>
                        <th scope="col">futur simple</th>
                    </tr>
                </thead>
                <tbody>
                    <tr>
                        <th scope="row">je</th>
                        <td>{card.conjugations["present"]?.je ?? "TBA"}</td>
                        <td>{card.conjugations["imparfait"]?.je ?? "TBA"}</td>
                        <td>{card.conjugations["passé simple"]?.je ?? "TBA"}</td
                        >
                        <td>{card.conjugations["futur simple"]?.je ?? "TBA"}</td
                        >
                    </tr>
                    <tr>
                        <th scope="row">tu</th>
                        <td>{card.conjugations["present"]?.tu ?? "TBA"}</td>
                        <td>{card.conjugations["imparfait"]?.tu ?? "TBA"}</td>
                        <td>{card.conjugations["passé simple"]?.tu ?? "TBA"}</td
                        >
                        <td>{card.conjugations["futur simple"]?.tu ?? "TBA"}</td
                        >
                    </tr>
                    <tr>
                        <th scope="row">il/elle</th>
                        <td>{card.conjugations["present"]?.il ?? "TBA"}</td>
                        <td>{card.conjugations["imparfait"]?.il ?? "TBA"}</td>
                        <td>{card.conjugations["passé simple"]?.il ?? "TBA"}</td
                        >
                        <td>{card.conjugations["futur simple"]?.il ?? "TBA"}</td
                        >
                    </tr>
                    <tr>
                        <th scope="row">nous</th>
                        <td>{card.conjugations["present"]?.nous ?? "TBA"}</td>
                        <td>{card.conjugations["imparfait"]?.nous ?? "TBA"}</td>
                        <td
                            >{card.conjugations["passé simple"]?.nous ??
                                "TBA"}</td
                        >
                        <td
                            >{card.conjugations["futur simple"]?.nous ??
                                "TBA"}</td
                        >
                    </tr>
                    <tr>
                        <th scope="row">vous</th>
                        <td>{card.conjugations["present"]?.vous ?? "TBA"}</td>
                        <td>{card.conjugations["imparfait"]?.vous ?? "TBA"}</td>
                        <td
                            >{card.conjugations["passé simple"]?.vous ??
                                "TBA"}</td
                        >
                        <td
                            >{card.conjugations["futur simple"]?.vous ??
                                "TBA"}</td
                        >
                    </tr>
                    <tr>
                        <th scope="row">ils/elles</th>
                        <td>{card.conjugations["present"]?.ils ?? "TBA"}</td>
                        <td>{card.conjugations["imparfait"]?.ils ?? "TBA"}</td>
                        <td
                            >{card.conjugations["passé simple"]?.ils ??
                                "TBA"}</td
                        >
                        <td
                            >{card.conjugations["futur simple"]?.ils ??
                                "TBA"}</td
                        >
                    </tr>
                </tbody>
            </table>
        {:else if card.pos == "phrase" || card.pos == "other"}
            <!--  -->
        {/if}
    </div>
</div>

<style>
    .term-card {
        width: 75%;
        padding: 20px 50px;

        border: 1px solid var(--md-sys-color-on-surface);
    }

    .card-info {
        display: flex;
        flex-direction: row;

        justify-content: space-between;
        align-items: center;
    }

    .card-details {
        padding: 20px 0;
    }

    select,
    option,
    button,
    input {
        background: none;
        border: 1px solid var(--md-sys-color-on-surface);

        font-family: Arial, Helvetica, sans-serif;
        font-size: 10pt;
    }

    input {
        line-height: 200%;
        padding: 0 5px;
    }

    table {
        border-spacing: 1em 0.5em;
    }
</style>
