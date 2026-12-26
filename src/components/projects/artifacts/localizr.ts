export type ScenarioIndex = 0 | 1;

export const localizr = {
  caption: 'Where a translation goes',
  stages: [
    {
      id: 'request', label: 'Choose a dialect', tag: 'Browser',
      description: 'Sign in with Descope, choose a model provider, then enter the text and select a language, country, dialect, and tone.',
    },
    {
      id: 'validate', label: 'Check request', tag: 'Localizr API',
      description: 'The API verifies the session and checks the selected dialect against the language catalog. If it finds a cached translation, it returns that result without calling the model.',
    },
    {
      id: 'translate', label: 'Translate', tag: 'Model provider',
      description: 'Localizr builds a regional prompt and streams the provider’s reply back through the API. If the translation contains non-Latin letters, a second request adds a phonetic reading.',
    },
    {
      id: 'history', label: 'Save to history', tag: 'Browser',
      description: 'The browser keeps up to ten completed translations, replacing repeat entries. If local storage is unavailable, the list stays in memory.',
    },
  ],
  links: [
    { from: 0, to: 1, label: 'Session' },
    { from: 1, to: 2, only: 0, label: 'Prompt' },
    { from: 2, to: 3, only: 0, label: 'Via API' },
    { from: 1, to: 3, only: 1, label: 'Cache hit' },
  ],
  scenarios: [
    { name: 'New translation', inspect: 2, summary: 'The API streams the reply back to the browser. Non-Latin text gets a second pass for pronunciation.' },
    { name: 'Cache hit', inspect: 1, summary: 'The API still checks the session and dialect, then returns the saved translation without a model call.' },
  ],
} as const;

export function scenarioLinks(index: ScenarioIndex) {
  return localizr.links.filter(link => !('only' in link) || link.only === index);
}
