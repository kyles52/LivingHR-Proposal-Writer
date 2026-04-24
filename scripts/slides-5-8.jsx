// Slides 5-8: Project Plan Overview, Project Plan Detail, Fees, Payment Terms

// ─── SLIDE 5: Project Plan Overview + In Detail ───
const Slide5 = ({ tweaks }) => {
  const phaseNames = [
    tweaks.phase1Name, tweaks.phase2Name, tweaks.phase3Name,
    tweaks.phase4Name, tweaks.phase5Name, tweaks.phase6Name, tweaks.phase7Name,
  ];
  const weekCount = parseInt(tweaks.weeks) || 5;
  const weeks = Array.from({ length: weekCount }, (_, i) => `Week ${i + 1}`);

  // Staggered start/width for each phase, expressed as fractions of weekCount
  const gantt = [
    { start: 1 / weekCount, width: 2 / weekCount }, // P1: wk1–wk3
    { start: 2 / weekCount, width: 2 / weekCount }, // P2: wk2–wk4
    { start: 2 / weekCount, width: 2 / weekCount }, // P3: wk2–wk4
    { start: 2 / weekCount, width: 2 / weekCount }, // P4: wk2–wk4
    { start: 3 / weekCount, width: 1 / weekCount }, // P5 (Add Phase)
    { start: 3 / weekCount, width: 1 / weekCount }, // P6 (Add Phase)
    { start: 3 / weekCount, width: 2 / weekCount }, // P7 (Add Phase)
  ];

  // Phase 1 detail bullets
  const phase1Bullets = [
    'Project Team and Client Introductions',
    'Set up File Sharing and Document Collaboration',
    'Establish Meeting and Client Update Preferences',
    'Project Success and Plan Review',
    'Next Steps + Questions',
    'Conduct kickoff meeting to establish project planning, communications, and roles',
  ];

  // Phase 2 detail
  const phase2Bullets = [
    'Review Careers Page and provide up to two (2) page re-design concepts to incorporate the cultural framework',
    'Create standard language statements for leader of self, team and org for incorporation in all job descriptions/job postings. Develop standard job description template.',
    'Develop up to four (4) Social recruitment posts, incorporating the cultural framework',
    'Develop a custom Interview guide, aligning behavioral questions to the culture code',
    'Develop custom interview training session',
  ];

  return (
    <SlideFrame bg="#FFFCF7">
      <BrandStrip top={1598} />
      {/* Header — title + subtitle */}
      <div style={{ position: 'absolute', left: 119, top: 100, width: 930 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 66,
          color: '#142D4F',
          lineHeight: 1.0,
        }}>Statement of Work</div>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 40,
          color: '#142D4F',
          lineHeight: 1.1,
          marginTop: 28,
        }}>Project Plan Overview</div>
      </div>

      {/* Gantt-style week chart */}
      <div style={{
        position: 'absolute',
        left: 119,
        top: 285,
        width: 952,
      }}>
        {/* Week headers */}
        <div style={{ display: 'flex', marginLeft: 280 }}>
          {weeks.map((w, i) => (
            <div key={i} style={{
              flex: 1,
              textAlign: 'center',
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 18,
              color: '#142D4F',
              padding: '6px 0 10px 0',
            }}>{w}</div>
          ))}
        </div>

        {/* Phase rows */}
        {phaseNames.map((name, i) => {
          const isPlaceholder = name.startsWith('Add ');
          return (
            <div key={i} style={{
              display: 'flex',
              alignItems: 'center',
              borderTop: '1px solid #D0D0D0',
              padding: '10px 0',
            }}>
              <div style={{
                width: 280,
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 18,
                fontWeight: 700,
                color: '#142D4F',
                paddingRight: 12,
                lineHeight: 1.25,
              }}>{name}</div>
              <div style={{ flex: 1, position: 'relative', height: 18 }}>
                <div style={{
                  position: 'absolute',
                  left: `${gantt[i].start * 100}%`,
                  width: `${gantt[i].width * 100}%`,
                  top: 0,
                  height: 18,
                  background: '#E2F3F0',
                }} />
              </div>
            </div>
          );
        })}
        {/* Bottom border for last row */}
        <div style={{ borderTop: '1px solid #D0D0D0' }} />
      </div>

      {/* "Project Plan: In Detail" section header */}
      <div style={{ position: 'absolute', left: 119, top: 720, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 40,
          color: '#142D4F',
          lineHeight: 1.1,
        }}>Project Plan: In Detail</div>
      </div>

      {/* Phase 1: bold heading + bullets (no card, inline) */}
      <div style={{ position: 'absolute', left: 119, top: 830, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
        }}>Phase 1: {tweaks.phase1Name}</div>
        {phase1Bullets.map((b, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            color: '#55565A',
            lineHeight: 1.45,
            paddingLeft: 20,
            textIndent: -16,
            marginBottom: 4,
          }}>• {b}</div>
        ))}
      </div>

      {/* Phase 2: bold heading + sub-head + bullets (30px extra gap above heading) */}
      <div style={{ position: 'absolute', left: 119, top: 1130, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
        }}>Phase 2: {tweaks.phase2Name}</div>
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontWeight: 700,
          fontSize: 21,
          color: '#142D4F',
          marginBottom: 6,
        }}>Attract, Hire, Recruit</div>
        {phase2Bullets.map((b, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            color: '#55565A',
            lineHeight: 1.45,
            paddingLeft: 20,
            textIndent: -16,
            marginBottom: 4,
          }}>• {b}</div>
        ))}
      </div>

      <PageFooter pageNum={5} />
    </SlideFrame>
  );
};

