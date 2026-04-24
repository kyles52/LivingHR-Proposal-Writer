// Slides 1-4: Cover, About livingHR, SOW Divider, Our Approach

// ─── SLIDE 1: Cover ───
// Logo top-left (237×237 at 100,119)
// Color strip horizontal band across middle (rotated 9×1191 → 1191×9)
// "Proposal" display title (65pt Poppins Bold, navy) at ~119,903
// Client/Project labels top-right (11.55pt Poppins Bold), values 17pt DM Sans
// Footer: LIVINGHR HQ + CONTACT US blocks at bottom (10-12pt DM Sans)
const Slide1 = ({ tweaks }) => (
  <SlideFrame bg="#FFFCF7">
    {/* Logo — top-left */}
    <img
      src="assets/logo.png"
      alt="livingHR"
      style={{ position: 'absolute', left: 100, top: 119, width: 237, height: 237, objectFit: 'contain' }}
    />

    {/* Client Name + Project Name block — top-right */}
    <div style={{ position: 'absolute', left: 589, top: 122, width: 482, textAlign: 'right' }}>
      <div style={{
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 700,
        fontSize: 24,
        color: '#142D4F',
        letterSpacing: '0.02em',
      }}>CLIENT NAME:</div>
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 400,
        fontSize: 37,
        color: tweaks.clientName === 'Add Client Name' ? '#737373' : '#142D4F',
        marginTop: 6,
        lineHeight: 1.15,
      }}>{tweaks.clientName}</div>

      <div style={{
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 700,
        fontSize: 24,
        color: '#142D4F',
        letterSpacing: '0.02em',
        marginTop: 44,
      }}>PROJECT NAME:</div>
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 400,
        fontSize: 37,
        color: tweaks.projectName === 'Add Project Name' ? '#737373' : '#142D4F',
        marginTop: 6,
        lineHeight: 1.15,
      }}>{tweaks.projectName}</div>
    </div>

    {/* Horizontal rainbow band — middle of slide */}
    <BrandStrip top={1174} />

    {/* "Proposal" display — huge Poppins Bold */}
    <div style={{
      position: 'absolute',
      left: 119,
      top: 903,
      fontFamily: "'Poppins', sans-serif",
      fontWeight: 700,
      fontSize: 139, // 65pt × 1.333
      color: '#142D4F',
      lineHeight: 1.0,
      letterSpacing: '-0.01em',
    }}>Proposal</div>

    {/* Footer blocks */}
    <div style={{ position: 'absolute', left: 128, top: 1468 }}>
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: 21,
        color: '#55565A',
        letterSpacing: '0.04em',
      }}>LIVINGHR HQ</div>
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 400,
        fontSize: 26,
        color: '#55565A',
        marginTop: 10,
        lineHeight: 1.3,
      }}>1646 W Snow Avenue #139<br />Tampa, FL 33606</div>
    </div>

    <div style={{ position: 'absolute', left: 758, top: 1469 }}>
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 700,
        fontSize: 21,
        color: '#55565A',
        letterSpacing: '0.04em',
      }}>CONTACT US</div>
      <div style={{
        fontFamily: "'DM Sans', sans-serif",
        fontWeight: 400,
        fontSize: 26,
        color: '#55565A',
        marginTop: 10,
        lineHeight: 1.3,
      }}>813-514-6999<br />www.livingHR.com</div>
    </div>
  </SlideFrame>
);

