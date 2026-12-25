<script>
    import { resolve } from "$app/paths";
    import "../styles/app.css";
    import "../styles/dark.css";

    let { children } = $props();
</script>

<nav class="dark">
    <h1>Memoire Study Tool</h1>
    <div id="links-container">
        <a href={resolve("/")}>Home</a>
        <a href={resolve("edit")}>Edit Cards</a>
        <a href={resolve("study")}>Study</a>
        <a href={resolve("test")}>Test</a>
    </div>
</nav>
<main class="dark">
    {@render children()}
</main>

<style>
    nav {
        display: flex;
        flex-direction: row;
        justify-content: space-between;
        align-items: center;

        background-color: var(--md-sys-color-primary-container);
        color: var(--md-sys-color-on-primary-container);

        padding: 1em;
    }

    main {
        min-height: 100vh;
        min-width: 80vw;

        background-color: var(--md-sys-color-surface);
        color: white;

        padding: 1vh 5vw 3vh;
    }

    #links-container {
        display: flex;
        flex-direction: row;
        gap: 0.75em;
    }
</style>
