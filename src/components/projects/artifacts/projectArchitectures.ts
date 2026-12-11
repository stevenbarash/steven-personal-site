import type { SchematicLink, SchematicNode } from '@once-ui-system/core/components/Schematic';

type Stage<Id extends string = string> = SchematicNode & {
  id: Id;
  tag: string;
  description: string;
};

export interface ProjectArchitecture {
  caption: string;
  stages: readonly [Stage, ...Stage[]];
  links: readonly SchematicLink[];
  viewBox: [number, number, number, number];
}

const pipelineBox: ProjectArchitecture['viewBox'] = [0, 0, 352, 232];
const branchBox: ProjectArchitecture['viewBox'] = [0, 0, 352, 256];
const topLeft = [83, 50] as const;
const topRight = [269, 50] as const;
const bottomRight = [269, 182] as const;
const bottomLeft = [83, 182] as const;

function stage<const Id extends string>(
  id: Id,
  label: string,
  tag: string,
  [x, y]: readonly [number, number],
  description: string,
): Stage<Id> {
  return { id, label, tag, x, y, description, kind: 'box', width: 142, height: 62 };
}

function architecture<const Id extends string>(
  caption: string,
  viewBox: ProjectArchitecture['viewBox'],
  stages: readonly [Stage<Id>, ...Stage<Id>[]],
  connections: readonly (readonly [from: NoInfer<Id>, to: NoInfer<Id>, label?: string])[],
): ProjectArchitecture {
  return {
    caption,
    viewBox,
    stages,
    links: connections.map(([from, to, label]) => ({ from, to, label, flow: 1 })),
  };
}

