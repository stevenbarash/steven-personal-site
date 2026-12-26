// The four positions follow reading order. Edges may join two inputs, skip
// a stage, or form independent lanes. Only conditions vary between scenarios.
type Position = 0 | 1 | 2 | 3;
export type ScenarioIndex = 0 | 1;
type Connection = {
  from: Position;
  to: Position;
  label: string | readonly [string, string];
  only?: ScenarioIndex;
};

interface Scenario {
  name: string;
  summary: string;
  inspect: Position;
}

interface Stage<Id extends string> {
  id: Id;
  label: string;
  tag: string;
  description: string;
  alternateDescription?: string;
}

interface Architecture<Id extends string> {
  caption: string;
  stages: readonly [Stage<Id>, Stage<Id>, Stage<Id>, Stage<Id>];
  links: readonly Connection[];
  scenarios: readonly [Scenario, Scenario];
}

const architectures = {
  localizr: {
    caption: 'From translation request to local history',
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
      { name: 'New translation', inspect: 2, summary: 'The API streams the model’s reply. Non-Latin text gets a second pass for pronunciation.' },
      { name: 'Cache hit', inspect: 1, summary: 'The API still checks the session and dialect, then returns the saved translation without a model call.' },
    ],
  },
  'hisense-canvas-art-import': {
    caption: 'From image to native Art Mode',
    stages: [
      {
        id: 'prepare', label: 'Prepare images', tag: 'Computer',
        description: 'Start with compatible images or use the optional Pillow helper. It fits each picture on a 3840×2160 canvas without cropping and checks the exported JPEG’s size.',
      },
      {
        id: 'session', label: 'Open TV upload', tag: 'Art Mode',
        description: 'On the TV, choose My Photos → Upload from mobile. The QR code supplies a temporary upload address for a browser on the same local network.',
      },
      {
        id: 'upload', label: 'Upload images', tag: 'Local browser',
        description: 'Open the TV’s address and use its upload form to send one image. Check it on the TV before sending more.',
        alternateDescription: 'After checking the test image, send a batch through the same local form. The tested firmware accepts up to 50 files per batch. Other models may differ.',
      },
      {
        id: 'verify', label: 'Verify imports', tag: 'My Photos',
        description: 'Check the imported thumbnail and display the test image in Art Mode. Verify the mat and framing on the physical TV.',
        alternateDescription: 'Compare the browser results with the import count and thumbnails on the TV before retrying. A successful browser upload alone doesn’t confirm that Art Mode imported the file.',
      },
    ],
    links: [
      { from: 0, to: 2, label: 'JPEG' },
      { from: 1, to: 2, label: 'QR link' },
      { from: 2, to: 3, label: ['1 file', '≤50 files'] },
    ],
    scenarios: [
      { name: 'Test image', inspect: 2, summary: 'Send one JPEG to the TV’s temporary address. Check the framing on the TV before importing more.' },
      { name: 'Batch import', inspect: 3, summary: 'The tested firmware accepts up to 50 files per batch. Compare the browser and TV counts before retrying.' },
    ],
  },
  pult: {
    caption: 'Pairing and control path',
    stages: [
      {
        id: 'discover', label: 'Choose a TV', tag: 'iPhone',
        description: 'Find a Google TV through Bonjour, enter its IP address, or select a saved TV. Pult can reconnect to a paired TV without asking for another code.',
      },
      {
        id: 'pair', label: 'Pair once', tag: 'Port 6467',
        description: 'Enter the six-character code shown on the TV. Pult verifies it over the pairing connection on port 6467. The iPhone keeps its identity in Keychain.',
      },
      {
        id: 'connect', label: 'Open a session', tag: 'Port 6466',
        description: 'Pult reuses the saved identity to open a separate command channel with mutual TLS. The phone and TV negotiate the Android TV Remote Service protocol before the first command.',
      },
      {
        id: 'control', label: 'Control the TV', tag: 'Local network',
        description: 'Pult encodes button presses and app links as protobuf messages and sends them directly to the TV. If a send fails, Pult can reconnect and retry once.',
      },
    ],
    links: [
      { from: 0, to: 1, only: 0, label: 'TV IP' },
      { from: 1, to: 2, only: 0, label: 'Identity' },
      { from: 0, to: 2, only: 1, label: 'Paired' },
      { from: 2, to: 3, label: 'Protobuf' },
    ],
    scenarios: [
      { name: 'First pairing', inspect: 1, summary: 'Port 6467 establishes the phone’s identity. Commands travel on a separate connection over port 6466.' },
      { name: 'Reconnect', inspect: 2, summary: 'The phone reuses its Keychain identity to open the mutual TLS session on port 6466 without another code.' },
    ],
  },
  uptick: {
    caption: 'Extension and analysis path',
    stages: [
      {
        id: 'manifest', label: 'Open a manifest', tag: 'Zed extension',
        description: 'When you open a dependency file, the extension starts the Rust language server. Zed sends the file and subsequent edits over the Language Server Protocol.',
      },
      {
        id: 'parse', label: 'Read versions', tag: 'Rust language server',
        description: 'The server parses six formats, including package.json and Cargo.toml. When a supported lockfile pins a package, Uptick uses that version for advisory checks.',
        alternateDescription: 'Without a usable lockfile pin, the server tries the minimum version allowed by the manifest. An advisory for that version may not apply to the installed package.',
      },
      {
        id: 'lookup', label: 'Check packages', tag: 'Registries and OSV',
        description: 'Uptick looks up the latest release in the package registry and checks the resolved version against OSV advisories. It reuses cached results and skips duplicate lookups.',
      },
      {
        id: 'hints', label: 'Show results', tag: 'Zed',
        description: 'Zed shows version hints, warnings, and advisory links beside the dependency. If the current range already accepts the latest release, Uptick doesn’t suggest a version bump.',
      },
    ],
    links: [
      { from: 0, to: 1, label: 'LSP' },
      { from: 1, to: 2, label: ['Pin', 'Minimum'] },
      { from: 2, to: 3, label: 'Hints' },
    ],
    scenarios: [
      { name: 'Lockfile pin', inspect: 1, summary: 'OSV checks the exact version from a supported lockfile. The registry supplies the latest release separately.' },
      { name: 'No pin', inspect: 1, summary: 'Without a pin, Uptick tries the minimum version allowed by the manifest. The installed version may differ.' },
    ],
  },
  'bike-cli': {
    caption: 'Ride forecasts and activity history',
    stages: [
      {
        id: 'weather', label: 'Get forecast', tag: 'Open-Meteo',
        description: 'bike-cli checks its local weather cache before calling Open-Meteo for current conditions and an hourly forecast. By default, it reuses weather data for ten minutes.',
      },
      {
        id: 'kit', label: 'Choose clothing', tag: 'bike now · bike wear',
        description: 'Local rules turn the forecast into clothing suggestions. bike now includes the weather and ride advice. bike wear returns just the clothing list. Neither needs a Strava account.',
      },
      {
        id: 'sync', label: 'Sync rides', tag: 'bike sync',
        description: 'The optional Strava sync imports bikes and activities into a local file. The weather commands run independently of that sync.',
      },
      {
        id: 'stats', label: 'Total the week', tag: 'bike stats week',
        description: 'The command reads saved activities and totals distance, time, and elevation gain without calling Strava again. Add --bike to limit the report to one bike.',
      },
    ],
    links: [
      { from: 0, to: 1, only: 0, label: 'Forecast' },
      { from: 2, to: 3, only: 1, label: 'Local file' },
    ],
    scenarios: [
      { name: 'Ride forecast', inspect: 0, summary: 'Local rules turn Open-Meteo data into clothing advice. Weather commands work without Strava.' },
      { name: 'Ride history', inspect: 2, summary: 'Sync once from Strava, then calculate weekly totals from saved activities without another API call.' },
    ],
  },
  'personal-site': {
    caption: 'One project catalog, two interfaces',
    stages: [
      {
        id: 'content', label: 'Typed content', tag: 'TypeScript',
        description: 'Both interfaces share typed data for the profile, résumé, projects, photos, and contact details. One filter controls which projects appear in both lists and which project pages Next.js generates.',
      },
      {
        id: 'public', label: 'Public projects', tag: '/projects',
        description: 'The public index pairs each project summary with an interactive diagram. The project title links to the full design notes.',
      },
      {
        id: 'desktop', label: 'Project Explorer', tag: '/desktop',
        description: 'The Windows 95 desktop presents those same entries as folders. Opening a folder follows the same link as the public index.',
      },
      {
        id: 'detail', label: 'Design notes', tag: '/projects/[slug]',
        description: 'Next.js builds a page and a sharing image from each project entry. The same URL works whether you start on the public site or the desktop.',
      },
    ],
    links: [
      { from: 0, to: 1, only: 0, label: 'Catalog' },
      { from: 1, to: 3, only: 0, label: 'Slug' },
      { from: 0, to: 2, only: 1, label: 'Catalog' },
      { from: 2, to: 3, only: 1, label: 'Slug' },
    ],
    scenarios: [
      { name: 'Public site', inspect: 1, summary: 'The project index links each entry to a page generated from its slug.' },
      { name: 'Windows 95', inspect: 2, summary: 'Project Explorer reads the same catalog. Opening a folder leads to the same public URL.' },
    ],
  },
} as const satisfies Record<string, Architecture<string>>;

export type StageId = (typeof architectures)[keyof typeof architectures]['stages'][number]['id'];

export type ProjectArchitecture = Architecture<StageId>;

type ArchitectureSlug = keyof typeof architectures;

export function getProjectArchitecture(slug: string): ProjectArchitecture | undefined {
  if (Object.prototype.hasOwnProperty.call(architectures, slug)) {
    return architectures[slug as ArchitectureSlug];
  }
}

export function scenarioLinks(diagram: ProjectArchitecture, index: ScenarioIndex) {
  return diagram.links
    .filter(link => link.only === undefined || link.only === index)
    .map(link => ({ ...link, label: typeof link.label === 'string' ? link.label : link.label[index] }));
}
