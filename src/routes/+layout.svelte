<script>
    import { resolve } from "$app/paths";
    import "../styles/app.css";
    import "../styles/dark.css";

    let { children } = $props();
</script>

<main class="dark">
    <h1><a href={resolve("/")}>Mémoire Study Tool</a></h1>
    <a href={resolve("/edit")}>Edit Cards</a>
    <a href={resolve("/study")}>Study</a>
    <a href={resolve("/test")}>Test</a>
    {@render children()}
</main>

<style>
    main {
        min-height: 100vh;
        min-width: 100vw;

        background-color: var(--md-sys-color-surface);
        color: white;

        padding: 5vh 5vw;
    }

    h1 {
        text-align: center;
    }
</style>
