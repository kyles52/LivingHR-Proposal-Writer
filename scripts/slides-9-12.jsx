// Slides 9-12: What Happens Next, Continued, Partnership Benefits, Thank You

// ─── SLIDE 9: What Happens Next ───
const Slide9 = ({ tweaks }) => {
  const steps = [
    {
      num: '1', color: '#3E72B3', title: 'Partnership Activation',
      intro: 'Once alignment is confirmed, we move quickly and intentionally.',
      bullets: [
        'Electronic agreement issued (MSA, SOW, and supporting materials including case studies and relevant documentation)',
        'Confirm any preferred partner requirements',
        'Welcome client contacts into the livingHR ecosystem (CPO Collective, curated community events, executive roundtables, etc.)',
        'Target kick-off within two weeks of signature (or sooner if business urgency requires)',
      ]
    },
    {
      num: '2', color: '#4B7B73', title: 'Strategic Resourcing & Alignment',
      intro: 'We intentionally resource based on expertise and fit — not availability.',
      bullets: [
        'Assemble practitioner team based on: Industry alignment, Organizational size and growth stage, Functional expertise',
        'Identify Account Point of Contact',
        'Confirm Principal Executive Sponsor',
        'Determine Creative Agency or extended ecosystem resources (if applicable)',
        'Finalize and distribute project plan',
      ]
    },
    {
      num: '3', color: '#F8A05A', title: 'Kick-Off & Discovery',
      intro: 'Our kick-off establishes strategic alignment from day one.',
      bullets: [
        'Team introductions',
        'Review of project roadmap and milestones',
        'Alignment on culture, business strategy, and workforce priorities',
        'Confirm success outcomes and KPIs',
        'Structured discovery documentation, technology requirements gathering, vendor ecosystem review',
        'Secure file-sharing access (Box)',
        'Establish meeting cadence (weekly / biweekly / monthly connects)',
      ]
    },
  ];
  return (
    <SlideFrame bg="#FFFCF7">
      <BrandStrip top={1598} />
      <div style={{ position: 'absolute', left: 119, top: 86, width: 930 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 77,
          color: '#142D4F',
          lineHeight: 1.05,
        }}>What Happens Next</div>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 400,
          fontSize: 29,
          color: '#55565A',
          marginTop: 6,
        }}>Immediate Next Steps</div>
      </div>

      <div style={{
        position: 'absolute',
        left: 119,
        top: 230,
        right: 119,
        display: 'flex',
        flexDirection: 'column',
        gap: 24,
      }}>
        {steps.map((s, i) => (
          <div key={i} style={{
            display: 'flex',
            gap: 20,
          }}>
            {/* Number bubble */}
            <div style={{
              flexShrink: 0,
              width: 80,
              height: 80,
              borderRadius: '50%',
              background: s.color,
              color: '#FFFCF7',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: 58,
            }}>{s.num}</div>

            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: 35,
                color: '#142D4F',
                lineHeight: 1.15,
              }}>{s.title}</div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 21,
                color: '#55565A',
                fontStyle: 'italic',
                marginTop: 4,
                marginBottom: 10,
              }}>{s.intro}</div>
              {s.bullets.map((b, bi) => (
                <div key={bi} style={{
                  fontFamily: "'DM Sans', sans-serif",
                  fontSize: 20,
                  color: '#142D4F',
                  lineHeight: 1.45,
                  paddingLeft: 14,
                  textIndent: -14,
                  marginBottom: 4,
                }}>• {b}</div>
              ))}
            </div>
          </div>
        ))}
      </div>

      <PageFooter pageNum={11} />
    </SlideFrame>
  );
};

