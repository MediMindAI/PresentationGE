/**
 * slide-data.js
 *
 * Configuration data and template renderer for the 17 "feature-hero" slides
 * in the MediMind presentation (slides 20-29, 31-33, 36-39).
 *
 * Each slide shares an identical structure:
 *   - Logo + website URL (boilerplate)
 *   - Solutions header: audience badge, title, optional subtitle
 *   - Gallery panel: images with nav arrows, dots, counter
 *   - Highlights panel: 2-4 highlight cards with icon, title, description, badges
 *
 * Usage:
 *   <script src="js/slide-data.js"></script>
 *   // Then to render:
 *   const html = renderFeatureHeroSlide(featureHeroSlides[0]);
 *   document.querySelector('#target').innerHTML = html;
 */

// ---------------------------------------------------------------------------
// Slide configuration data
// ---------------------------------------------------------------------------

const featureHeroSlides = [
  // ── Slide 20: AI Medical Chatbot ──────────────────────────────────────
  {
    slideNum: 20,
    badgeKey: 'slide20_badge',
    badgeText: 'For Doctors',
    titleKey: 'slide20_title',
    titleText: 'AI Medical Chatbot',
    titleHasHtml: false,
    galleryId: 'chatbot',
    images: [
      { alt: 'Case Ready for AI Discussion' },
      { alt: 'AI Clinical Discussion' },
    ],
    imageSrcs: [
      'images/slide20-case-ready-for-ai-discussion.png',
      'images/slide20-ai-clinical-discussion.png',
    ],
    navStyle: 'fill', // "fill" | "stroke" | "none"
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6"/><path d="M23 11h-6"/></svg>',
        titleKey: 'slide20_card1_title',
        titleText: 'Complete Patient Intelligence',
        titleHasHtml: false,
        descKey: 'slide20_card1_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide20_card1_badge1', text: 'Full EHR Access' },
          { key: 'slide20_card1_badge2', text: 'Every Patient' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
        titleKey: 'slide20_card2_title',
        titleText: 'Instant Clinical Summarization',
        titleHasHtml: false,
        descKey: 'slide20_card2_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide20_card2_badge1', text: 'One-Click Summary' },
          { key: 'slide20_card2_badge2', text: '2.5M+ Sources' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
        titleKey: 'slide20_card3_title',
        titleText: 'Treatment Plan Suggestions',
        titleHasHtml: false,
        descKey: 'slide20_card3_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide20_card3_badge1', text: 'Evidence-Based' },
          { key: 'slide20_card3_badge2', text: 'Personalized' },
        ],
      },
    ],
  },

  // ── Slide 21: Clinical Case Discussion ────────────────────────────────
  {
    slideNum: 21,
    badgeKey: 'slide21_badge',
    badgeText: 'For Doctors',
    titleKey: 'slide21_title',
    titleText: 'Clinical Case Discussion',
    titleHasHtml: false,
    galleryId: 'cases',
    images: [
      { alt: 'AI Case Discussion with Full Patient Context' },
    ],
    imageSrcs: [
      'images/slide21-ai-case-discussion-with-full-patient-context.png',
    ],
    navStyle: 'none', // single image, no nav arrows
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 12 18.469c-1.006 0-1.914.44-2.536 1.139l-.548-.548z"/></svg>',
        titleKey: 'slide21_card1_title',
        titleText: 'Professional Case Study',
        titleHasHtml: false,
        descKey: 'slide21_card1_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide21_card1_badge1', text: 'Differential Dx' },
          { key: 'slide21_card1_badge2', text: 'Ranked Probability' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
        titleKey: 'slide21_card2_title',
        titleText: 'Deep Clinical Context',
        titleHasHtml: false,
        descKey: 'slide21_card2_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide21_card2_badge1', text: 'Cross-Reference' },
          { key: 'slide21_card2_badge2', text: 'Risk Alerts' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        titleKey: 'slide21_card3_title',
        titleText: 'Anonymized &amp; Secure',
        titleHasHtml: true,
        descKey: 'slide21_card3_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide21_card3_badge1', text: 'Auto-Anonymized' },
          { key: 'slide21_card3_badge2', text: 'HIPAA-Ready' },
        ],
      },
    ],
  },

  // ── Slide 22: Patient Case Hub ────────────────────────────────────────
  {
    slideNum: 22,
    badgeKey: 'slide22_badge',
    badgeText: 'For Doctors',
    titleKey: 'slide22_title',
    titleText: 'Patient Case Hub',
    titleHasHtml: false,
    galleryId: 'hub',
    images: [
      { alt: 'Cases Grid View' },
      { alt: 'Cases Kanban Board' },
    ],
    imageSrcs: [
      'images/slide22-cases-grid-view.png',
      'images/slide22-cases-kanban-board.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/></svg>',
        titleKey: 'slide22_card1_title',
        titleText: 'One-Click Case from Any Patient',
        titleHasHtml: false,
        descKey: 'slide22_card1_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide22_card1_badge1', text: 'Auto-Generated' },
          { key: 'slide22_card1_badge2', text: 'FHIR-Linked' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
        titleKey: 'slide22_card2_title',
        titleText: 'Instant AI Discussion',
        titleHasHtml: false,
        descKey: 'slide22_card2_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide22_card2_badge1', text: 'Zero Context Loss' },
          { key: 'slide22_card2_badge2', text: 'One Click' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        titleKey: 'slide22_card3_title',
        titleText: 'Organized Case Library',
        titleHasHtml: false,
        descKey: 'slide22_card3_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide22_card3_badge1', text: 'Searchable' },
          { key: 'slide22_card3_badge2', text: 'By Specialty' },
        ],
      },
    ],
  },

  // ── Slide 23: AI Lab Analysis ─────────────────────────────────────────
  {
    slideNum: 23,
    badgeKey: 'slide23_audience_badge',
    badgeText: 'For Doctors',
    titleKey: 'slide23_title',
    titleText: 'AI Lab Analysis',
    titleHasHtml: false,
    galleryId: 'labanalysis',
    images: [
      { alt: '4-Step AI Analysis Pipeline' },
      { alt: 'OCR Extraction & Clinical Interpretation' },
      { alt: 'Identified Issues & Action Plans' },
      { alt: 'Analysis History' },
      { alt: 'Patient Lab Results in EHR' },
    ],
    imageSrcs: [
      'images/slide23-4-step-ai-analysis-pipeline.png',
      'images/slide23-ocr-extraction-clinical-interpretation.png',
      'images/slide23-identified-issues-action-plans.png',
      'images/slide23-analysis-history.png',
      'images/slide23-patient-lab-results-in-ehr.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
        titleKey: 'slide23_highlight1_title',
        titleText: 'Upload Any Lab Report',
        titleHasHtml: false,
        descKey: 'slide23_highlight1_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide23_highlight1_badge1', text: 'OCR Extraction' },
          { key: 'slide23_highlight1_badge2', text: 'Auto-Detection' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
        titleKey: 'slide23_highlight2_title',
        titleText: 'Patient-Context Interpretation',
        titleHasHtml: false,
        descKey: 'slide23_highlight2_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide23_highlight2_badge1', text: 'Full EHR Context' },
          { key: 'slide23_highlight2_badge2', text: 'Clinical Reasoning' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
        titleKey: 'slide23_highlight3_title',
        titleText: 'Flagged Issues &amp; Action Plans',
        titleHasHtml: true,
        descKey: 'slide23_highlight3_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide23_highlight3_badge1', text: 'Auto-Flagging' },
          { key: 'slide23_highlight3_badge2', text: 'Action Plans' },
        ],
      },
    ],
  },

  // ── Slide 24: MediScribe - Voice to Documentation ────────────────────
  {
    slideNum: 24,
    badgeKey: 'slide24_audience_badge',
    badgeText: 'For Doctors',
    titleKey: 'slide24_title',
    titleText: 'MediScribe &mdash; Voice to Documentation',
    titleHasHtml: true,
    galleryId: 'mediscribe1',
    images: [
      { alt: 'Voice Recording Session with Generated Medical Text' },
      { alt: 'AI-Generated Clinical Report with Form 100' },
      { alt: 'Patient EHR with AI Generate Button' },
      { alt: 'Generated Documentation in Patient Record' },
    ],
    imageSrcs: [
      'images/slide24-voice-recording-session-with-generated-medical-tex.png',
      'images/slide24-ai-generated-clinical-report-with-form-100.png',
      'images/slide24-patient-ehr-with-ai-generate-button.png',
      'images/slide24-generated-documentation-in-patient-record.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
        titleKey: 'slide24_highlight1_title',
        titleText: 'Record &amp; Transcribe',
        titleHasHtml: true,
        descKey: 'slide24_highlight1_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide24_highlight1_badge1', text: 'Voice-to-Text' },
          { key: 'slide24_highlight1_badge2', text: 'Real-Time' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
        titleKey: 'slide24_highlight2_title',
        titleText: 'Automatic Form 100 Generation',
        titleHasHtml: false,
        descKey: 'slide24_highlight2_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide24_highlight2_badge1', text: 'Form 100' },
          { key: 'slide24_highlight2_badge2', text: 'Patient Context' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/><path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/></svg>',
        titleKey: 'slide24_highlight3_title',
        titleText: 'Full-Feature Medical Scribe',
        titleHasHtml: false,
        descKey: 'slide24_highlight3_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide24_highlight3_badge1', text: 'SOP Creation' },
          { key: 'slide24_highlight3_badge2', text: 'EMR-Integrated' },
        ],
      },
    ],
  },

  // ── Slide 25: MediScribe - Specialty AI Templates ────────────────────
  {
    slideNum: 25,
    badgeKey: 'slide25_audience_badge',
    badgeText: 'For Doctors',
    titleKey: 'slide25_title',
    titleText: 'MediScribe &mdash; Specialty AI Templates',
    titleHasHtml: true,
    galleryId: 'mediscribe2',
    images: [
      { alt: 'Templates Library with Specialty AI Agents' },
      { alt: 'ICD-10 Diagnosis Selection for AI Generation' },
      { alt: 'Custom Template Creation Wizard' },
    ],
    imageSrcs: [
      'images/slide25-templates-library-with-specialty-ai-agents.png',
      'images/slide25-icd-10-diagnosis-selection-for-ai-generation.png',
      'images/slide25-custom-template-creation-wizard.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 1 1 7.072 0l-.548.547A3.374 3.374 0 0 0 12 18.469c-1.006 0-1.914.44-2.536 1.139l-.548-.548z"/></svg>',
        titleKey: 'slide25_highlight1_title',
        titleText: 'Specialty-Trained AI Agents',
        titleHasHtml: false,
        descKey: 'slide25_highlight1_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide25_highlight1_badge1', text: 'ICD-10 Specific' },
          { key: 'slide25_highlight1_badge2', text: 'Quality Guaranteed' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><path d="M15 2H9a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h6a1 1 0 0 0 1-1V3a1 1 0 0 0-1-1z"/></svg>',
        titleKey: 'slide25_highlight2_title',
        titleText: 'Custom Doctor Templates',
        titleHasHtml: false,
        descKey: 'slide25_highlight2_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide25_highlight2_badge1', text: 'Personalized' },
          { key: 'slide25_highlight2_badge2', text: '3-Step Wizard' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>',
        titleKey: 'slide25_highlight3_title',
        titleText: 'One-Click from Any Patient',
        titleHasHtml: false,
        descKey: 'slide25_highlight3_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide25_highlight3_badge1', text: 'Any Patient' },
          { key: 'slide25_highlight3_badge2', text: 'Instant Output' },
        ],
      },
    ],
  },

  // ── Slide 26: Hospital Command Center & Patient Cards ────────────────
  {
    slideNum: 26,
    badgeKey: 'slide26_audience_badge',
    badgeText: 'For Doctors',
    titleKey: 'slide26_title',
    titleText: 'Hospital Command Center &amp; Patient Cards',
    titleHasHtml: true,
    galleryId: 'bedmgmt',
    images: [
      { alt: 'Hospital Command Center \u2014 real-time bed monitoring' },
      { alt: 'Department drill-down with room board view' },
      { alt: 'Room-level bed occupancy with patient IDs' },
      { alt: 'Patient Info Card \u2014 overview, notes, transfer, discharge' },
      { alt: 'Patient Card \u2014 media, documents, and activity log' },
    ],
    imageSrcs: [
      'images/slide26-hospital-command-center-real-time-bed-monitoring.png',
      'images/slide26-department-drill-down-with-room-board-view.png',
      'images/slide26-room-level-bed-occupancy-with-patient-ids.png',
      'images/slide26-patient-info-card-overview-notes-transfer-discharg.png',
      'images/slide26-patient-card-media-documents-and-activity-log.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
        titleKey: 'slide26_highlight1_title',
        titleText: 'Full Hospital Visibility',
        titleHasHtml: false,
        descKey: 'slide26_highlight1_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide26_highlight1_badge1', text: 'Real-Time' },
          { key: 'slide26_highlight1_badge2', text: 'Bed Board' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
        titleKey: 'slide26_highlight2_title',
        titleText: 'Shared Patient Cards',
        titleHasHtml: false,
        descKey: 'slide26_highlight2_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide26_highlight2_badge1', text: 'Shift Handoff' },
          { key: 'slide26_highlight2_badge2', text: 'Media Upload' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
        titleKey: 'slide26_highlight3_title',
        titleText: 'AI-Powered Context',
        titleHasHtml: false,
        descKey: 'slide26_highlight3_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide26_highlight3_badge1', text: 'AI Summary' },
          { key: 'slide26_highlight3_badge2', text: 'Doctor-to-Doctor' },
        ],
      },
    ],
  },

  // ── Slide 27: Patient Card & Real-Time Clinical Scoring ──────────────
  {
    slideNum: 27,
    badgeKey: 'slide27_audience_badge',
    badgeText: 'For Doctors',
    titleKey: 'slide27_title',
    titleText: 'Patient Card &amp; Real-Time Clinical Scoring',
    titleHasHtml: true,
    galleryId: 'patientcard',
    images: [
      { alt: 'Vitals with LACE, qSOFA, SOFA scores and SEP-1 compliance' },
      { alt: 'NEWS2 vitals form with SOFA component breakdown' },
      { alt: 'Patient overview \u2014 allergies, medications, problems, visit history' },
    ],
    imageSrcs: [
      'images/slide27-vitals-with-lace-qsofa-sofa-scores-and-sep-1-compl.png',
      'images/slide27-news2-vitals-form-with-sofa-component-breakdown.png',
      'images/slide27-patient-overview-allergies-medications-problems-vi.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M22 12h-4l-3 9L9 3l-3 9H2"/></svg>',
        titleKey: 'slide27_highlight1_title',
        titleText: 'Live Clinical Risk Scores',
        titleHasHtml: false,
        descKey: 'slide27_highlight1_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide27_highlight1_badge1', text: 'LACE / qSOFA / SOFA' },
          { key: 'slide27_highlight1_badge2', text: 'NEWS2' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
        titleKey: 'slide27_highlight2_title',
        titleText: 'AI-Powered Documentation',
        titleHasHtml: false,
        descKey: 'slide27_highlight2_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide27_highlight2_badge1', text: 'AI Autofill' },
          { key: 'slide27_highlight2_badge2', text: 'Auto-Generated Notes' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
        titleKey: 'slide27_highlight3_title',
        titleText: 'Why These Scores Matter',
        titleHasHtml: false,
        descKey: 'slide27_highlight3_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide27_highlight3_badge1', text: 'Early Warning' },
          { key: 'slide27_highlight3_badge2', text: 'SEP-1 Compliance' },
        ],
      },
    ],
  },

  // ── Slide 28: Research Studies & AI Patient Screening ─────────────────
  {
    slideNum: 28,
    badgeKey: 'slide28_audience_badge',
    badgeText: 'For Researchers',
    titleKey: 'slide28_title',
    titleText: 'Research Studies &amp; AI Patient Screening',
    titleHasHtml: true,
    galleryId: 'research1',
    images: [
      { alt: 'Clinical Trials dashboard with 10 trials, phase distribution, and status filters' },
      { alt: 'Trial detail \u2014 description, enrollment progress, phase, sponsor, PI' },
      { alt: 'Eligibility criteria builder \u2014 inclusion and exclusion rules' },
    ],
    imageSrcs: [
      'images/slide28-clinical-trials-dashboard-with-10-trials-phase-dis.png',
      'images/slide28-trial-detail-description-enrollment-progress-phase.png',
      'images/slide28-eligibility-criteria-builder-inclusion-and-exclusi.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 5H7a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2h-2"/><rect x="9" y="3" width="6" height="4" rx="2"/></svg>',
        titleKey: 'slide28_highlight1_title',
        titleText: 'Full Trial Management',
        titleHasHtml: false,
        descKey: 'slide28_highlight1_desc',
        descHasHtml: true,
        badges: [
          // Note: slide28 highlight1 only has badge2, no badge1 (anomaly in source)
          { key: 'slide28_highlight1_badge2', text: 'Enrollment Tracking' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="22 12 18 12 15 21 9 3 6 12 2 12"/></svg>',
        titleKey: 'slide28_highlight2_title',
        titleText: 'Smart Eligibility Criteria',
        titleHasHtml: false,
        descKey: 'slide28_highlight2_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide28_highlight2_badge1', text: 'Inclusion / Exclusion' },
          { key: 'slide28_highlight2_badge2', text: 'Structured Rules' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>',
        titleKey: 'slide28_highlight3_title',
        titleText: 'AI Database Screening',
        titleHasHtml: false,
        descKey: 'slide28_highlight3_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide28_highlight3_badge1', text: 'Auto-Scan' },
          { key: 'slide28_highlight3_badge2', text: 'Match Scoring' },
        ],
      },
    ],
  },

  // ── Slide 29: Recruitment Pipeline & Consent ─────────────────────────
  {
    slideNum: 29,
    badgeKey: 'slide29_audience_badge',
    badgeText: 'For Researchers',
    titleKey: 'slide29_title',
    titleText: 'Recruitment Pipeline &amp; Consent',
    titleHasHtml: true,
    galleryId: 'research2',
    images: [
      { alt: 'Screening results \u2014 patient match scores with criteria breakdown' },
      { alt: 'Digital consent capture with e-signature and HIPAA authorization' },
      { alt: 'Recruitment analytics funnel \u2014 screened to enrolled conversion' },
    ],
    imageSrcs: [
      'images/slide29-screening-results-patient-match-scores-with-criter.png',
      'images/slide29-digital-consent-capture-with-e-signature-and-hipaa.png',
      'images/slide29-recruitment-analytics-funnel-screened-to-enrolled-.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><path d="M20 8v6"/><path d="M23 11h-6"/></svg>',
        titleKey: 'slide29_highlight1_title',
        titleText: 'Ranked Screening Results',
        titleHasHtml: false,
        descKey: 'slide29_highlight1_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide29_highlight1_badge1', text: 'Score Ranking' },
          { key: 'slide29_highlight1_badge2', text: 'One-Click Enroll' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><path d="M12 18v-6"/><path d="M9 15l3 3 3-3"/></svg>',
        titleKey: 'slide29_highlight2_title',
        titleText: 'Digital Consent &amp; e-Signature',
        titleHasHtml: true,
        descKey: 'slide29_highlight2_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide29_highlight2_badge1', text: 'e-Signature' },
          { key: 'slide29_highlight2_badge2', text: 'HIPAA' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>',
        titleKey: 'slide29_highlight3_title',
        titleText: 'Recruitment Analytics',
        titleHasHtml: false,
        descKey: 'slide29_highlight3_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide29_highlight3_badge1', text: 'Funnel Tracking' },
          { key: 'slide29_highlight3_badge2', text: 'Export' },
        ],
      },
    ],
  },

  // ── Slide 31: Telemedicine & Appointment Scheduling ──────────────────
  {
    slideNum: 31,
    badgeKey: 'slide31_badge_for_patients',
    badgeText: 'For Patients',
    titleKey: 'slide31_title',
    titleText: 'Telemedicine &amp; Appointment Scheduling',
    titleHasHtml: false,
    galleryId: 'telehealth',
    images: [
      { alt: 'Step-by-step appointment booking \u2014 choose visit type: Check-up, Follow-up, Video, Phone' },
      { alt: 'Appointment confirmation \u2014 date, provider, telehealth badge, reminders' },
      { alt: 'Patient appointment dashboard \u2014 upcoming & past visits, calendar toggle, Join Video Call' },
      { alt: 'Pre-call device setup \u2014 camera & microphone permissions check' },
      { alt: 'All pre-call checks passed \u2014 permissions, camera, mic, speakers, network 100%' },
      { alt: 'Patient waiting room \u2014 YOUR TURN! Join Now with device status confirmed' },
      { alt: 'Video call interface \u2014 timer, participants, mute, camera, screen share, chat' },
      { alt: 'Doctor EMR \u2014 Upcoming Consultations with Join Video Call, schedule & waiting room tabs' },
    ],
    imageSrcs: [
      'images/slide31-step-by-step-appointment-booking-choose-visit-type.png',
      'images/slide31-appointment-confirmation-date-provider-telehealth-.png',
      'images/slide31-patient-appointment-dashboard-upcoming-past-visits.png',
      'images/slide31-pre-call-device-setup-camera-microphone-permission.png',
      'images/slide31-all-pre-call-checks-passed-permissions-camera-mic-.png',
      'images/slide31-patient-waiting-room-your-turn-join-now-with-devic.png',
      'images/slide31-video-call-interface-timer-participants-mute-camer.png',
      'images/slide31-doctor-emr-upcoming-consultations-with-join-video-.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>',
        titleKey: 'slide31_highlight1_title',
        titleText: 'Self-Service Scheduling',
        titleHasHtml: false,
        descKey: 'slide31_highlight1_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide31_badge_visit_types', text: '4 Visit Types' },
          { key: 'slide31_badge_realtime_slots', text: 'Real-Time Slots' },
          { key: 'slide31_badge_portal_payment', text: 'In-Portal Payment' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polygon points="23 7 16 12 23 17 23 7"/><rect x="1" y="5" width="15" height="14" rx="2"/></svg>',
        titleKey: 'slide31_highlight2_title',
        titleText: 'End-to-End Telemedicine',
        titleHasHtml: false,
        descKey: 'slide31_highlight2_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide31_badge_device_testing', text: 'Device Testing' },
          { key: 'slide31_badge_waiting_room', text: 'Waiting Room' },
          { key: 'slide31_badge_doctor_dashboard', text: 'Doctor Dashboard' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
        titleKey: 'slide31_highlight3_title',
        titleText: 'Full Documentation Trail',
        titleHasHtml: false,
        descKey: 'slide31_highlight3_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide31_badge_auto_summary', text: 'Auto-Summary' },
        ],
      },
    ],
  },

  // ── Slide 32: Health Records & Wearable Integration ──────────────────
  {
    slideNum: 32,
    badgeKey: 'slide31_badge_for_patients', // reuses slide31 badge key
    badgeText: 'For Patients',
    titleKey: 'slide32_title',
    titleText: 'Health Records &amp; Wearable Integration',
    titleHasHtml: false,
    galleryId: 'portal-health',
    images: [
      { alt: 'Visit Summaries \u2014 encounter history with dates, doctors, diagnoses, and status' },
      { alt: 'Allergies \u2014 critical alerts, severity badges, reaction details' },
      { alt: 'Immunizations \u2014 dose progress, overdue alerts, schedule appointment' },
      { alt: 'Wearables \u2014 connected devices with Apple Health and Health Connect' },
      { alt: 'Add Device \u2014 Fitbit, Garmin, Withings, Oura Ring, WHOOP with tracked metrics' },
    ],
    imageSrcs: [
      'images/slide32-visit-summaries-encounter-history-with-dates-docto.png',
      'images/slide32-allergies-critical-alerts-severity-badges-reaction.png',
      'images/slide32-immunizations-dose-progress-overdue-alerts-schedul.png',
      'images/slide32-wearables-connected-devices-with-apple-health-and-.png',
      'images/slide32-add-device-fitbit-garmin-withings-oura-ring-whoop-.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>',
        titleKey: 'slide32_highlight1_title',
        titleText: 'Complete Health Records',
        titleHasHtml: false,
        descKey: 'slide32_highlight1_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide32_badge_visit_history', text: 'Visit History' },
          { key: 'slide32_badge_allergies', text: 'Allergies' },
          { key: 'slide32_badge_immunizations', text: 'Immunizations' },
          { key: 'slide32_badge_family_access', text: 'Family Access' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="6" y="2" width="12" height="20" rx="2"/><line x1="12" y1="18" x2="12" y2="18.01"/></svg>',
        titleKey: 'slide32_highlight2_title',
        titleText: 'Wearable Device Integration',
        titleHasHtml: false,
        descKey: 'slide32_highlight2_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide32_badge_devices', text: '5+ Devices' },
          { key: 'slide32_badge_auto_sync', text: 'Auto-Sync' },
          { key: 'slide32_badge_provider_view', text: 'Provider View' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        titleKey: 'slide32_highlight3_title',
        titleText: 'AI Health Insights',
        titleHasHtml: false,
        descKey: 'slide32_highlight3_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide25_highlight2_badge1', text: 'Personalized' }, // reuses slide25 key
          { key: 'slide32_badge_evidence_based', text: 'Evidence-Based' },
          { key: 'slide32_badge_educational', text: 'Educational' },
        ],
      },
    ],
  },

  // ── Slide 33: Messaging, Billing & Care Plans ────────────────────────
  {
    slideNum: 33,
    badgeKey: 'slide31_badge_for_patients', // reuses slide31 badge key
    badgeText: 'For Patients',
    titleKey: 'slide33_title',
    titleText: 'Messaging, Billing &amp; Care Plans',
    titleHasHtml: false,
    galleryId: 'portal-comm',
    images: [
      { alt: 'Messages \u2014 chat with healthcare providers, urgency badges, document sharing' },
      { alt: 'Billing \u2014 current balance in GEL, statements and payment history' },
      { alt: 'My Care Plans \u2014 Diabetes Control and Hypertension Management with progress tracking' },
      { alt: 'Care Plan detail \u2014 goals, targets, activities with status tracking' },
    ],
    imageSrcs: [
      'images/slide33-messages-chat-with-healthcare-providers-urgency-ba.png',
      'images/slide33-billing-current-balance-in-gel-statements-and-paym.png',
      'images/slide33-my-care-plans-diabetes-control-and-hypertension-ma.png',
      'images/slide33-care-plan-detail-goals-targets-activities-with-sta.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>',
        titleKey: 'slide33_highlight1_title',
        titleText: 'Integrated Messaging',
        titleHasHtml: false,
        descKey: 'slide33_highlight1_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide33_badge_urgency_levels', text: 'Urgency Levels' },
          { key: 'slide33_badge_document_sharing', text: 'Document Sharing' },
          { key: 'slide33_badge_secure_channel', text: 'Secure Channel' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
        titleKey: 'slide33_highlight2_title',
        titleText: 'In-Portal Billing',
        titleHasHtml: false,
        descKey: 'slide33_highlight2_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide33_badge_online_payment', text: 'Online Payment' },
          { key: 'slide33_badge_statements', text: 'Statements' },
          { key: 'slide33_badge_payment_history', text: 'Payment History' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"/><rect x="8" y="2" width="8" height="4" rx="1"/><path d="M9 14l2 2 4-4"/></svg>',
        titleKey: 'slide33_highlight3_title',
        titleText: 'Physician-Led Care Plans',
        titleHasHtml: false,
        descKey: 'slide33_highlight3_desc',
        descHasHtml: true,
        badges: [
          { key: 'slide33_badge_goals_targets', text: 'Goals &amp; Targets' },
          { key: 'slide33_badge_activity_tracking', text: 'Activity Tracking' },
          { key: 'slide33_badge_progress_monitor', text: 'Progress Monitor' },
        ],
      },
    ],
  },

  // ── Slide 36: Revenue Cycle & Claims Management ──────────────────────
  {
    slideNum: 36,
    badgeKey: 'slide36_badge_for_administrators',
    badgeText: 'For Hospital Administrators',
    titleKey: 'slide36_title',
    titleText: 'Revenue Cycle &amp; Claims Management',
    titleHasHtml: false,
    galleryId: 'revenue-cycle',
    images: [
      { alt: 'A/R Aging Dashboard' },
      { alt: 'Clean Claim Rate' },
      { alt: 'Denial Management' },
    ],
    imageSrcs: [
      'images/slide36-a-r-aging-dashboard.png',
      'images/slide36-clean-claim-rate.png',
      'images/slide36-denial-management.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M12 2v20M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>',
        titleKey: 'slide36_highlight1_title',
        titleText: 'A/R Aging Dashboard',
        titleHasHtml: false,
        descKey: 'slide36_highlight1_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide36_badge_realtime_tracking', text: 'Real-Time Tracking' },
          { key: 'slide36_badge_dso_monitoring', text: 'DSO Monitoring' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 12l2 2 4-4"/><circle cx="12" cy="12" r="10"/></svg>',
        titleKey: 'slide36_highlight2_title',
        titleText: 'Clean Claim Rate',
        titleHasHtml: false,
        descKey: 'slide36_highlight2_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide36_badge_95_target', text: '95% Target' },
          { key: 'slide36_badge_error_prevention', text: 'Error Prevention' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>',
        titleKey: 'slide36_highlight3_title',
        titleText: 'Denial Management',
        titleHasHtml: false,
        descKey: 'slide36_highlight3_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide36_badge_root_cause', text: 'Root Cause Analysis' },
          { key: 'slide36_badge_revenue_recovery', text: 'Revenue Recovery' },
        ],
      },
    ],
  },

  // ── Slide 37: Patient-Level Financial Intelligence ───────────────────
  {
    slideNum: 37,
    badgeKey: 'slide37_badge_for_administrators',
    badgeText: 'For Hospital Administrators',
    titleKey: 'slide37_title',
    titleText: 'Patient-Level Financial Intelligence',
    titleHasHtml: false,
    galleryId: 'patient-finance',
    images: [
      { alt: 'Patient Balances' },
      { alt: 'Payer Mix Analysis' },
      { alt: 'Pre-Authorization Tracking' },
    ],
    imageSrcs: [
      'images/slide37-patient-balances.png',
      'images/slide37-payer-mix-analysis.png',
      'images/slide37-pre-authorization-tracking.png',
    ],
    navStyle: 'fill',
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="8.5" cy="7" r="4"/><line x1="20" y1="8" x2="20" y2="14"/><line x1="23" y1="11" x2="17" y2="11"/></svg>',
        titleKey: 'slide37_highlight1_title',
        titleText: 'Individual Patient Costs',
        titleHasHtml: false,
        descKey: 'slide37_highlight1_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide37_badge_per_patient_pl', text: 'Per-Patient P&L' },
          { key: 'slide37_badge_margin_analysis', text: 'Margin Analysis' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M21.21 15.89A10 10 0 1 1 8 2.83"/><path d="M22 12A10 10 0 0 0 12 2v10z"/></svg>',
        titleKey: 'slide37_highlight2_title',
        titleText: 'Payer Mix Analysis',
        titleHasHtml: false,
        descKey: 'slide37_highlight2_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide37_badge_revenue_by_payer', text: 'Revenue by Payer' },
          { key: 'slide37_badge_contract_insights', text: 'Contract Insights' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="12" y1="18" x2="12" y2="12"/><line x1="9" y1="15" x2="15" y2="15"/></svg>',
        titleKey: 'slide37_highlight3_title',
        titleText: 'Pre-Authorization Tracking',
        titleHasHtml: false,
        descKey: 'slide37_highlight3_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide37_badge_100_visibility', text: '100% Visibility' },
          { key: 'slide37_badge_expiration_alerts', text: 'Expiration Alerts' },
        ],
      },
    ],
  },

  // ── Slide 38: Hospital Command Center ────────────────────────────────
  {
    slideNum: 38,
    badgeKey: 'slide38_badge_for_administrators',
    badgeText: 'FOR HOSPITAL ADMINISTRATORS',
    titleKey: 'slide38_title',
    titleText: 'Hospital Command Center',
    titleHasHtml: false,
    subtitleKey: 'slide38_subtitle',
    subtitleText: 'Real-Time Operational Intelligence',
    galleryId: 'command-center',
    images: [
      { alt: 'Hospital Census' },
      { alt: 'Capacity Heatmap' },
      { alt: 'Discharge Readiness' },
      { alt: 'Staffing Ratios' },
    ],
    imageSrcs: [
      'images/slide38-hospital-census.png',
      'images/slide38-capacity-heatmap.png',
      'images/slide38-discharge-readiness.png',
      'images/slide38-staffing-ratios.png',
    ],
    navStyle: 'stroke', // stroke-based arrow SVGs
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>',
        titleKey: 'slide38_highlight1_title',
        titleText: 'Hospital Census &amp; Bed Board',
        titleHasHtml: false,
        descKey: 'slide38_highlight1_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide38_badge_live_updates', text: 'Live Updates' },
          { key: 'slide38_badge_bed_tracking', text: 'Bed Tracking' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
        titleKey: 'slide38_highlight2_title',
        titleText: 'Capacity Heatmap',
        titleHasHtml: false,
        descKey: 'slide38_highlight2_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide38_badge_visual_planning', text: 'Visual Planning' },
          { key: 'slide38_badge_department_view', text: 'Department View' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
        titleKey: 'slide38_highlight3_title',
        titleText: 'Discharge Readiness',
        titleHasHtml: false,
        descKey: 'slide38_highlight3_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide38_badge_flow_optimization', text: 'Flow Optimization' },
          { key: 'slide38_badge_barrier_tracking', text: 'Barrier Tracking' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
        titleKey: 'slide38_highlight4_title',
        titleText: 'Staffing Ratios',
        titleHasHtml: false,
        descKey: 'slide38_highlight4_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide38_badge_safety_compliance', text: 'Safety Compliance' },
          { key: 'slide38_badge_cost_control', text: 'Cost Control' },
        ],
      },
    ],
  },

  // ── Slide 39: Performance Analytics & Insights ───────────────────────
  {
    slideNum: 39,
    badgeKey: 'slide39_badge',
    badgeText: 'FOR HOSPITAL ADMINISTRATORS',
    titleKey: 'slide39_title',
    titleText: 'Performance Analytics &amp; Insights',
    titleHasHtml: false,
    subtitleKey: 'slide39_subtitle',
    subtitleText: 'Data-Driven Decision Making in English &amp; Georgian',
    galleryId: 'analytics',
    images: [
      { alt: 'My Performance Trends' },
      { alt: 'Visit Duration Analytics' },
      { alt: 'Department Analytics Overview' },
      { alt: 'Department Analytics Detail' },
    ],
    imageSrcs: [
      'images/slide39-my-performance-trends.png',
      'images/slide39-visit-duration-analytics.png',
      'images/slide39-department-analytics-overview.png',
      'images/slide39-department-analytics-detail.png',
    ],
    navStyle: 'stroke',
    highlightStyle: 'flex-shrink: 0;', // applied to all highlight-items
    highlights: [
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><polyline points="23 6 13.5 15.5 8.5 10.5 1 18"/><polyline points="17 6 23 6 23 12"/></svg>',
        titleKey: 'slide39_h1_title',
        titleText: 'Doctor Performance Trends',
        titleHasHtml: false,
        descKey: 'slide39_h1_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide39_h1_badge1', text: 'Personal KPIs' },
          { key: 'slide39_h1_badge2', text: 'Achievements' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>',
        titleKey: 'slide39_h2_title',
        titleText: 'Visit Duration Analytics',
        titleHasHtml: false,
        descKey: 'slide39_h2_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide39_h2_badge1', text: 'Trend Analysis' },
          { key: 'slide39_h2_badge2', text: 'Efficiency' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="18" height="18" rx="2" ry="2"/><line x1="3" y1="9" x2="21" y2="9"/><line x1="9" y1="21" x2="9" y2="9"/></svg>',
        titleKey: 'slide39_h3_title',
        titleText: 'Department-Wide Metrics',
        titleHasHtml: false,
        descKey: 'slide39_h3_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide39_h3_badge1', text: 'Hospital Overview' },
          { key: 'slide39_h3_badge2', text: 'Multi-Language' },
        ],
      },
      {
        iconSvg: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor"><rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="14" y="14" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/></svg>',
        titleKey: 'slide39_h4_title',
        titleText: 'Per-Department Breakdown',
        titleHasHtml: false,
        descKey: 'slide39_h4_desc',
        descHasHtml: false,
        badges: [
          { key: 'slide39_h4_badge1', text: 'Department Comparison' },
          { key: 'slide39_h4_badge2', text: 'Benchmarking' },
        ],
      },
    ],
  },
];