// ─── SLIDE 2: About livingHR ───
// Big team photo top-right, brand lockup + tagline top-left
// Rainbow band across ~y=232, 1328 wide (full bleed)
// Left column: "Empowering people teams" / value-prop blocks
// Right column: 4 service cards with icons
// Bottom: "Recognized By" + award logos row
const Slide2 = ({ tweaks }) => {
  const services = [
    { icon: 'assets/icon-managed.png', iconBg: '#E2F3F0', title: 'Managed Services', body: 'People Operations as a Service and Talent Acquisition as a Service' },
    { icon: 'assets/icon-leadership.png', iconBg: '#52B9EA', title: 'Leadership & Search', body: 'Executive Coaching, Executive Retained Search, Contingent Search, and Leadership Assessment & Development' },
    { icon: 'assets/icon-interim.png', iconBg: '#F8A05A', title: 'Interim & Fractional People Leadership', body: 'HR Business Partners, CPOs, and everything in between' },
    { icon: 'assets/icon-strategic.png', iconBg: '#F5B335', title: 'Strategic Transformation', body: 'People Ops & Core HR, HR Tech & AI, Culture Talent Brand & Experience, Performance, Learning & Development, Org Design & Workforce Planning, Total Rewards & Compensation, People Strategy & Transformation' },
  ];
  // Row 1: Glassdoor, Forbes, Fast Company, Best Workplaces, Women Owned, BPTW
  // Row 2: Webby, NWBOC, BuiltIn, Clutch, GoodFirms
  const awardsRow1 = [
    { type: 'text', label: "'GLASSDOOR'", style: { fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 24, color: '#0CAA41', letterSpacing: '-0.01em' } },
    { type: 'text', label: 'Forbes', style: { fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 32, color: '#1F3A80', fontStyle: 'italic' } },
    { type: 'text', label: 'FAST COMPANY', style: { fontFamily: 'Georgia, serif', fontWeight: 700, fontSize: 22, color: '#000', letterSpacing: '0.02em' } },
    { type: 'img', src: 'assets/award-best-workplaces.png', h: 44 },
    { type: 'img', src: 'assets/award-women-owned.png', h: 40 },
    { type: 'img', src: 'assets/award-bptw.png', h: 48 },
  ];
  const awardsRow2 = [
    { type: 'img', src: 'assets/award-webby.png', h: 54 },
    { type: 'img', src: 'assets/award-nwboc.png', h: 40 },
    { type: 'img', src: 'assets/award-builtin.png', h: 44 },
    { type: 'img', src: 'assets/award-clutch.png', h: 44 },
    { type: 'img', src: 'assets/award-goodfirms.png', h: 44 },
  ];
  return (
    <SlideFrame bg="#FFFCF7">
      {/* Horizontal rainbow band — very top of slide */}
      <BrandStrip top={0} />

      {/* Navy hero band — extends down to cover area behind team photo (people stand against navy) */}
      <div style={{
        position: 'absolute',
        left: 0, top: 9,
        width: 1190,
        height: 651,
        background: '#142D4F',
        overflow: 'hidden',
      }}>
        {/* Decorative circles top-right */}
        <div style={{ position: 'absolute', right: 80, top: 40, width: 24, height: 24, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />
        <div style={{ position: 'absolute', right: 140, top: 100, width: 36, height: 36, borderRadius: '50%', background: 'rgba(255,255,255,0.06)' }} />
        <div style={{ position: 'absolute', right: 40, top: 150, width: 18, height: 18, borderRadius: '50%', background: 'rgba(255,255,255,0.08)' }} />

        {/* Brand lockup — left */}
        <div style={{ position: 'absolute', left: 80, top: 60, width: 560 }}>
          <div style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: 88,
            color: '#FFFCF7',
            lineHeight: 1.0,
            letterSpacing: '-0.01em',
          }}>livingHR</div>
          <div style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 500,
            fontSize: 40,
            color: '#FFFCF7',
            lineHeight: 1.1,
            marginTop: 16,
          }}>The Work Agency <span style={{ fontSize: 22, verticalAlign: 'top', fontWeight: 400 }}>™</span></div>
        </div>

        {/* Tagline — right, top-aligned with "livingHR" */}
        <div style={{ position: 'absolute', left: 700, top: 60, width: 440 }}>
          <div style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: 34,
            color: '#FFFCF7',
            lineHeight: 1.25,
          }}>Human-centered.<br />Tech-enabled.<br />Impact-driven.</div>
        </div>
      </div>

      {/* Team photo — full people visible; extends beyond navy band onto cream */}
      <div style={{
        position: 'absolute',
        left: 0, top: 140,
        width: 1190,
        height: 520,
        overflow: 'hidden',
        pointerEvents: 'none',
      }}>
        <img
          src="assets/team.png"
          alt="livingHR team"
          style={{
            display: 'block',
            position: 'absolute',
            left: '50%',
            top: -180,
            width: 1340,
            height: 'auto',
            transform: 'translateX(-50%)',
          }}
        />
      </div>

      {/* Left column: "Empowering people teams" + 3 value props */}
      <div style={{ position: 'absolute', left: 80, top: 745, width: 470, fontSize: 18 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 52,
          color: '#142D4F',
          lineHeight: 1.1,
        }}>Empowering<br />people teams</div>

        <div style={{ marginTop: 28 }}>
          <div style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: 26,
            color: '#142D4F',
            lineHeight: 1.2,
          }}>Amplify Your Culture<br />& People Strategy</div>
          <div style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 18,
            color: '#55565A',
            marginTop: 10,
            lineHeight: 1.45,
          }}>Hands-on experts and culturally reverent solutions that strengthen your people function and drive business impact.</div>
        </div>

        <div style={{ marginTop: 22 }}>
          <div style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: 26,
            color: '#142D4F',
            lineHeight: 1.2,
          }}>Elevate The People Function</div>
          <div style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 18,
            color: '#55565A',
            marginTop: 10,
            lineHeight: 1.45,
          }}>Whether your HR team is stretched thin or focused on admin tasks, we bring the expertise and bandwidth you need to elevate your people strategy without sacrificing day-to-day support.</div>
        </div>

        <div style={{ marginTop: 22 }}>
          <div style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: 26,
            color: '#142D4F',
            lineHeight: 1.2,
          }}>Client NPS of 100 (2025)</div>
          <div style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 18,
            color: '#55565A',
            marginTop: 10,
            lineHeight: 1.45,
          }}>Plus, with a client net promoter score of 100, we can confidently say you'll love working with us.</div>
        </div>
      </div>

      {/* Right column: 4 service cards with border */}
      <div style={{ position: 'absolute', left: 590, top: 745, width: 540 }}>
        {services.map((s, i) => (
          <div key={i} style={{
            display: 'flex',
            alignItems: 'flex-start',
            gap: 16,
            marginBottom: 14,
            padding: '18px 22px',
            background: '#FFFCF7',
            border: '1px solid #D6CFC2',
            borderRadius: 4,
          }}>
            <div style={{
              flexShrink: 0,
              width: 68,
              height: 68,
              borderRadius: '50%',
              background: s.iconBg,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}>
              <img src={s.icon} alt="" style={{ width: 42, height: 42, objectFit: 'contain' }} />
            </div>
            <div style={{ flex: 1, paddingTop: 2 }}>
              <div style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: 24,
                color: '#142D4F',
                lineHeight: 1.15,
                marginBottom: 4,
              }}>{s.title}</div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 17,
                color: '#55565A',
                lineHeight: 1.4,
              }}>{s.body}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Recognized By */}
      <div style={{ position: 'absolute', left: 0, right: 0, top: 1420, textAlign: 'center' }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 26,
          color: '#142D4F',
        }}>Recognized By</div>
      </div>

      {/* Award logos — row 1 (Glassdoor, Forbes, Fast Company, Best Workplaces, Women Owned, BPTW) */}
      <div style={{
        position: 'absolute',
        left: 80, right: 80,
        top: 1475,
        height: 60,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16,
      }}>
        {awardsRow1.map((a, i) => a.type === 'text'
          ? <div key={i} style={a.style}>{a.label}</div>
          : <img key={i} src={a.src} alt="" style={{ height: a.h, width: 'auto', objectFit: 'contain', maxWidth: 150 }} />
        )}
      </div>

      {/* Award logos — row 2 (Webby, NWBOC, BuiltIn, Clutch, GoodFirms) */}
      <div style={{
        position: 'absolute',
        left: 80, right: 80,
        top: 1560,
        height: 60,
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        gap: 16,
      }}>
        {awardsRow2.map((a, i) => a.type === 'text'
          ? <div key={i} style={a.style}>{a.label}</div>
          : <img key={i} src={a.src} alt="" style={{ height: a.h, width: 'auto', objectFit: 'contain', maxWidth: 150 }} />
        )}
      </div>
    </SlideFrame>
  );
};

