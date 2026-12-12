import { defineConfig } from 'orval';

export default defineConfig({
    client: {
        input: 'http://localhost:5000/openapi/json',
        output: {
            target: './src/client.ts',
              client: 'svelte-query',
            baseUrl: "http://localhost:5000"

        },
    },
});