// Approved legal content, transferred verbatim from the live InnooRyze pages:
//   https://innooryze.com/privacy-policy/  and  https://innooryze.com/terms-and-conditions/
//
// The legal wording is the source of truth and is reproduced exactly. Only the document STRUCTURE was
// changed, because the live pages are built on a theme that marks section headings up as <h5> under an
// <h1>, which is not a usable heading hierarchy. Section headings here become <h2> and the "2.1"-style
// sub-headings become <h3>. Bulleted runs that the theme emitted as loose <li> elements are grouped into
// real lists. Nothing was reworded, summarised, added or dropped.
//
// If a clause needs to change, change it on the approved source first and re-transfer it here.
//
// Privacy Policy revision, 26 September 2026 (audit item A-2): the website enquiry stack (Google Sheets and
// Apps Script, Cloudflare Turnstile, Microsoft 365 / Graph), referrer and UTM attribution, browser storage
// and a purpose-based enquiry retention rule replace wording that no longer matched the live website.
// Sections 2, 5, 6, 8 and 11 changed; the Terms & Conditions are unchanged.
//
// Shape: {key, title, description, documentTitle, effective, effectiveIso, updated, approvedOn, sections[]}
// Section blocks: ['p', text] | ['h3', text] | ['ul', [items]] | ['lines', [lines]]