// ─── SLIDE 3: SOW Section Divider ───
// Full navy bg, giant title, color strip divider
const Slide3 = ({ tweaks }) => (
  <SlideFrame bg="#142D4F">
    {/* Horizontal rainbow band — near bottom (above footer) */}
    <BrandStrip top={1598} />

    {/* Title — massive */}
    <div style={{
      position: 'absolute',
      left: 119,
      top: 700,
      width: 952,
      fontFamily: "'Poppins', sans-serif",
      fontWeight: 600,
      fontSize: 115,
      color: '#FFFCF7',
      lineHeight: 1.05,
      letterSpacing: '-0.01em',
    }}>{tweaks.sowTitle || 'Project Title Slide'}</div>

    {/* Footer */}
    <div style={{
      position: 'absolute',
      left: 119,
      top: 1543,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 21,
      color: '#FFFCF7',
      opacity: 0.8,
    }}>livingHR Statement of Work</div>
    <div style={{
      position: 'absolute',
      right: 103,
      top: 1543,
      fontFamily: "'DM Sans', sans-serif",
      fontSize: 21,
      color: '#FFFCF7',
      fontWeight: 700,
    }}>03</div>
  </SlideFrame>
);

// ─── SLIDE 4: What We Heard + Our Approach ───
const Slide4 = ({ tweaks }) => {
  const pillars = [
    { title: 'Human-Centered', body: 'We design solutions grounded in human-centered insights to create experiences that truly resonate with employees, leaders, and candidates.' },
    { title: 'Tech-Enabled', body: 'We leverage technology and AI tools to generate insights, streamline effort, reduce cost, scale meaningful work.' },
    { title: 'Impact-Driven', body: "We don't just deliver recommendations — we partner closely with our clients to bring strategies to life, aligning with their business priorities, embedding solutions in their systems and structures, and measuring the real impact of our work." },
  ];
  const isPlaceholder = tweaks.whatWeHeard.startsWith('Enter');
  return (
    <SlideFrame bg="#FFFCF7">
      {/* Horizontal rainbow band + navy bar — bottom */}
      <BrandStrip top={1598} />

      {/* ── TOP: What We Heard ── */}
      <div style={{ position: 'absolute', left: 119, top: 160, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 54,
          color: '#142D4F',
          lineHeight: 1.0,
        }}>What We Heard</div>

        <div style={{
          marginTop: 28,
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 22,
          color: isPlaceholder ? '#737373' : '#55565A',
          fontStyle: isPlaceholder ? 'italic' : 'normal',
          lineHeight: 1.5,
          maxWidth: 820,
        }}>{tweaks.whatWeHeard}</div>

        <div style={{
          marginTop: 22,
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
          fontSize: 22,
          color: '#55565A',
          lineHeight: 1.5,
          maxWidth: 820,
        }}>*Do not disclose any confidential information, such as information related to searches and/or layoffs.</div>
      </div>

      {/* ── BOTTOM: Our Approach ── */}
      <div style={{ position: 'absolute', left: 119, top: 900, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 54,
          color: '#142D4F',
          lineHeight: 1.0,
        }}>Our Approach</div>

        <div style={{ marginTop: 44, display: 'flex', flexDirection: 'column', gap: 26 }}>
          {pillars.map((p, i) => (
            <div key={i} style={{ maxWidth: 820 }}>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontWeight: 700,
                fontSize: 24,
                color: '#142D4F',
                lineHeight: 1.2,
              }}>{p.title}</div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 22,
                color: '#55565A',
                marginTop: 6,
                lineHeight: 1.5,
              }}>{p.body}</div>
            </div>
          ))}
        </div>
      </div>

      <PageFooter pageNum={4} />
    </SlideFrame>
  );
};

Object.assign(window, { Slide1, Slide2, Slide3, Slide4 });