// ─── SLIDE 10: What Happens Next, Continued ───
const Slide10 = () => {
  const delivery = [
    'Project management oversight',
    'Weekly reporting and analytics, as applicable',
    'Transparent project communications',
    'Continuous optimization based on insights',
  ];
  const oversight = [
    'Vendor and technology partnership reviews',
    'Quarterly (or scheduled) Executive Business Reviews',
    'Strategic recalibration as needed',
  ];
  return (
    <SlideFrame bg="#FFFCF7">
      <BrandStrip top={1598} />
      <div style={{ position: 'absolute', left: 119, top: 86, width: 930 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 64,
          color: '#142D4F',
          lineHeight: 1.05,
        }}>What Happens Next, Continued</div>
      </div>

      <div style={{ position: 'absolute', left: 119, top: 240, width: 952 }}>
        <div style={{
          display: 'flex',
          gap: 20,
          alignItems: 'center',
          marginBottom: 20,
        }}>
          <div style={{
            width: 80,
            height: 80,
            borderRadius: '50%',
            background: '#142D4F',
            color: '#FFFCF7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: 58,
            flexShrink: 0,
          }}>4</div>
          <div style={{
            fontFamily: "'Poppins', sans-serif",
            fontWeight: 700,
            fontSize: 45,
            color: '#142D4F',
          }}>Ongoing Impact & Governance</div>
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 32, marginTop: 24 }}>
          <div>
            <div style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: 29,
              color: '#142D4F',
              marginBottom: 10,
              paddingBottom: 6,
              borderBottom: '1.5px solid #02B1AD',
            }}>Delivery & Communication Model</div>
            {delivery.map((t, i) => (
              <div key={i} style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 21,
                color: '#142D4F',
                lineHeight: 1.5,
                paddingLeft: 12,
                textIndent: -12,
                marginBottom: 6,
              }}>• {t}</div>
            ))}
          </div>
          <div>
            <div style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: 29,
              color: '#142D4F',
              marginBottom: 10,
              paddingBottom: 6,
              borderBottom: '1.5px solid #F8A05A',
            }}>Executive Oversight</div>
            {oversight.map((t, i) => (
              <div key={i} style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 21,
                color: '#142D4F',
                lineHeight: 1.5,
                paddingLeft: 12,
                textIndent: -12,
                marginBottom: 6,
              }}>• {t}</div>
            ))}
          </div>
        </div>
      </div>

      <PageFooter pageNum={12} />
    </SlideFrame>
  );
};

// ─── SLIDE 11: Partnership Benefits ───
const Slide11 = () => {
  const benefits = [
    {
      title: 'Access to the livingHR Ecosystem',
      body: 'Gain direct access to a curated network of over 2,000+ peers within the CPO Collective, Talent Leadership ecosystem and enterprise organizations actively investing in people strategy, AI, leadership development, and workforce transformation.',
      accent: '#3E72B3',
    },
    {
      title: 'Exclusive Partner Visibility',
      body: 'Receive priority introductions with livingHR partners that aligned to your solution profile. Access trusted partners instantly through our direct relationships. Cut months of platform research into weeks. Make smarter & faster decisions based on our network of 100+ engaged partners.',
      accent: '#4B7B73',
    },
    {
      title: 'Thought Leadership Opportunities',
      body: 'Position your organization as a trusted voice through co-branded content and campaigns reaching an audience of 20k+ followers & 8K newsletter subscribers averaging 150+ impressions monthly. Executive roundtables, curated leadership discussions (in person & virtual), and community events.',
      accent: '#F8A05A',
    },
    {
      title: 'Strategic Executive Educational Resources',
      body: 'Stay educated and visible through consistent ecosystem engagement: proprietary guides, research, and toolkits; partner resource spotlights; curated thought leadership distribution including future of work readiness ahead of the curve (AI-People Readiness Index, AI-People Org Design, AI-People Workflow Optimization).',
      accent: '#142D4F',
    },
    {
      title: 'Strengthen Talent Brand Positioning',
      body: 'Strengthen your positioning through association with a trusted tech-enabled, human-centered, impact-driven people strategy firm: brand alignment with livingHR; enhanced credibility with enterprise HR leaders; potential case studies and shared success stories.',
      accent: '#02B1AD',
    },
  ];
  return (
    <SlideFrame bg="#FFFCF7">
      <BrandStrip top={1598} />
      <div style={{ position: 'absolute', left: 119, top: 86, width: 930 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 74,
          color: '#142D4F',
          lineHeight: 1.05,
        }}>What This Partnership<br />Unlocks for You</div>
      </div>

      <div style={{ position: 'absolute', left: 119, top: 260, right: 119 }}>
        {benefits.map((b, i) => (
          <div key={i} style={{
            display: 'flex',
            gap: 20,
            marginBottom: 22,
            alignItems: 'flex-start',
          }}>
            <div style={{
              width: 8,
              minHeight: 80,
              alignSelf: 'stretch',
              background: b.accent,
              flexShrink: 0,
              borderRadius: 2,
            }} />
            <div style={{ flex: 1 }}>
              <div style={{
                fontFamily: "'Poppins', sans-serif",
                fontWeight: 700,
                fontSize: 32,
                color: '#142D4F',
                lineHeight: 1.15,
                marginBottom: 8,
              }}>{b.title}</div>
              <div style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 21,
                color: '#55565A',
                lineHeight: 1.5,
              }}>{b.body}</div>
            </div>
          </div>
        ))}
      </div>

      <PageFooter pageNum={13} />
    </SlideFrame>
  );
};