// ---------------------------------------------------------------------------
// Shared boilerplate fragments (identical on every feature-hero slide)
// ---------------------------------------------------------------------------

const LOGO_HTML = `
      <div class="logo">
        <div class="logo-icon">
          <svg viewBox="0 0 24 24" fill="none">
            <rect x="3" y="3" width="18" height="18" rx="4" stroke="rgba(255,255,255,0.5)" stroke-width="1.5"/>
            <path d="M12 7v10M7 12h10" stroke="white" stroke-width="2.2" stroke-linecap="round"/>
          </svg>
        </div>
        <div class="logo-text">
          <span class="logo-title">Medi<span class="logo-highlight">Mind</span></span>
          <span class="logo-subtitle">EMR System</span>
        </div>
      </div>`;

const WEBSITE_URL_HTML = `
      <div class="website-url">
        <svg class="url-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><line x1="2" y1="12" x2="22" y2="12"/><path d="M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"/></svg>
        <span class="url-text">www.medimind<span class="url-tld">.md</span></span>
      </div>`;

// Two styles of gallery navigation arrows used in the presentation
const NAV_ARROWS = {
  fill: {
    prev: '<svg viewBox="0 0 24 24"><path d="M15.41 7.41L14 6l-6 6 6 6 1.41-1.41L10.83 12z"/></svg>',
    next: '<svg viewBox="0 0 24 24"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>',
  },
  stroke: {
    prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 18l-6-6 6-6"/></svg>',
    next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18l6-6-6-6"/></svg>',
  },
};


