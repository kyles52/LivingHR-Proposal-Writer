// Tweaks panel — floating UI to edit dynamic content fields.

const TWEAKABLE_FIELDS = [
  { key: 'clientName', label: 'Client Name', slide: 1, type: 'text' },
  { key: 'projectName', label: 'Project Name', slide: 1, type: 'text' },
  { key: 'sowTitle', label: 'SOW Title (slide 3)', slide: 3, type: 'text' },
  { key: 'whatWeHeard', label: 'What We Heard (slide 4)', slide: 4, type: 'textarea' },
  { key: 'weeks', label: 'Number of weeks', slide: 5, type: 'number' },
  { key: 'phase1Name', label: 'Phase 1 name', slide: 5, type: 'text' },
  { key: 'phase2Name', label: 'Phase 2 name', slide: 5, type: 'text' },
  { key: 'phase3Name', label: 'Phase 3 name', slide: 5, type: 'text' },
  { key: 'phase4Name', label: 'Phase 4 name', slide: 5, type: 'text' },
  { key: 'phase5Name', label: 'Phase 5 name', slide: 5, type: 'text' },
  { key: 'phase6Name', label: 'Phase 6 name', slide: 5, type: 'text' },
  { key: 'phase7Name', label: 'Phase 7 name', slide: 5, type: 'text' },
  { key: 'feePackage', label: 'Fee package label', slide: 7, type: 'text' },
  { key: 'feeAmount', label: 'Fee amount', slide: 7, type: 'text' },
  { key: 'feeModel', label: 'Pricing model', slide: 7, type: 'text' },
];

const TweaksPanel = ({ tweaks, setTweaks, active, onClose }) => {
  if (!active) return null;
  const groupBySlide = {};
  for (const f of TWEAKABLE_FIELDS) {
    (groupBySlide[f.slide] = groupBySlide[f.slide] || []).push(f);
  }
  return (
    <div style={{
      position: 'fixed',
      right: 16, bottom: 60,
      width: 360,
      maxHeight: 'calc(100vh - 120px)',
      background: '#FFFCF7',
      borderRadius: 10,
      boxShadow: '0 8px 32px rgba(20,45,79,0.25)',
      fontFamily: "'DM Sans', system-ui, sans-serif",
      zIndex: 2147483646,
      display: 'flex',
      flexDirection: 'column',
    }}>
      <div style={{
        padding: '14px 18px',
        borderBottom: '1px solid #EAE6DE',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <div style={{ fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 16, color: '#142D4F' }}>Tweaks</div>
        <button onClick={onClose} style={{
          border: 0, background: 'transparent', cursor: 'pointer',
          fontSize: 18, color: '#55565A', padding: 4, lineHeight: 1,
        }}>×</button>
      </div>
      <div style={{ padding: '12px 18px', overflowY: 'auto', flex: 1 }}>
        {Object.entries(groupBySlide).map(([sn, fields]) => (
          <div key={sn} style={{ marginBottom: 18 }}>
            <div style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: 11,
              color: '#737373',
              letterSpacing: '0.08em',
              textTransform: 'uppercase',
              marginBottom: 8,
            }}>Slide {sn}</div>
            {fields.map(f => (
              <div key={f.key} style={{ marginBottom: 10 }}>
                <label style={{
                  display: 'block',
                  fontSize: 12,
                  color: '#55565A',
                  marginBottom: 4,
                  fontWeight: 500,
                }}>{f.label}</label>
                {f.type === 'textarea' ? (
                  <textarea
                    value={tweaks[f.key] || ''}
                    onChange={e => setTweaks({ ...tweaks, [f.key]: e.target.value })}
                    style={{
                      width: '100%', padding: '8px 10px',
                      fontFamily: 'inherit', fontSize: 13,
                      border: '1px solid #D6CFC2', borderRadius: 4,
                      color: '#142D4F', background: '#fff',
                      resize: 'vertical', minHeight: 60,
                      boxSizing: 'border-box',
                    }}
                  />
                ) : (
                  <input
                    type={f.type}
                    value={tweaks[f.key] || ''}
                    onChange={e => setTweaks({ ...tweaks, [f.key]: e.target.value })}
                    style={{
                      width: '100%', padding: '8px 10px',
                      fontFamily: 'inherit', fontSize: 13,
                      border: '1px solid #D6CFC2', borderRadius: 4,
                      color: '#142D4F', background: '#fff',
                      boxSizing: 'border-box',
                    }}
                  />
                )}
              </div>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
};

window.TweaksPanel = TweaksPanel;