const architectures = {
  localizr: architecture('From translation request to local history', pipelineBox, [
    stage('request', 'Choose a dialect', 'Browser', topLeft,
      'Sign in with Descope, choose a model provider, then enter the text and select a language, country, dialect, and tone.'),
    stage('validate', 'Check request', 'Localizr API', topRight,
      'The API verifies the session and checks the selected dialect against the language catalog. If it finds a cached translation, it returns that result without calling the model.'),
    stage('translate', 'Translate', 'Model provider', bottomRight,
      'Localizr builds a regional prompt and streams the provider’s reply back through the API. If the translation contains non-Latin letters, a second request adds a phonetic reading.'),
    stage('history', 'Save to history', 'Browser', bottomLeft,
      'The browser keeps up to ten completed translations, replacing repeat entries. If local storage is unavailable, the list stays in memory.'),
  ], [['request', 'validate'], ['validate', 'translate'], ['translate', 'history'], ['validate', 'history', 'Cache hit']]),
  'hisense-canvas-art-import': architecture('From image to native Art Mode', branchBox, [
    stage('prepare', 'Prepare images', 'Computer', [83, 43],
      'Start with compatible images or use the optional Pillow helper. It fits each picture on a 3840×2160 canvas without cropping and checks the exported JPEG’s size.'),
    stage('session', 'Open TV upload', 'Art Mode', [269, 43],
      'On the TV, choose My Photos → Upload from mobile. The QR code supplies a temporary upload address for a browser on the same local network.'),
    stage('upload', 'Send a test', 'Local browser', [176, 128],
      'Open the TV’s address and use its upload form to send one image. Check it on the TV before sending more. The tested firmware accepts batches of up to 50 files.'),
    stage('verify', 'Verify imports', 'My Photos', [176, 213],
      'Before retrying, compare the browser results with the TV’s import count and thumbnails. Check the framing in Art Mode.'),
  ], [['prepare', 'upload'], ['session', 'upload'], ['upload', 'verify']]),
  pult: architecture('Pairing and control path', pipelineBox, [
    stage('discover', 'Choose a TV', 'iPhone', topLeft,
      'Find a Google TV through Bonjour, enter its IP address, or select a saved TV. Pult can reconnect to a paired TV without asking for another code.'),
    stage('pair', 'Pair once', 'Port 6467', topRight,
      'Enter the six-character code shown on the TV. Pult verifies it over the pairing connection on port 6467. The iPhone keeps its identity in Keychain.'),
    stage('connect', 'Open a session', 'Port 6466', bottomRight,
      'Pult reuses the saved identity to open a separate command channel with mutual TLS. The phone and TV negotiate the Android TV Remote Service protocol before the first command.'),
    stage('control', 'Control the TV', 'Local network', bottomLeft,
      'Pult encodes button presses and app links as protobuf messages and sends them directly to the TV. If a send fails, Pult can reconnect and retry once.'),
  ], [['discover', 'pair'], ['pair', 'connect'], ['discover', 'connect', 'Paired'], ['connect', 'control']]),
  uptick: architecture('Extension and analysis path', pipelineBox, [
    stage('manifest', 'Open a manifest', 'Zed extension', topLeft,
      'When you open a dependency file, the extension starts the Rust language server. Zed sends the file and subsequent edits over the Language Server Protocol.'),
    stage('parse', 'Read versions', 'Rust language server', topRight,
      'The server parses six formats, including package.json and Cargo.toml. When a supported lockfile pins a package, Uptick uses that version for advisory checks. Otherwise, it tries the minimum version in the manifest.'),
    stage('lookup', 'Check packages', 'Registries and OSV', bottomRight,
      'Uptick looks up the latest release in the package registry and checks the resolved version against OSV advisories. It reuses cached results and skips duplicate lookups.'),
    stage('hints', 'Show results', 'Zed', bottomLeft,
      'Zed shows version hints, warnings, and advisory links beside the dependency. If the current range already accepts the latest release, Uptick doesn’t suggest a version bump.'),
  ], [['manifest', 'parse'], ['parse', 'lookup'], ['lookup', 'hints']]),
  'bike-cli': architecture('Ride forecasts and activity history', pipelineBox, [
    stage('weather', 'Get forecast', 'Open-Meteo', topLeft,
      'bike-cli checks its local weather cache before calling Open-Meteo for current conditions and an hourly forecast. By default, it reuses weather data for ten minutes.'),
    stage('kit', 'Choose clothing', 'bike now · bike wear', topRight,
      'Local rules turn the forecast into clothing suggestions. bike now includes the weather and ride advice. bike wear returns just the clothing list. Neither needs a Strava account.'),
    stage('sync', 'Sync rides', 'bike sync', bottomLeft,
      'The optional Strava sync imports bikes and activities into a local file. The weather commands run independently of that sync.'),
    stage('stats', 'Total the week', 'bike stats week', bottomRight,
      'The command reads saved activities and totals distance, time, and elevation gain without calling Strava again. Add --bike to limit the report to one bike.'),
  ], [['weather', 'kit'], ['sync', 'stats']]),
  'personal-site': architecture('One content system, two public surfaces', branchBox, [
    stage('content', 'Typed content', 'TypeScript', [176, 43],
      'Each project has one TypeScript entry for its URL, status, technologies, and design notes. Both interfaces read the same catalog.'),
    stage('public', 'Public projects', '/projects', [83, 128],
      'The public index pairs each project summary with a preview. The title and “Read the design notes” link both lead to the project’s own URL.'),
    stage('desktop', 'Project Explorer', '/desktop', [269, 128],
      'The Windows 95 desktop presents those same entries as folders. Opening a folder follows the same link as the public index.'),
    stage('detail', 'Design notes', '/projects/[slug]', [176, 213],
      'Next.js builds a page and a sharing image from each project entry. The same URL works whether you start on the public site or the desktop.'),
  ], [['content', 'public'], ['content', 'desktop'], ['public', 'detail'], ['desktop', 'detail']]),
};

type ArchitectureSlug = keyof typeof architectures;

export function getProjectArchitecture(slug: string): ProjectArchitecture | undefined {
  if (Object.prototype.hasOwnProperty.call(architectures, slug)) {
    return architectures[slug as ArchitectureSlug];
  }
}
