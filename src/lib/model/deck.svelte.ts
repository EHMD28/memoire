import { DeckSchema, type DeckSchemaType as CardsList, type FlashCard } from "./schema";
import * as z from "zod";

const LOCAL_STORAGE_KEY = "MEMORIE:V1";

class Deck {
    private cards = $state<CardsList>([]);

    constructor() {
        const raw_text = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (raw_text !== null) {
            const result = DeckSchema.safeParse(JSON.parse(raw_text));
            if (result.success) {
                this.cards = result.data;
            } else {
                console.debug(result.error)
            }
        }
    }

    /**
     * Returns the card with the matching ID. If none are found, this function return undefined.
    */
    getCard(id: number): FlashCard | undefined {
        return this.cards.find(c => c.id == id);
    }

    getAllCards(): CardsList {
        return $state.snapshot(this.cards);
    }

    /**
     * Overwrites all currently stored card data with `cards_list`.
     */
    setCards(cards_list: CardsList) {
        this.cards = cards_list;
    }

    /**
     * Updates the card in the deck if there is one with a matching ID, otherwise inserts a new card at the end.
     */
    upsert(card: FlashCard) {
        const idx = this.cards.findIndex(c => c.id == card.id);
        if (idx == -1) {
            this.cards.push(card);
        } else {
            this.cards[idx] = card;
        }
        this.reassign_ids();
        this.persist_data();
    }

    /**
     * Removes the card with the matching ID, if it is present.
     */
    removeById(id: number) {
        this.cards = this.cards.filter(c => c.id !== id);
        this.reassign_ids();
        this.persist_data();
    }

    /**
     * Gives each card in the deck an ID based on its index.
     */
    reassign_ids() {
        for (let i = 0; i < this.cards.length; i++) {
            this.cards[i].id = i;
        }
    }

    /**
     * Serialize the deck as a string of JSON.
     */
    serialize_deck(): string {
        return JSON.stringify($state.snapshot(this.cards));
    }

    /**
     * Saves data to local storage.
     */
    persist_data() {
        const data = this.serialize_deck();
        localStorage.setItem(LOCAL_STORAGE_KEY, data);
    }

    /**
     * Downloads the deck as a serialized JSON file.
     */
    export_deck() {
        /* Create in-memory file */
        const data = this.serialize_deck();
        const blob = new Blob([data], { type: "application/json" })
        /* Create timestamp */
        const today = new Date();
        const timestamp = today.toISOString();
        /* Download generated file */
        const a = document.createElement("a");
        a.href = window.URL.createObjectURL(blob);
        a.download = `memoire-deck-${timestamp}.json`;
        document.body.appendChild(a);
        a.click();
        document.body.removeChild(a);
    }

    /**
     * Import a serialized deck from a JSON file.
     */
    async import_deck(file: File) {
        try {
            const json = JSON.parse(await file.text());
            const imported_deck = DeckSchema.parse(json);
            this.cards = imported_deck;

        } catch (err) {
            if (err instanceof SyntaxError) {
                console.debug("Tried to import invalid JSON file");
            } else if (err instanceof z.ZodError) {
                console.debug(err.issues);
            }
        }
        this.persist_data();
    }

    // TODO: Remove for release
    get_debug_str(): string {
        const s: string[] = [];
        for (let i = 0; i < this.cards.length; i++) {
            s.push(`${i}-${this.cards[i].fr}`)
        }
        return s.join(", ");
    }
}

// This is the object which is used for storing the current state of the card deck.
export const globalDeck = new Deck();
