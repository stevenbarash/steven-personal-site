interface PultProtocolArtifactProps {
  className: string;
}

export function PultProtocolArtifact({ className }: PultProtocolArtifactProps) {
  return (
    <figure className={className}>
      <figcaption>Pairing and control path</figcaption>
      <ol>
        <li>Pult for iPhone<span>Bonjour or IP address</span></li>
        <li>
          <strong>Direct connection</strong>
          <span>First pairing: port 6467</span>
          <span>Commands over mutual TLS: port 6466</span>
        </li>
        <li>Google TV<span>Buttons and app links</span></li>
      </ol>
    </figure>
  );
}