// ─── SLIDE 6: Project Plan: In Detail, Continued ───
const Slide6 = ({ tweaks }) => {
  const phase3Bullets = [
    { h: 'Performance Strategy and Methodology Development', bullets: [
      'Develop a tailored performance management strategy aligned with organizational culture strategy, goals and objectives. This will include an overall performance calendar of events.',
      'Develop and concept customized performance management methodology, prototype, and process, transitioning from annual reviews to continuous feedback.',
      'Align organizational culture with long-term strategic vision by integrating the concept of goals.',
      'Develop rewards and recognition strategy to be incorporated within the enhanced performance framework.',
      'Create any feedback forms or other collateral to align with the strategy and performance calendar',
      'Beta and pilot performance concepts for feedback and iteration',
    ]},
    { h: 'Training + Development', bullets: [
      'Conduct up to two (2) training session focus groups to educate on the goal-setting process (e.g., introducing overall company goals and how they cascade throughout the organization, how to develop goals effectively, etc.).',
      'livingHR will record one (1) focus group session for continued client use',
    ]},
  ];
  const phase4Bullets = [
    'Develop up to twenty (20) unique job descriptions using the following methodology:',
  ];
  const phase4Sub = [
    'Define the goals of the position',
    'Understand and evaluate the current position',
    'Establish the essential functions of the role',
    'Distinguish between required qualifications and preferred qualifications',
    'Incorporate capabilities into the job descriptions',
  ];
  const phase4More = [
    'Develop a framework/template for job description architecture and job postings, including how to use non-biased, inclusive language, recommended length and tone',
    "Job description template will be designed using client's brand/style guide",
    'Conduct up to one (1) transition meeting with the talent/HR team to review how to create new job descriptions using the template for future new roles',
  ];

  return (
    <SlideFrame bg="#FFFCF7">
      <BrandStrip top={1598} />
      {/* Header — match slide 5 scale */}
      <div style={{ position: 'absolute', left: 119, top: 100, width: 930 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 66,
          color: '#142D4F',
          lineHeight: 1.0,
        }}>Statement of Work</div>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 40,
          color: '#142D4F',
          lineHeight: 1.1,
          marginTop: 28,
        }}>Project Plan: In Detail, Continued</div>
      </div>

      {/* Phase 3 — single column, same style as slide 5 phases */}
      <div style={{ position: 'absolute', left: 119, top: 340, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
        }}>Phase 3: Performance Management, Continued</div>
        {phase3Bullets.map((grp, gi) => (
          <div key={gi} style={{ marginBottom: 14 }}>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 21,
              color: '#142D4F',
              marginBottom: 6,
            }}>{grp.h}</div>
            {grp.bullets.map((b, i) => (
              <div key={i} style={{
                fontFamily: "'DM Sans', sans-serif",
                fontSize: 22,
                color: '#55565A',
                lineHeight: 1.45,
                paddingLeft: 20,
                textIndent: -16,
                marginBottom: 4,
              }}>• {b}</div>
            ))}
          </div>
        ))}
      </div>

      {/* Phase 4 — single column, below Phase 3 */}
      <div style={{ position: 'absolute', left: 119, top: 1060, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
        }}>Phase 4: Develop Job Descriptions</div>
        {phase4Bullets.map((b, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            color: '#55565A',
            lineHeight: 1.45,
            marginBottom: 6,
          }}>{b}</div>
        ))}
        <div style={{ marginLeft: 20, marginBottom: 8 }}>
          {phase4Sub.map((b, i) => (
            <div key={i} style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 22,
              color: '#55565A',
              lineHeight: 1.45,
              paddingLeft: 20,
              textIndent: -16,
              marginBottom: 4,
            }}>◦ {b}</div>
          ))}
        </div>
        {phase4More.map((b, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            color: '#55565A',
            lineHeight: 1.45,
            paddingLeft: 20,
            textIndent: -16,
            marginBottom: 4,
          }}>• {b}</div>
        ))}
      </div>

      <PageFooter pageNum={6} />
    </SlideFrame>
  );
};