export const policies = [
 {
  "key": "privacy",
  "title": "Privacy Policy",
  "description": "How InnooRyze collects, uses, stores and safeguards personal data across our website, enquiry forms and the IMMA assessment.",
  "documentTitle": "INNOORYZE PRIVACY POLICY",
  "effective": "28 April 2025",
  "updated": "26 September 2026",
  "effectiveIso": "2025-04-28",
  "approvedOn": "2026-09-26",
  "sections": [
   {
    "heading": "1. INTRODUCTION",
    "blocks": [
     [
      "p",
      "InnooRyze (“Company”, “we”, “us”, “our”) is a marketing technology, customer experience, and data consulting firm currently registered in India and serving clients globally."
     ],
     [
      "p",
      "We are committed to protecting personal data and maintaining transparency in how information is collected, used, stored, and safeguarded."
     ],
     [
      "p",
      "This Privacy Policy applies to individuals who:"
     ],
     [
      "ul",
      [
       "Visit our website",
       "Submit forms or enquiries",
       "Complete the InnooRyze Marketing Maturity Assessment (IMMA)",
       "Engage with our services",
       "Interact with our advertisements"
      ]
     ],
     [
      "p",
      "By accessing or using our website, you acknowledge that you have read and understood this Privacy Policy."
     ]
    ]
   },
   {
    "heading": "2. INFORMATION WE COLLECT",
    "blocks": [
     [
      "p",
      "We may collect the following categories of personal data:"
     ],
     [
      "h3",
      "2.1 Information You Provide"
     ],
     [
      "ul",
      [
       "Full name",
       "Business email address",
       "Phone number",
       "Company name",
       "Job title or designation",
       "Information provided through enquiry forms",
       "Responses submitted through the IMMA assessment",
       "Any additional information voluntarily provided"
      ]
     ],
     [
      "h3",
      "2.2 Automatically Collected Information"
     ],
     [
      "p",
      "When you visit our website, we may automatically collect:"
     ],
     [
      "ul",
      [
       "IP address",
       "Browser type and version",
       "Device type",
       "Operating system",
       "Pages visited",
       "Time spent on pages",
       "Referral source",
       "Interaction behavior"
      ]
     ],
     [
      "p",
      "This data may be collected through cookies, analytics tools, and tracking technologies. Security services that protect our website forms may also process technical information, as described in Section 6."
     ],
     [
      "h3",
      "2.3 Website Contact Form"
     ],
     [
      "p",
      "When you submit the contact form on our website, we may collect:"
     ],
     [
      "ul",
      [
       "First name",
       "Last name",
       "Work email address",
       "Company name",
       "Role, where provided",
       "Country or region",
       "The enquiry area you select",
       "Your message",
       "The date and time of your submission",
       "The referring website (referrer), where available",
       "Campaign attribution such as UTM parameters (utm_source, utm_medium, utm_campaign, utm_content, utm_term), where available"
      ]
     ],
     [
      "p",
      "The referrer and campaign attribution describe how you arrived at our website. They are stored with your enquiry so we can understand how visitors reach our enquiry page."
     ]
    ]
   },
   {
    "heading": "3. IMMA ASSESSMENT & AUTOMATED ANALYSIS",
    "blocks": [
     [
      "p",
      "When you complete the InnooRyze Marketing Maturity Assessment (IMMA):"
     ],
     [
      "ul",
      [
       "Your responses are stored against your submitted email address.",
       "Automated scoring mechanisms may generate a maturity score and strategic recommendations.",
       "AI-driven or rule-based analytical processes may be used to produce advisory outputs."
      ]
     ],
     [
      "p",
      "Important:"
     ],
     [
      "ul",
      [
       "These results are informational and advisory in nature.",
       "No solely automated decision-making with legal or similarly significant effects occurs.",
       "Users remain responsible for business decisions based on such outputs.",
       "We recommend human validation before implementing strategic recommendations."
      ]
     ],
     [
      "h3",
      "3.1 Information Collected by IMMA"
     ],
     [
      "p",
      "To run the assessment and prepare your results, IMMA collects:"
     ],
     [
      "ul",
      [
       "Your first name, email address and business name",
       "Your industry, company size and, where you provide it, your country",
       "Your business type and the assessment categories you select",
       "Your answers and scores, including any challenges you select, optional notes and optional free-text answers",
       "The results generated from your answers, including your overall score, maturity level, category-wise results, recommendations and roadmap"
      ]
     ],
     [
      "h3",
      "3.2 Email Verification"
     ],
     [
      "p",
      "Before the assessment begins, we verify your email address by sending a one-time verification code to it. Verification emails and other transactional emails related to your assessment are sent through Microsoft 365 (Microsoft Graph)."
     ],
     [
      "h3",
      "3.3 Where IMMA Records Are Kept"
     ],
     [
      "p",
      "IMMA assessment records are processed and stored on infrastructure controlled by InnooRyze."
     ],
     [
      "h3",
      "3.4 Your Browser During the Assessment"
     ],
     [
      "p",
      "While you complete the assessment, your browser’s session storage keeps your progress so that it is not lost if the page reloads. This can include the details you entered, the categories you selected, your answers, your results and where you are in the assessment. Session storage is cleared when you close the browser tab or start a new assessment. IMMA also uses local storage to remember your light or dark display preference."
     ],
     [
      "h3",
      "3.5 Booking a Consultation"
     ],
     [
      "p",
      "After you receive your results, you can choose to book a consultation with us. This opens our Zoho Bookings page, where you enter your booking details directly. IMMA does not automatically send your assessment answers or results to Zoho Bookings."
     ]
    ]
   },
   {
    "heading": "4. LEGAL BASIS FOR PROCESSING (WHERE APPLICABLE)",
    "blocks": [
     [
      "p",
      "For individuals located in jurisdictions such as the European Union or United Kingdom, we process personal data under one or more of the following legal bases:"
     ],
     [
      "ul",
      [
       "Consent",
       "Contractual necessity",
       "Legitimate interests",
       "Legal obligations"
      ]
     ],
     [
      "p",
      "For individuals located in India, processing is conducted in accordance with applicable Indian data protection laws."
     ]
    ]
   },
   {
    "heading": "5. HOW WE USE YOUR INFORMATION",
    "blocks": [
     [
      "p",
      "We may use collected information to:"
     ],
     [
      "ul",
      [
       "Deliver IMMA assessment results",
       "Verify the email address used for an IMMA assessment",
       "Respond to enquiries",
       "Manage business communications and route enquiries internally",
       "Protect our website forms from spam and automated abuse",
       "Understand how visitors reached our enquiry page, using referrer and campaign attribution where available",
       "Provide consulting services",
       "Improve website functionality and performance",
       "Analyze marketing and advertising effectiveness",
       "Measure campaign performance",
       "Maintain internal records",
       "Send marketing communications (where consent has been provided)"
      ]
     ],
     [
      "p",
      "We do not sell personal data."
     ]
    ]
   },
   {
    "heading": "6. THIRD-PARTY SERVICE PROVIDERS",
    "blocks": [
     [
      "p",
      "We may use trusted third-party service providers to operate our business, including:"
     ],
     [
      "ul",
      [
       "Google Analytics (consent-based website measurement, loaded only after you accept analytics cookies)",
       "Google Workspace, including Google Sheets (storage of website enquiry records)",
       "Google Apps Script (processing of website enquiry submissions)",
       "Cloudflare Turnstile (protection of our website forms against spam and automated abuse)",
       "Microsoft 365, including Microsoft Graph (transactional emails: an internal notification of each website enquiry and an acknowledgement to the person who submitted the form, and IMMA email verification codes and assessment-related emails)",
       "Zoho CRM (customer relationship management)",
       "Zoho Bookings (scheduling consultations that you choose to book with us)",
       "Website hosting providers (global infrastructure)",
       "Advertising platforms and tracking technologies (if enabled)"
      ]
     ],
     [
      "p",
      "Enquiries submitted through our website contact form are currently recorded in Google Sheets through Google Apps Script, and the related emails are sent through Microsoft 365. Website contact form enquiries are not currently sent to Supabase, Zoho CRM or LeadRyze CRM."
     ],
     [
      "p",
      "IMMA assessment records are processed and stored on infrastructure controlled by InnooRyze. IMMA assessment answers and results are not automatically sent to Zoho CRM or Zoho Bookings."
     ],
     [
      "p",
      "Cloudflare Turnstile may process technical and browser information, such as IP address, browser and device characteristics and interaction signals, as required to distinguish genuine visitors from automated traffic."
     ],
     [
      "p",
      "These providers may process data on our behalf and may operate in jurisdictions outside your country of residence."
     ],
     [
      "p",
      "We require such providers to implement reasonable security measures."
     ]
    ]
   },
   {
    "heading": "7. INTERNATIONAL DATA TRANSFERS",
    "blocks": [
     [
      "p",
      "Given our global operations and use of international service providers, personal data may be transferred to and processed in countries outside your country of residence."
     ],
     [
      "p",
      "Where required, we implement appropriate safeguards to protect such transfers in accordance with applicable laws."
     ]
    ]
   },
   {
    "heading": "8. DATA RETENTION",
    "blocks": [
     [
      "p",
      "We retain personal data only for as long as necessary to fulfill legitimate business purposes, including:"
     ],
     [
      "ul",
      [
       "Enquiry and business communication data, including website contact form submissions and related emails: retained only for as long as reasonably necessary to respond to the enquiry, manage any resulting business relationship, maintain appropriate business records, and meet applicable legal, security or compliance requirements. It may be deleted or anonymised when it is no longer reasonably required for those purposes.",
       "IMMA assessment data: retained until business purpose concludes or deletion is requested",
       "Marketing data: retained until consent is withdrawn"
      ]
     ],
     [
      "p",
      "Retention periods may be extended where required by law or legitimate business needs."
     ]
    ]
   },
   {
    "heading": "9. YOUR RIGHTS",
    "blocks": [
     [
      "p",
      "Depending on your jurisdiction, you may have the right to:"
     ],
     [
      "ul",
      [
       "Request access to your personal data",
       "Request correction of inaccurate data",
       "Request deletion of personal data",
       "Withdraw previously given consent",
       "Object to processing",
       "Request restriction of processing"
      ]
     ],
     [
      "p",
      "Requests may be submitted to:"
     ],
     [
      "p",
      "📧 enquiry@innooryze.com"
     ],
     [
      "p",
      "We will respond within a reasonable timeframe consistent with applicable law."
     ]
    ]
   },
   {
    "heading": "10. MARKETING COMMUNICATIONS",
    "blocks": [
     [
      "p",
      "If you opt in to receive marketing communications, we may send:"
     ],
     [
      "ul",
      [
       "Industry insights",
       "Service updates",
       "Strategic content",
       "Event or webinar invitations"
      ]
     ],
     [
      "p",
      "You may unsubscribe at any time by:"
     ],
     [
      "ul",
      [
       "Clicking the unsubscribe link in communications",
       "Contacting us directly"
      ]
     ],
     [
      "p",
      "We do not send unsolicited marketing communications."
     ]
    ]
   },
   {
    "heading": "11. COOKIES & TRACKING TECHNOLOGIES",
    "blocks": [
     [
      "p",
      "We use cookies and similar technologies to:"
     ],
     [
      "ul",
      [
       "Enable essential website functionality",
       "Analyze website traffic",
       "Measure marketing performance",
       "Improve user experience"
      ]
     ],
     [
      "p",
      "Non-essential cookies (including analytics and marketing cookies) are activated only after user consent where required by law."
     ],
     [
      "p",
      "Google Analytics is loaded, and its cookies are set, only after you consent to analytics. Until then, analytics and advertising storage are set to denied by default."
     ],
     [
      "p",
      "Our website also uses your browser’s storage:"
     ],
     [
      "ul",
      [
       "Local storage: records your cookie consent preference so that we can respect it on later visits.",
       "Session storage: may temporarily hold first-party attribution information, such as the referring website and UTM campaign values of the page you arrived on, so that it can be included with an enquiry you submit during the same browsing session. Session storage is cleared when you close the browser tab.",
       "The IMMA assessment also uses session storage and local storage, as described in Section 3."
      ]
     ],
     [
      "p",
      "Users may manage cookie preferences via the cookie consent tool available on our website."
     ]
    ]
   },
   {
    "heading": "12. SECURITY MEASURES",
    "blocks": [
     [
      "p",
      "We implement reasonable administrative, technical, and organizational safeguards designed to protect personal data from unauthorized access, disclosure, alteration, or destruction."
     ],
     [
      "p",
      "However, no internet-based system is completely secure, and we cannot guarantee absolute security."
     ]
    ]
   },
   {
    "heading": "13. LIMITATION OF SCOPE",
    "blocks": [
     [
      "p",
      "This Privacy Policy applies solely to information collected via our website and digital properties."
     ],
     [
      "p",
      "We are not responsible for the privacy practices of third-party websites linked from our platform."
     ]
    ]
   },
   {
    "heading": "14. CHANGES TO THIS POLICY",
    "blocks": [
     [
      "p",
      "We may update this Privacy Policy periodically."
     ],
     [
      "p",
      "Any changes will be reflected by updating the “Last Updated” date at the top of this page."
     ],
     [
      "p",
      "Continued use of our website after changes constitutes acceptance of the updated Policy."
     ]
    ]
   },
   {
    "heading": "15. CONTACT INFORMATION",
    "blocks": [
     [
      "lines",
      [
       "InnooRyze (INNOVATION MULTIVERSE TECHNOLOGY PRIVATE LIMITED)",
       "11/1, 1st Floor Krishnarayapuram Thoatta Saalaigal,",
       "Chettipalayam,",
       "Coimbatore South,",
       "Coimbatore-641201,",
       "Tamil Nadu,",
       "India"
      ]
     ],
     [
      "p",
      "Email: enquiry@innooryze.com"
     ]
    ]
   }
  ]
 },
 {
  "key": "terms",
  "title": "Terms & Conditions",
  "description": "The terms governing use of the InnooRyze website, advisory content and the InnooRyze Marketing Maturity Assessment.",
  "documentTitle": "INNOORYZE TERMS & CONDITIONS",
  "effective": "28 April 2025",
  "updated": "20 March 2026",
  "effectiveIso": "2025-04-28",
  "approvedOn": "2026-03-20",
  "sections": [
   {
    "heading": "1. ACCEPTANCE OF TERMS",
    "blocks": [
     [
      "p",
      "By accessing or using the InnooRyze website, services, or digital tools, including the InnooRyze Marketing Maturity Assessment (IMMA), you agree to be bound by these Terms & Conditions."
     ],
     [
      "p",
      "If you do not agree with these Terms, you must not use our website or services."
     ]
    ]
   },
   {
    "heading": "2. ABOUT INNOORYZE",
    "blocks": [
     [
      "p",
      "InnooRyze is a marketing technology, customer experience, and data consulting firm currently registered in India and serving clients globally."
     ],
     [
      "p",
      "All services, tools, and content provided through this website are intended for business and professional use only."
     ]
    ]
   },
   {
    "heading": "3. CONSULTING & ADVISORY NATURE OF SERVICES",
    "blocks": [
     [
      "p",
      "All materials, insights, frameworks, reports, and recommendations provided by InnooRyze are advisory in nature."
     ],
     [
      "p",
      "We do not guarantee:"
     ],
     [
      "ul",
      [
       "Revenue growth",
       "Marketing performance improvements",
       "ROI outcomes",
       "Specific operational results"
      ]
     ],
     [
      "p",
      "Business outcomes depend on multiple external factors beyond our control, including execution, market conditions, and client implementation."
     ]
    ]
   },
   {
    "heading": "4. IMMA (INNOORYZE MARKETING MATURITY ASSESSMENT)",
    "blocks": [
     [
      "p",
      "The IMMA tool provides structured analysis based on user-provided inputs."
     ],
     [
      "p",
      "By using IMMA, you acknowledge that:"
     ],
     [
      "ul",
      [
       "Assessment results are generated through automated logic and analytical models.",
       "Outputs are informational and advisory.",
       "Results should not be treated as definitive business directives.",
       "Implementation decisions remain solely the responsibility of the user."
      ]
     ],
     [
      "p",
      "InnooRyze shall not be liable for decisions made solely based on IMMA outputs."
     ]
    ]
   },
   {
    "heading": "5. AI-DRIVEN ANALYSIS DISCLAIMER",
    "blocks": [
     [
      "p",
      "Certain insights, scoring, or recommendations may be generated using AI-based or rule-based analytical systems."
     ],
     [
      "p",
      "You acknowledge that:"
     ],
     [
      "ul",
      [
       "AI outputs may contain limitations.",
       "AI analysis is not a substitute for professional judgment.",
       "Users should independently validate strategic decisions before implementation."
      ]
     ],
     [
      "p",
      "We disclaim liability for business losses arising from sole reliance on automated outputs."
     ]
    ]
   },
   {
    "heading": "6. INTELLECTUAL PROPERTY",
    "blocks": [
     [
      "p",
      "All website content, including but not limited to:"
     ],
     [
      "ul",
      [
       "Text",
       "Frameworks",
       "Visual designs",
       "Brand elements",
       "Logos",
       "Assessment methodologies",
       "Digital assets"
      ]
     ],
     [
      "p",
      "are the intellectual property of InnooRyze unless otherwise stated."
     ],
     [
      "p",
      "You may not:"
     ],
     [
      "ul",
      [
       "Copy",
       "Reproduce",
       "Modify",
       "Distribute",
       "Reverse engineer"
      ]
     ],
     [
      "p",
      "any materials without prior written consent."
     ]
    ]
   },
   {
    "heading": "7. PERMITTED USE",
    "blocks": [
     [
      "p",
      "You agree to use this website and its tools solely for lawful business purposes."
     ],
     [
      "p",
      "You may not:"
     ],
     [
      "ul",
      [
       "Use the site for fraudulent activity",
       "Attempt unauthorized access",
       "Disrupt site functionality",
       "Submit false information"
      ]
     ]
    ]
   },
   {
    "heading": "8. LIMITATION OF LIABILITY",
    "blocks": [
     [
      "p",
      "To the fullest extent permitted by applicable law:"
     ],
     [
      "p",
      "InnooRyze shall not be liable for any:"
     ],
     [
      "ul",
      [
       "Indirect damages",
       "Incidental damages",
       "Consequential damages",
       "Business losses",
       "Revenue losses",
       "Loss of opportunity",
       "Loss of data"
      ]
     ],
     [
      "p",
      "arising from use of the website, IMMA tool, or advisory content."
     ],
     [
      "p",
      "Total liability, where applicable, shall not exceed the amount paid (if any) for services directly related to the claim."
     ]
    ]
   },
   {
    "heading": "9. THIRD-PARTY SERVICES",
    "blocks": [
     [
      "p",
      "Our website may integrate with or reference third-party services, including:"
     ],
     [
      "ul",
      [
       "Analytics platforms",
       "CRM systems",
       "Hosting providers",
       "Advertising platforms"
      ]
     ],
     [
      "p",
      "We are not responsible for third-party service availability, functionality, or data practices."
     ]
    ]
   },
   {
    "heading": "10. NO CLIENT RELATIONSHIP CREATED",
    "blocks": [
     [
      "p",
      "Use of this website or completion of the IMMA assessment does not create a formal consulting, partnership, or agency relationship unless governed by a separate written agreement."
     ]
    ]
   },
   {
    "heading": "11. CONFIDENTIALITY",
    "blocks": [
     [
      "p",
      "Information submitted through forms or assessments will be handled in accordance with our Privacy Policy."
     ],
     [
      "p",
      "However, website submissions alone do not establish privileged or confidential consulting relationships unless explicitly agreed."
     ]
    ]
   },
   {
    "heading": "12. INDEMNIFICATION",
    "blocks": [
     [
      "p",
      "You agree to indemnify and hold harmless InnooRyze from claims arising from:"
     ],
     [
      "ul",
      [
       "Misuse of website content",
       "Misrepresentation of information",
       "Business decisions based solely on advisory outputs"
      ]
     ]
    ]
   },
   {
    "heading": "13. GOVERNING LAW",
    "blocks": [
     [
      "p",
      "These Terms & Conditions shall be governed by and construed in accordance with the laws of India."
     ],
     [
      "p",
      "Any disputes shall be subject to the jurisdiction of the courts in India."
     ]
    ]
   },
   {
    "heading": "14. MODIFICATIONS",
    "blocks": [
     [
      "p",
      "We reserve the right to modify these Terms at any time."
     ],
     [
      "p",
      "Changes will be reflected by updating the “Last Updated” date."
     ],
     [
      "p",
      "Continued use of the website constitutes acceptance of updated Terms."
     ]
    ]
   },
   {
    "heading": "15. CONTACT INFORMATION",
    "blocks": [
     [
      "lines",
      [
       "InnooRyze (INNOVATION MULTIVERSE TECHNOLOGY PRIVATE LIMITED)",
       "11/1, 1st Floor Krishnarayapuram Thoatta Saalaigal,",
       "Chettipalayam,",
       "Coimbatore South,",
       "Coimbatore-641201,",
       "Tamil Nadu,",
       "India"
      ]
     ],
     [
      "p",
      "Email: enquiry@innooryze.com"
     ]
    ]
   }
  ]
 }
];

export const policyPaths = {privacy:'/privacy-policy',cookies:'/cookie-policy',terms:'/terms-and-conditions'};
