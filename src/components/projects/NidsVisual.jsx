const exampleAlerts = [
  { type: 'bruteforce', victim: 'Metasploitable 2', port: 22, time: '14:02:11' },
  { type: 'portscan', victim: 'Ubuntu', port: 21, time: '14:02:07' },
  { type: 'exploit', victim: 'Metasploitable 2', port: 21, time: '14:01:58' },
  { type: 'web', victim: 'Metasploitable 2', port: 80, time: '14:01:43' },
];

const modelFacts = [
  { value: '6', label: 'Features' },
  { value: '4,042', label: 'Connections' },
  { value: '70/30', label: 'Split' },
  { value: '5', label: 'Classes' },
];

function NidsVisual() {
  return (
    <div className="mock nids-visual" role="img" aria-label="Intrusion detection lab mockup: a Kali attacker, two victim machines and an IDS sensor on an isolated network, a live alerts feed, and a model card with 6 features, 4,042 connections, a 70/30 split and 5 classes">
      <div className="mock-bar" aria-hidden="true">
        <span className="mock-dots"><i /><i /><i /></span>
        <span>nids / sensor dashboard</span>
        <span className="mock-live"><span className="dot dot-accent" /> live</span>
      </div>

      <div className="mock-body nids-body" aria-hidden="true">
        <svg className="nids-topology" viewBox="0 0 320 150">
          <rect className="nids-net" x="6" y="6" width="308" height="138" rx="8" />
          <text className="nids-net-label" x="16" y="22">Host-only network</text>

          <path className="nids-attack" d="M70 82 C 130 50, 170 44, 238 46" />
          <path className="nids-attack nids-attack--two" d="M70 82 C 130 112, 170 118, 238 112" />
          <path className="nids-monitor" d="M160 134 L160 118" />

          <g className="nids-node nids-node--attacker">
            <circle cx="56" cy="82" r="15" />
            <text x="56" y="86">ATK</text>
            <text className="nids-node-label" x="56" y="114">Kali</text>
          </g>
          <g className="nids-node nids-node--victim">
            <circle cx="252" cy="46" r="13" />
            <text x="252" y="50">V1</text>
            <text className="nids-node-label" x="252" y="76">Metasploitable 2</text>
          </g>
          <g className="nids-node nids-node--victim">
            <circle cx="252" cy="112" r="13" />
            <text x="252" y="116">V2</text>
            <text className="nids-node-label" x="252" y="140">Ubuntu</text>
          </g>
          <g className="nids-node nids-node--sensor">
            <circle cx="160" cy="80" r="13" />
            <text x="160" y="84">IDS</text>
            <text className="nids-node-label" x="160" y="110">Sensor</text>
          </g>
        </svg>

        <div className="nids-panels">
          <div className="nids-alerts">
            <span className="nids-panel-label">Live alerts</span>
            <ul>
              {exampleAlerts.map((alert) => (
                <li key={`${alert.type}-${alert.time}`}>
                  <span className={`nids-badge nids-badge--${alert.type}`}>{alert.type}</span>
                  <span className="nids-alert-target">{alert.victim}<small>:{alert.port}</small></span>
                  <time>{alert.time}</time>
                </li>
              ))}
            </ul>
          </div>

          <div className="nids-model">
            <span className="nids-panel-label">Random Forest</span>
            <dl>
              {modelFacts.map((fact) => (
                <div key={fact.label}><dt>{fact.label}</dt><dd>{fact.value}</dd></div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </div>
  );
}

export default NidsVisual;