// ─── SLIDE 7: Investment & Payment Terms ───
const Slide7 = ({ tweaks }) => {
  const scopeItems = Array(7).fill("Add what's included");
  const focusAreas = Array(4).fill('Add focus area');
  const addOns = [
    '[Editable] Add-On Name — [Editable] Price',
    '[Editable] Add-On Name — [Editable] Price',
  ];
  const assumptions = [
    'Pricing assumes standard scope and requirements as outlined above.',
    'Additional customization or expanded scope may be priced separately.',
  ];
  const notIncluded = [
    'Legal, tax, or compliance advisory services',
    'Services outside the Scope of Services described above',
  ];
  const clientResp = [
    'Timely access to required stakeholders and information',
    'Client participation in reviews and decision-making',
    'Alignment on priorities and scope as outlined above',
  ];

  return (
    <SlideFrame bg="#FFFCF7">
      <BrandStrip top={1598} />
      {/* Header */}
      <div style={{ position: 'absolute', left: 119, top: 86, width: 930 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 64,
          color: '#142D4F',
          lineHeight: 1.05,
        }}>Investment & Payment Terms</div>
      </div>

      {/* Fee Structure */}
      <div style={{ position: 'absolute', left: 119, top: 230, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 35,
          color: '#142D4F',
          paddingBottom: 10,
          borderBottom: '2px solid #142D4F',
          marginBottom: 14,
        }}>Fee Structure</div>
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 21,
          color: '#55565A',
          marginBottom: 16,
          fontStyle: 'italic',
        }}>livingHR's fees for the services outlined in this Statement of Work are as follows:</div>

        {/* Package row */}
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2.2fr 1fr 1.4fr',
          gap: 0,
          border: '1px solid #142D4F',
          background: '#142D4F',
        }}>
          <div style={{ padding: '14px 18px', color: '#FFFCF7', fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 22 }}>Package or Phase</div>
          <div style={{ padding: '14px 18px', color: '#FFFCF7', fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 22 }}>Amount</div>
          <div style={{ padding: '14px 18px', color: '#FFFCF7', fontFamily: "'Poppins', sans-serif", fontWeight: 700, fontSize: 22 }}>Pricing Model</div>
        </div>
        <div style={{
          display: 'grid',
          gridTemplateColumns: '2.2fr 1fr 1.4fr',
          border: '1px solid #E5E5E5',
          borderTop: 'none',
          background: '#FFFCF7',
        }}>
          <div style={{ padding: '16px 18px', fontFamily: "'DM Sans', sans-serif", fontSize: 22, color: tweaks.feePackage.startsWith('Package') ? '#737373' : '#142D4F' }}>{tweaks.feePackage}</div>
          <div style={{ padding: '16px 18px', fontFamily: "'DM Sans', sans-serif", fontSize: 22, fontWeight: 600, color: '#142D4F' }}>1 × {tweaks.feeAmount}</div>
          <div style={{ padding: '16px 18px', fontFamily: "'DM Sans', sans-serif", fontSize: 21, color: tweaks.feeModel.startsWith('Add') ? '#737373' : '#55565A', fontStyle: 'italic' }}>
            {tweaks.feeModel.startsWith('Add') ? tweaks.feeModel : tweaks.feeModel}
            <div style={{ fontSize: 18, color: '#A0A0A0', marginTop: 2 }}>(e.g., Fixed Fee, Monthly Retainer, Per User, Hourly)</div>
          </div>
        </div>
      </div>

      {/* Scope Includes — full width, single column */}
      <div style={{ position: 'absolute', left: 119, top: 540, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
          paddingBottom: 6,
          borderBottom: '1.5px solid #02B1AD',
        }}>Scope Includes</div>
        {scopeItems.map((s, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            color: '#737373',
            lineHeight: 1.5,
            paddingLeft: 20,
            textIndent: -16,
            marginBottom: 4,
          }}>• {s}</div>
        ))}
      </div>

      {/* Client Input and Focus Area — full width, stacked below Scope Includes */}
      <div style={{ position: 'absolute', left: 119, top: 900, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
          paddingBottom: 6,
          borderBottom: '1.5px solid #F8A05A',
        }}>Client Input and Focus Area</div>
        {focusAreas.map((s, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            color: '#737373',
            lineHeight: 1.5,
            paddingLeft: 20,
            textIndent: -16,
            marginBottom: 4,
          }}>• {s}</div>
        ))}
      </div>

      {/* Duration or Scope Anchor — full width, stacked below */}
      <div style={{ position: 'absolute', left: 119, top: 1140, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
          paddingBottom: 6,
          borderBottom: '1.5px solid #142D4F',
        }}>Duration or Scope Anchor</div>
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 22,
          color: '#55565A',
          lineHeight: 1.45,
        }}>Duration / Volume / Limits<br />
          <span style={{ color: '#A0A0A0', fontSize: 19 }}>(e.g., 6–8 weeks · Up to 25 users · Month-to-month)</span>
        </div>
      </div>

      {/* Optional Add-Ons */}
      <div style={{ position: 'absolute', left: 119, top: 1320, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
          paddingBottom: 6,
          borderBottom: '1.5px solid #52B9EA',
        }}>Optional Add-Ons</div>
        {addOns.map((s, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 20,
            color: '#737373',
            lineHeight: 1.5,
            paddingLeft: 12,
            textIndent: -12,
          }}>• {s}</div>
        ))}
      </div>

      <PageFooter pageNum={7} />
    </SlideFrame>
  );
};