// ─── SLIDE 12: Thank You / Contact ───
const Slide12 = () => {
  return (
    <SlideFrame bg="#FAF7F3">
      <BrandStrip top={1295} />
      {/* Logo — top center */}
      <img
        src="assets/logo.png"
        alt="livingHR"
        style={{ position: 'absolute', left: (1190-180)/2, top: 100, width: 180, height: 180, objectFit: 'contain' }}
      />

      {/* Thank you */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0,
        top: 340,
        textAlign: 'center',
        fontFamily: "'Poppins', sans-serif",
        fontWeight: 700,
        fontSize: 120,
        color: '#142D4F',
        letterSpacing: '-0.02em',
        lineHeight: 1,
      }}>Thank you!</div>

      {/* Intro text */}
      <div style={{
        position: 'absolute',
        left: 160, right: 160,
        top: 550,
        textAlign: 'center',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 29,
        color: '#55565A',
        lineHeight: 1.5,
      }}>For questions or additional work samples, please reach out to <span style={{ fontWeight: 700, color: '#142D4F' }}>Benji Kagan</span>.</div>

      {/* Two contact cards */}
      <div style={{
        position: 'absolute',
        left: 119, right: 119,
        top: 680,
        display: 'grid',
        gridTemplateColumns: '1fr 1fr',
        gap: 40,
        alignItems: 'start',
      }}>
        {[
          { img: 'assets/alexandra.jpeg', name: 'Alexandra Fowler', pronoun: 'she/her', title: 'Director, Growth Operations', email: 'alexandra@livinghr.com', linkedin: 'linkedin.com/in/alexandra-fowler-4050407b/' },
          { img: 'assets/benji.jpeg', name: 'Benji Kagan', pronoun: 'he/him', title: 'VP, Growth', email: 'benji@livinghr.com', linkedin: 'linkedin.com/in/benji-kagan-2142a227/' },
        ].map((p, i) => (
          <div key={i} style={{
            textAlign: 'center',
          }}>
            <img src={p.img} alt={p.name} style={{
              width: 180, height: 180,
              borderRadius: '50%',
              objectFit: 'cover',
              border: '4px solid #FFFCF7',
              boxShadow: '0 2px 12px rgba(20,45,79,0.12)',
            }} />
            <div style={{
              fontFamily: "'Poppins', sans-serif",
              fontWeight: 700,
              fontSize: 38,
              color: '#142D4F',
              marginTop: 20,
              minHeight: 46,
            }}>{p.name} <span style={{ fontWeight: 400, fontSize: 26, color: '#55565A' }}>({p.pronoun})</span></div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 26,
              color: '#55565A',
              marginTop: 4,
              minHeight: 68,
            }}>{p.title}</div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 22,
              color: '#142D4F',
              marginTop: 12,
            }}>{p.email}</div>
            <a href={`https://www.${p.linkedin}`} target="_blank" rel="noopener noreferrer" style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              marginTop: 14,
              width: 36,
              height: 36,
              borderRadius: 6,
              background: '#0A66C2',
              textDecoration: 'none',
            }} aria-label={`${p.name} on LinkedIn`}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="#FFFFFF" xmlns="http://www.w3.org/2000/svg">
                <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.852 3.37-1.852 3.601 0 4.267 2.37 4.267 5.455v6.288zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.063 2.063 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>
              </svg>
            </a>
          </div>
        ))}
      </div>

      {/* Footer contact strip */}
      <div style={{
        position: 'absolute',
        left: 0, right: 0,
        top: 1400,
        textAlign: 'center',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 26,
        color: '#142D4F',
        fontWeight: 600,
      }}>
        info@livingHR.com <span style={{ color: '#B6E1DA', margin: '0 14px' }}>|</span> livingHR.com <span style={{ color: '#B6E1DA', margin: '0 14px' }}>|</span> Follow Us
      </div>

      <div style={{
        position: 'absolute',
        left: 0, right: 0,
        top: 1450,
        textAlign: 'center',
        fontFamily: "'DM Sans', sans-serif",
        fontSize: 22,
        color: '#55565A',
        lineHeight: 1.5,
      }}>
        Serving clients globally with headquarters in <span style={{ fontWeight: 700, color: '#142D4F' }}>Tampa</span> and <span style={{ fontWeight: 700, color: '#142D4F' }}>8 offices around the U.S.</span>
      </div>
    </SlideFrame>
  );
};

Object.assign(window, { Slide9, Slide10, Slide11, Slide12 });
