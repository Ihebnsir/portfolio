// The NIDS lab network, drawn from the project data: an attacker, two victims
// and an IDS sensor on one VirtualBox host-only network.
const nodes = [
  { id: 'attacker', name: 'Kali Linux', role: 'Attacker' },
  { id: 'victim-1', name: 'Metasploitable 2', role: 'Victim' },
  { id: 'sensor', name: 'Kali Linux', role: 'IDS sensor' },
  { id: 'victim-2', name: 'Ubuntu', role: 'Victim' },
];

function LabTopology() {
  return (
    <div
      className="lab"
      role="img"
      aria-label="Intrusion detection lab: a Kali Linux attacker, Metasploitable 2 and Ubuntu victims, and a Kali Linux IDS sensor on a VirtualBox host-only network."
    >
      <span className="lab-title" aria-hidden="true">VirtualBox host-only network</span>
      <span className="lab-grid" aria-hidden="true">
        {nodes.map((node) => (
          <span key={node.id} className={`lab-node lab-node--${node.id}`}>
            <strong>{node.name}</strong>
            <span>{node.role}</span>
          </span>
        ))}
        <span className="lab-bus" />
      </span>
      <span className="lab-legend" aria-hidden="true">
        <span className="lab-key lab-key--attack">Attack traffic</span>
        <span className="lab-key lab-key--monitor">Captured by the sensor</span>
      </span>
    </div>
  );
}

export default LabTopology;