// ─── SLIDE 7B: Pricing Assumptions/Exclusions (split off from Slide 7) ───
const Slide7b = ({ tweaks }) => {
  const assumptions = [
    'Pricing assumes standard scope and requirements as outlined above.',
    'Additional customization or expanded scope may be priced separately.',
  ];
  const notIncluded = [
    'Legal, tax, or compliance advisory services',
    'Services outside the Scope of Services described above',
  ];
  const clientResp = [
    'Timely access to required stakeholders and information',
    'Client participation in reviews and decision-making',
    'Alignment on priorities and scope as outlined above',
  ];
  return (
    <SlideFrame bg="#FFFCF7">
      <BrandStrip top={1598} />
      {/* Header */}
      <div style={{ position: 'absolute', left: 119, top: 100, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 66,
          color: '#142D4F',
          lineHeight: 1.0,
        }}>Investment & Payment Terms</div>
      </div>

      {/* Pricing Assumptions / Exclusions */}
      <div style={{ position: 'absolute', left: 119, top: 260, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
          paddingBottom: 6,
          borderBottom: '1.5px solid #142D4F',
        }}>Pricing Assumptions/Exclusions</div>
        {assumptions.map((s, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            color: '#142D4F',
            lineHeight: 1.5,
            paddingLeft: 20,
            textIndent: -16,
            marginBottom: 6,
          }}>• {s}</div>
        ))}
        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 22,
          color: '#142D4F',
          lineHeight: 1.5,
          marginTop: 14,
          fontWeight: 700,
        }}>Unless otherwise agreed in writing, the following are not included:</div>
        {notIncluded.map((s, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            color: '#142D4F',
            lineHeight: 1.5,
            paddingLeft: 20,
            textIndent: -16,
            marginBottom: 6,
          }}>• {s}</div>
        ))}

        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 22,
          color: '#142D4F',
          lineHeight: 1.5,
          marginTop: 14,
          fontWeight: 700,
        }}>Client participation:</div>
        {clientResp.map((s, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            color: '#142D4F',
            lineHeight: 1.5,
            paddingLeft: 20,
            textIndent: -16,
            marginBottom: 6,
          }}>• {s}</div>
        ))}

        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 20,
          color: '#55565A',
          lineHeight: 1.5,
          marginTop: 20,
          fontStyle: 'italic',
        }}>Any changes to the scope of services, fees, or timelines outlined in this Statement of Work must be agreed to in writing by both parties through a formal amendment.</div>
      </div>

      <PageFooter pageNum={8} />
    </SlideFrame>
  );
};

