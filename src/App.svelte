<script>
    import { postIndex } from "./api";
    import heroImg from "./assets/hero.png";
    import svelteLogo from "./assets/svelte.svg";
    import viteLogo from "./assets/vite.svg";
    import { createGetIndex } from "./client";
    import Counter from "./lib/Counter.svelte";
    import callbacks from "./utils/callbacks";
    
    const query = createGetIndex();
    const {handleSubmit, mutation} = callbacks()

  $effect(() => {
    (async () => {
      const { data, error, isError } = mutation;
      console.log({ data: data?.data, error, isError });
    })();
  });

  const handleClick = async () => {
    await handleSubmit();

    const body = {id: 12345, name: "Nsikak Ekott"}
    const response = await postIndex({body})
    
    console.log("HEY API: ", response.data);    
  };
</script>

<section id="center">
  <div class="hero">
    <img src={heroImg} class="base" width="170" height="179" alt="" />
    <img src={svelteLogo} class="framework" alt="Svelte logo" />
    <img src={viteLogo} class="vite" alt="Vite logo" />
  </div>
  <div>
    <h1>Get started</h1>
    <p>Edit <code>src/App.svelte</code> and save to test <code>HMR</code></p>
  </div>
  <Counter />
</section>

<div class="ticks"></div>

<section id="center">
  <Counter />
  {#if query.isPending}
    <p>Loading…</p>
  {:else if query.error}
    <p>Failed: {query.error}</p>
  {:else}
    <p>{query.data?.data}</p>
  {/if}
</section>

<section>
  <button class="button" onclick={handleClick} disabled={mutation.isPending}>POST /</button>
</section>

<div class="ticks"></div>
<section id="spacer"></section>
