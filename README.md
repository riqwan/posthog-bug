# Posthog Bug

Unable to find generations in traces after a running stream more than a few times.

## Steps to Reproduce

1. **Install dependencies**

   ```bash
   yarn install
   ```

2. **Configure environment variables**

   Open `medusa-config.ts` and add the following environment variables:

   - `POSTHOG_EVENTS_KEY` - Your PostHog events API key
   - `POSTHOG_HOST` - Your PostHog host (defaults to `https://eu.i.posthog.com`)
   - `ANTHROPIC_API_KEY` - Your Anthropic API key

3. **Run the integration test**

   ```bash
   yarn test:integration:http integration-tests/http/stream.spec.ts
   ```

4. **Wait until at least 15 streams are completed**

5. **Check the trace generations on PostHog and compare them with the user messages that get sent from the stream**

   Each user message includes an index (0-29) which makes it easier to track down and verify the corresponding trace in PostHog.

   You will find that after a certain point, generations are not found on posthog.