// ─── SLIDE 8: Investment & Payment Terms, Continued (Payment schedules) ───
const Slide8 = ({ tweaks }) => {
  const generalTerms = [
    'Workplace diagnostic due upon commencement.',
    'Project: Due ⅓ upon commencement, ⅓ upon 60 days post kick-off, ⅓ upon completion.',
    'Monthly Support: 100% billed monthly at the start of the month, due upon receipt.',
  ];
  const retainedSections = [
    { h: 'Initial Retainer Payment', b: 'The Client agrees to pay the first third (33.3%) of the total search fee as an initial retainer upon signing this Agreement. This payment secures the Firm\'s commitment to conducting the search and covers initial activities, including defining the role requirements, conducting market research, and beginning candidate identification.' },
    { h: 'Progress Payment', b: 'The Client agrees to pay the second third (33.3%) of the total search fee upon the presentation of a shortlist of qualified candidates by the Firm. This payment acknowledges the progress made in the search and supports continued candidate sourcing, engagement, and vetting efforts.' },
    { h: 'Completion Payment', b: 'The Client agrees to pay the final third (33.3%) of the total search fee upon the successful placement of a candidate. This payment is due upon the candidate\'s acceptance of the offer or, as otherwise agreed, on their official start date.' },
  ];
  const additionalTerms = [
    'All payments are due upon receipt.',
    'In the event the search is canceled or delayed by the Client after the initiation of services, the Firm retains any payments made up to that point, as well as any fees accrued for work performed beyond the initial retainer.',
    'There are no refunds on placements; however, if a candidate is terminated within 90 days, livingHR will provide a backfill placement.',
  ];
  const rightCol = [
    { h: 'Contingent Search', b: 'For exclusive contingent search agreements, the fee is due upon the candidate offer acceptance.' },
    { h: 'Out-of-Scope & Overages', b: 'Out-of-scope work or pre-approved overages will appear and be billed in the following month\'s invoice and will be charged at $195.00/hour. All Statements of Work or additional hours/out-of-scope work will be approved by the client and livingHR in advance.' },
    { h: 'Renewal & Extensions', b: 'The client will be notified in writing 45 days prior to the completion of the scope with the option to renew. We understand that priorities shift, and we are happy to extend. If your project extends beyond four (4) weeks of the intended project plan, a fee will be applied based on the number of additional hours, project scope, and complexity.' },
    { h: 'Travel', b: 'Any travel will be billed as a pass-through with client approval.' },
  ];
  return (
    <SlideFrame bg="#FFFCF7">
      <BrandStrip top={1598} />
      {/* Header — match slide 7 section heading scale (29pt) */}
      <div style={{ position: 'absolute', left: 119, top: 100, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          lineHeight: 1.1,
          paddingBottom: 6,
          borderBottom: '1.5px solid #142D4F',
        }}>Pricing Assumptions/Exclusions, Continued</div>
      </div>

      {/* Payment Schedule */}
      <div style={{ position: 'absolute', left: 119, top: 200, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
        }}>Payment Schedule</div>
        {generalTerms.map((t, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            color: '#142D4F',
            lineHeight: 1.5,
            paddingLeft: 20,
            textIndent: -16,
            marginBottom: 6,
          }}>• {t}</div>
        ))}

        <div style={{
          fontFamily: "'DM Sans', sans-serif",
          fontSize: 20,
          color: '#55565A',
          lineHeight: 1.45,
          marginTop: 14,
          padding: '12px 16px',
          background: '#FAF7F3',
          borderLeft: '3px solid #F8A05A',
          fontStyle: 'italic',
        }}>Recruiting Support: ***Any Director level and up roles are fee-based contingent and executive retained and are not included in the Managed Services recruiting.</div>
      </div>

      {/* Executive Retained Search */}
      <div style={{ position: 'absolute', left: 119, top: 490, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
          paddingBottom: 6,
          borderBottom: '1.5px solid #142D4F',
        }}>Executive Retained Search</div>
        {retainedSections.map((s, i) => (
          <div key={i} style={{ marginTop: 12 }}>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 21,
              color: '#142D4F',
              marginBottom: 4,
            }}>{s.h}</div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 22,
              color: '#55565A',
              lineHeight: 1.45,
            }}>{s.b}</div>
          </div>
        ))}
      </div>

      {/* Additional Terms moved to Slide 8b */}

      <PageFooter pageNum={9} />
    </SlideFrame>
  );
};

