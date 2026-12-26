export function BikeCliArtifact() {
  return (
    <figure className="bike-cli-specimen">
      <figcaption>Weather and clothing commands</figcaption>
      <dl>
        <div><dt>Terminal report</dt><dd><code>bike now</code></dd></div>
        <div><dt>Full report as JSON</dt><dd><code>bike now --format json</code></dd></div>
        <div><dt>Clothing list as CSV</dt><dd><code>bike wear --format csv</code></dd></div>
      </dl>
    </figure>
  );
}