// ---------------------------------------------------------------------------
// Template rendering function
// ---------------------------------------------------------------------------

/**
 * Render a feature-hero slide from its configuration object.
 *
 * @param {object} config          - One entry from the featureHeroSlides array
 * @param {object} [translations]  - Optional object mapping i18n keys to translated text.
 *                                   When provided, the function uses translated values as
 *                                   the visible text content (while still setting the
 *                                   data-i18n attributes for the runtime translator).
 *                                   When omitted, the default English text from config is used.
 * @returns {string}               - Complete <section> HTML string
 *
 * NOTE: Gallery images are rendered with empty src="" because the actual
 * image sources (base64 or file paths) live outside this config.
 * The caller should populate image sources after inserting the HTML,
 * or pass an `imageSrcs` array on the config object.
 */
function renderFeatureHeroSlide(config, translations) {
  const t = (key, fallback) => (translations && translations[key]) || fallback || '';

  // -- Title with optional data-i18n-html ---
  const titleAttrs = config.titleHasHtml ? ' data-i18n-html="true"' : '';
  const titleContent = t(config.titleKey, config.titleText);

  // -- Optional subtitle ---
  let subtitleHtml = '';
  if (config.subtitleKey) {
    const subAttrs = ' style="font-size: 1.3rem; color: rgba(255,255,255,0.8); margin-top: 0.5rem;"';
    subtitleHtml = `
        <p class="slide-subtitle"${subAttrs} data-i18n="${config.subtitleKey}">${t(config.subtitleKey, config.subtitleText)}</p>`;
  }

  // -- Gallery images ---
  const imageElements = config.images.map((img, i) => {
    const src = (config.imageSrcs && config.imageSrcs[i]) || '';
    return `              <img class="feature-gallery-image" src="${src}" alt="${img.alt}">`;
  }).join('\n');

  // -- Gallery navigation (hidden for single image) ---
  let galleryNavHtml = '';
  if (config.navStyle !== 'none' && config.images.length > 1) {
    const arrows = NAV_ARROWS[config.navStyle] || NAV_ARROWS.fill;
    galleryNavHtml = `
          <button class="feature-gallery-nav prev" onclick="galleryPrev(this)">${arrows.prev}</button>
          <button class="feature-gallery-nav next" onclick="galleryNext(this)">${arrows.next}</button>
          <div class="feature-gallery-dots"></div>
          <div class="feature-gallery-counter">1 / ${config.images.length}</div>`;
  }

  // -- Highlight items ---
  const highlightItemStyle = config.highlightStyle ? ` style="${config.highlightStyle}"` : '';

  const highlightsHtml = config.highlights.map(hl => {
    const hlTitleAttrs = hl.titleHasHtml ? ' data-i18n-html="true"' : '';
    const hlDescAttrs = hl.descHasHtml ? ' data-i18n-html="true"' : '';

    const badgesHtml = hl.badges.map(b =>
      `              <span class="highlight-badge" data-i18n="${b.key}">${t(b.key, b.text)}</span>`
    ).join('\n');

    return `
          <div class="highlight-item"${highlightItemStyle}>
            <div class="highlight-header">
              <div class="highlight-icon">
                ${hl.iconSvg}
              </div>
              <h4 class="highlight-title" data-i18n="${hl.titleKey}"${hlTitleAttrs}>${t(hl.titleKey, hl.titleText)}</h4>
            </div>
            <p class="highlight-description" data-i18n="${hl.descKey}"${hlDescAttrs}>${t(hl.descKey, '')}</p>
            <div class="highlight-badges">
${badgesHtml}
            </div>
          </div>`;
  }).join('\n');

  // -- Assemble full slide ---
  const galleryAttr = config.galleryId ? ` data-gallery="${config.galleryId}"` : '';

  return `    <section class="slide slide-feature-hero" data-slide="${config.slideNum}">
      <!-- Logo -->${LOGO_HTML}
${WEBSITE_URL_HTML}

      <div class="solutions-header">
        <div class="audience-badge"><span data-i18n="${config.badgeKey}">${t(config.badgeKey, config.badgeText)}</span></div>
        <h1 class="slide-title" data-i18n="${config.titleKey}"${titleAttrs}>${titleContent}</h1>${subtitleHtml}
      </div>

      <div class="feature-hero-content">
        <!-- Gallery Panel -->
        <div class="feature-gallery-container"${galleryAttr}>
          <div class="feature-gallery-viewport">
            <div class="feature-gallery-track">
${imageElements}
            </div>
          </div>${galleryNavHtml}
        </div>

        <!-- Highlights Panel -->
        <div class="feature-highlights">${highlightsHtml}
        </div>
      </div>
    </section>`;
}


// ---------------------------------------------------------------------------
// Exports (works in both browser globals and module systems)
// ---------------------------------------------------------------------------
if (typeof module !== 'undefined' && module.exports) {
  module.exports = { featureHeroSlides, renderFeatureHeroSlide, LOGO_HTML, WEBSITE_URL_HTML, NAV_ARROWS };
}
