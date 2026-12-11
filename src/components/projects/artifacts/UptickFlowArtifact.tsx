interface ArtifactProps {
  variant: 'preview' | 'detail';
}

export function UptickFlowArtifact({ variant }: ArtifactProps) {
  return (
    <figure className="project-flow" data-variant={variant}>
      <figcaption>Extension and analysis path</figcaption>
      <ol>
        <li>Manifest in Zed</li>
        <li>Rust server reads versions</li>
        <li>Registry and OSV checks</li>
        <li>Inline hints and fixes</li>
      </ol>
      <p>When a supported lockfile pins the package, Uptick checks that version for known vulnerabilities.</p>
    </figure>
  );
}