// ─── SLIDE 8B: Additional Terms (split off from Slide 8) ───
const Slide8b = ({ tweaks }) => {
  const additionalTerms = [
    'All payments are due upon receipt.',
    'In the event the search is canceled or delayed by the Client after the initiation of services, the Firm retains any payments made up to that point, as well as any fees accrued for work performed beyond the initial retainer.',
    'There are no refunds on placements; however, if a candidate is terminated within 90 days, livingHR will provide a backfill placement.',
  ];
  const sections = [
    { h: 'Contingent Search', b: 'For exclusive contingent search agreements, the fee is due upon the candidate offer acceptance.' },
    { h: 'Out-of-Scope & Overages', b: 'Out-of-scope work or pre-approved overages will appear and be billed in the following month\'s invoice and will be charged at $195.00/hour. All Statements of Work or additional hours/out-of-scope work will be approved by the client and livingHR in advance.' },
    { h: 'Renewal & Extensions', b: 'The client will be notified in writing 45 days prior to the completion of the scope with the option to renew. We understand that priorities shift, and we are happy to extend. If your project extends beyond four (4) weeks of the intended project plan, a fee will be applied based on the number of additional hours, project scope, and complexity.' },
    { h: 'Travel', b: 'Any travel will be billed as a pass-through with client approval.' },
  ];
  return (
    <SlideFrame bg="#FFFCF7">
      <BrandStrip top={1598} />
      {/* Header */}
      <div style={{ position: 'absolute', left: 119, top: 100, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 66,
          color: '#142D4F',
          lineHeight: 1.0,
        }}>Investment & Payment Terms</div>
      </div>

      {/* Additional Terms */}
      <div style={{ position: 'absolute', left: 119, top: 260, width: 952 }}>
        <div style={{
          fontFamily: "'Poppins', sans-serif",
          fontWeight: 700,
          fontSize: 29,
          color: '#142D4F',
          marginBottom: 10,
          paddingBottom: 6,
          borderBottom: '1.5px solid #142D4F',
        }}>Additional Terms</div>

        {additionalTerms.map((t, i) => (
          <div key={i} style={{
            fontFamily: "'DM Sans', sans-serif",
            fontSize: 22,
            color: '#142D4F',
            lineHeight: 1.5,
            paddingLeft: 20,
            textIndent: -16,
            marginBottom: 8,
          }}>• {t}</div>
        ))}

        {sections.map((s, i) => (
          <div key={i} style={{ marginTop: 16 }}>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontWeight: 700,
              fontSize: 22,
              color: '#142D4F',
              marginBottom: 4,
            }}>{s.h}</div>
            <div style={{
              fontFamily: "'DM Sans', sans-serif",
              fontSize: 22,
              color: '#55565A',
              lineHeight: 1.45,
            }}>{s.b}</div>
          </div>
        ))}
      </div>

      <PageFooter pageNum={10} />
    </SlideFrame>
  );
};

Object.assign(window, { Slide5, Slide6, Slide7, Slide7b, Slide8, Slide8b });
