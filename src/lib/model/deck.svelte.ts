import { DeckSchema, type DeckSchemaType as CardsList, type DeckSchemaType, type FlashCard } from "./schema";
import * as z from "zod";

const LOCAL_STORAGE_KEY = "MEMORIE:V1";

class Deck {
    private cards = $state<CardsList>([]);

    constructor() {
        try {
            const raw_text = localStorage.getItem(LOCAL_STORAGE_KEY);
            this.cards = this.parse_deck(raw_text);
        } catch (err) {
            if (err instanceof ReferenceError) {
                // ignore. this is a non-browser environment
            } else if (err instanceof z.ZodError) {
                console.debug(err.message);
            } else {
                throw err;
            }
        }
    }

    parse_deck(text: string | null): DeckSchemaType {
        if (text !== null) {
            const parsed = JSON.parse(text, this.parser_receiver);
            const result = DeckSchema.parse(parsed);
            return result;
        }
        return [];
    }

    parser_receiver(key: string, value: any): any {
        if (key === "tags" && value instanceof Array) {
            return new Set(value);
        } else {
            return value;
        }
    }

    /**
     * Serialize the deck as a string of JSON.
     */
    serialize_deck(): string {
        return JSON.stringify($state.snapshot(this.cards), this.serializer_replacer);
    }

    serializer_replacer(key: string, value: any): any {
        if (key === "tags" && value instanceof Set) {
            return Array.from(value);
        } else {
            return value;
        }
    }

    /**
     * Returns the card with the matching ID. If none are found, this function return undefined.
    */
    get_card(id: number): FlashCard | undefined {
        return this.cards.find(c => c.id == id);
    }

    get_all_cards(): CardsList {
        return $state.snapshot(this.cards);
    }

    /**
     * Returns a random card from the deck using Math.random().
     */
    get_rand_card(): FlashCard {
        const idx = Math.random() * this.cards.length;
        const card = structuredClone(this.cards[idx]);
        return card;
    }

    /**
     * Returns the set of all tags as lowercase strings.
     */
    get_all_tags(): string[] {
        const all_tags = this.cards.flatMap(c => Array.from(c.tags));
        return all_tags.map(s => s.toLowerCase());
    }

    get_all_fr_terms(): string[] {
        return this.cards.map(c => c.fr);
    }

    get_all_en_terms(): string[] {
        return this.cards.flatMap(c => c.en);
    }

    /**
     * Overwrites all currently stored card data with `cards_list`.
     */
    set_cards(cards_list: CardsList) {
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
        this.normalize_cards();
        this.persist_data();
    }

    /**
     * Updates the value of the given tag for every card in the deck.
     */
    update_tag(tag: string, new_value: string) {
        const tagLower = tag.toLowerCase();
        this.cards = this.cards.map(function (card) {
            const newTagsArr = Array.from(card.tags).map(t => (t === tagLower ? new_value.toLowerCase() : t));
            return {
                ...card,
                tags: new Set(newTagsArr)
            }
        });
    }

    /**
     * Removes the card with the matching ID, if it is present.
     */
    remove_by_id(id: number) {
        this.cards = this.cards.filter(c => c.id !== id);
        this.normalize_cards();
        this.persist_data();
    }

    /**
     * Removes the specified tag from every card in the deck.
     */
    remove_tag(tag: string) {
        for (const card of this.cards) {
            card.tags = new Set(Array.from(card.tags).filter(t => t !== tag));
        }
    }

    /**
     * Normalizes deck by assigning each card in the deck an ID based on its
     * index and converting all stored terms to lowercase.
     */
    normalize_cards() {
        for (let i = 0; i < this.cards.length; i++) {
            this.cards[i].id = i;
            this.cards[i].en = this.cards[i].en.map(s => s.toLowerCase());
            this.cards[i].fr = this.cards[i].fr.toLowerCase();
            const tagsArr = Array.from(this.cards[i].tags).map(s => s.toLowerCase());
            this.cards[i].tags = new Set(tagsArr);
        }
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
     * 
     * @returns True if there was no error, false if there was an error.
     */
    async import_deck(file: File): Promise<boolean> {
        try {
            const content = await file.text();
            const json = JSON.parse(content);
            const imported_deck = DeckSchema.parse(json);
            this.set_cards(imported_deck);
            this.normalize_cards();
            return true;
        } catch (err) {
            if (err instanceof SyntaxError) {
                console.debug("Tried to import invalid JSON file");
            } else if (err instanceof z.ZodError) {
                console.debug(err.issues);
            } else {
                console.debug(`An unknown error occured: "${err}"`);
            }
            return false;
        }
    }
}

// This is the object which is used for storing the current state of the card deck.
export const globalDeck = new Deck();
