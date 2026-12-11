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

const pipelineBox: ProjectArchitecture['viewBox'] = [0, 0, 352, 214];
const branchBox: ProjectArchitecture['viewBox'] = [0, 0, 352, 256];
const topLeft = [83, 50] as const;
const topRight = [269, 50] as const;
const bottomRight = [269, 164] as const;
const bottomLeft = [83, 164] as const;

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
  connections: readonly (readonly [NoInfer<Id>, NoInfer<Id>])[],
): ProjectArchitecture {
  return {
    caption,
    viewBox,
    stages,
    links: connections.map(([from, to]) => ({ from, to, flow: 1 })),
  };
}

const architectures = {
  localizr: architecture('From translation request to local history', pipelineBox, [
    stage('account', 'Connect a model', 'Sign-in', topLeft,
      'Descope handles sign-in. You connect your own OpenRouter or OpenAI-compatible provider and choose a model.'),
    stage('prompt', 'Build the prompt', 'Localizr server', topRight,
      'The server validates the destination against a curated catalog, then builds a prompt for the chosen region, dialect, and tone.'),
    stage('stream', 'Stream the result', 'Model provider', bottomRight,
      'The server sends the text to the selected provider and streams the translation back. Non-Latin output gets a second pass for phonetic transliteration.'),
    stage('history', 'Save to history', 'Browser', bottomLeft,
      'Only completed translations enter browser-local history. The history stays in the browser, but translation itself is not offline.'),
  ], [['account', 'prompt'], ['prompt', 'stream'], ['stream', 'history']]),
  'hisense-canvas-art-import': architecture('From image to native Art Mode', pipelineBox, [
    stage('prepare', 'Prepare images', 'Computer', topLeft,
      'Choose images you can reuse. The optional Pillow helper fits each composition onto a 3840×2160 JPEG with a neutral mat, without cropping.'),
    stage('session', 'Open TV upload', 'Native Art Mode', topRight,
      'Open “Upload from mobile” to get the current QR code. It points to a temporary upload session on the TV’s local network.'),
    stage('test', 'Send a test', 'Local browser', bottomRight,
      'On the same trusted network, send one JPEG through the TV’s uploader. Check it on the TV before sending more.'),
    stage('verify', 'Verify imports', 'TV collection', bottomLeft,
      'On the tested firmware, upload in checked batches of at most 50. Compare the browser results with the TV’s import dialog and collection count before retrying.'),
  ], [['prepare', 'session'], ['session', 'test'], ['test', 'verify']]),
  pult: architecture('Pairing and control path', pipelineBox, [
    stage('discover', 'Discover the TV', 'iPhone Pult app', topLeft,
      'Pult’s discovery layer finds the Google TV on the local network, separately from the SwiftUI controls.'),
    stage('pair', 'Pair securely', 'Port 6467', topRight,
      'Pairing uses the Android TV Remote Service v2 mutual TLS (mTLS) channel on port 6467.'),
    stage('command', 'Send commands', 'Port 6466', bottomRight,
      'The command layer encodes remote inputs in protobuf and sends them over a separate mTLS channel on port 6466.'),
    stage('tv', 'Control the TV', 'Google TV', bottomLeft,
      'Google TV receives the commands directly on the local network. There is no account or server in between.'),
  ], [['discover', 'pair'], ['pair', 'command'], ['command', 'tv']]),
  'personal-site': architecture('One content system, two public surfaces', branchBox, [
    stage('content', 'Typed content', 'Shared catalogs', [176, 43],
      'The profile, résumé, projects, photos, and contacts live in shared TypeScript catalogs so the two interfaces don’t maintain separate copies.'),
    stage('public', 'Public routes', 'Next.js App Router', [83, 128],
      'Stable routes expose work, experience, photography, and contact without asking visitors to open the desktop.'),
    stage('desktop', 'Windows 95', 'Optional /desktop', [269, 128],
      'Windows use the same catalogs inside the optional desktop. Redirects still send old query and hash links to useful destinations.'),
    stage('tests', 'Regression tests', 'Playwright', [176, 213],
      'Playwright exercises both interfaces and the legacy-link redirects so the two ways of reaching the same content can evolve together.'),
  ], [['content', 'public'], ['content', 'desktop'], ['public', 'tests'], ['desktop', 'tests']]),
};

type ArchitectureSlug = keyof typeof architectures;

export function getProjectArchitecture(slug: string): ProjectArchitecture | undefined {
  if (Object.prototype.hasOwnProperty.call(architectures, slug)) {
    return architectures[slug as ArchitectureSlug];
  }
}
