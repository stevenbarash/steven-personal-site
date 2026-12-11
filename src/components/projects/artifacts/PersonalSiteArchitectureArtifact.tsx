interface ArtifactProps {
  variant: 'preview' | 'detail';
}

export function PersonalSiteArchitectureArtifact({ variant }: ArtifactProps) {
  return (
    <figure className="site-route-map" data-variant={variant}>
      <figcaption>One content system, two public surfaces</figcaption>
      <div className="site-route-map-source">One project catalog</div>
      <ul>
        <li><strong>Public project list</strong><span>Read the design notes from /projects</span></li>
        <li><strong>Windows 95 Project Explorer</strong><span>Open the same pages from folders on /desktop</span></li>
      </ul>
    </figure>
  );
}
