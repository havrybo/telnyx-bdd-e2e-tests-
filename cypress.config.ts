import { defineConfig } from 'cypress';
import { addCucumberPreprocessorPlugin } from '@badeball/cypress-cucumber-preprocessor';
import createBundler from '@bahmutov/cypress-esbuild-preprocessor';
import { createEsbuildPlugin } from '@badeball/cypress-cucumber-preprocessor/esbuild';

export default defineConfig({
    projectId: 'k5yza6',

    e2e: {
        baseUrl: 'https://telnyx.com',
        specPattern: 'cypress/e2e/features/**/*.feature',
        viewportWidth: 1280,
        viewportHeight: 720,
        defaultCommandTimeout: 10000,
        pageLoadTimeout: 120000,
        video: false,
        screenshotOnRunFailure: true,
        watchForFileChanges: false,

        async setupNodeEvents(on, config) {
            await addCucumberPreprocessorPlugin(on, config);

            on(
                'file:preprocessor',
                createBundler({
                    plugins: [createEsbuildPlugin(config)]
                })
            );

            return config;
        }
    }
});
