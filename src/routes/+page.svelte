<h2>Overview</h2>

<article>
    <main>
        <p>
            Mémoire is a French flashcard study tool which provides the tools
            for studying translations, verb conjugation, and noun-gender
            classification. Currently, the application is only designed to work
            on laptops, so it's not recommended to try and use this website on
            mobile.
        </p>
        <br />
        <h2>How to Use</h2>
        <br />
        <h3>Edit Page</h3>
        <br />
        <p>
            Create, delete, and edit terms on the edit page. After making a
            change to a term, click on the save icon to save the changes. Note
            that when you change the part of speech of a card, all of the
            part-of-speech-specific data for that term will be lost. For
            example, if you change a verb to a noun, then you will lose all of
            the conjugations. When you save, add, or remove a term, those
            changes will be saved locally on your device. This saved data is
            also specific whichever browser is being used. There currently isn't
            any way to automically sync data between multiple devices. However,
            you can use the download and import features to achieve a similar
            effect.
        </p>
        <br />
        <p>
            When using the "Download Deck" button, you will download the
            currently saved version of your set of terms as <code>.json</code> file.
            This is file format which should be used with the "Import Deck" button.
        </p>
        <br />
        <h3>Study Page</h3>
        <br />
        <p>
            To start a study session, first navigate to the study page using the
            navbar at the top of the screen. Next, select the filters you would
            like to apply (checked means that the filter <b>do</b> apply.). After
            that, click the "Start" button. Use the "New Question" button to add
            another question. There is no limit to the amount of questions you can
            generate. Also, since the filters are saved as part of the URL, you can
            save the page to study the same type of questions later.
        </p>
        <br />
        <p>
            There are four types of questions: written translation, multiple
            choice translation, verb conjugation, and noun gender
            classification. When you answer a written question about a noun, you
            can either include or omit the appropriate definite article (e.g.,
            le, la, l'). For verbs, you can choose to include the word "to," but
            it's not necessary. Lastly, the answer checking is case-insensitive,
            but it does check accent marks.
        </p>
        <br />
        <h2>Getting Started</h2>
        <p>
            You can get started by creating a list of terms using the edit page.
            However, if you would prefer to start with a pre-built deck, then
            checkout the <a
                href="https://github.com/EHMD28/memoire/tree/f2bb558e1418997d76556934dba48e1d5df20cdd/flashcard-sets"
                target="_blank"
            >
                premade set
            </a>
            in this project's
            <a href="https://github.com/EHMD28/memoire">Github repository</a> .
        </p>
    </main>
</article>

<style>
    h2 {
        text-align: center;
    }

    h2,
    h3,
    p {
        font-size: larger;
        line-height: 200%;
    }
</style>
