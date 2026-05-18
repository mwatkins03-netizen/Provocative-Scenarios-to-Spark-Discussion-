const scenarios = [
  {
    id: "academic-freedom",
    title: "The Safe AI Unit That Is Not Actually Safe",
    articleTopic: "AI as a divisive concept, academic freedom, and civic inquiry",
    audience: ["K-12", "Higher Ed"],
    domain: "Civic life",
    move: "Structured disagreement",
    summary: "Faculty are told to avoid divisive topics, then discover that AI opens the same democratic questions through a different door.",
    provocation: "A school, college, or department approves an AI literacy unit because it seems politically neutral. Within a week, students connect AI bias, surveillance, labor displacement, language, race, disability, and military uses. A parent, trustee, or administrator says the unit is a back door to banned topics. Faculty must decide whether AI can be taught as a civic issue without retreating into tool tutorials only.",
    stakeholders: ["Students who want relevant debate", "Faculty concerned about academic freedom", "Administrators managing risk", "Families and community members with competing expectations"],
    deepDive: "Map which AI questions are technical, which are ethical, and which are political. Then ask which ones disappear if faculty teach only prompt engineering.",
    reflect: "What AI-related question would you hesitate to let students debate in your local context? What would make that hesitation pedagogically responsible, and what would make it self-censorship?",
    discussion: [
      "Where is the line between teaching students to deliberate and teaching them what to think?",
      "Which classroom norms protect both intellectual friction and student belonging?",
      "How can faculty document that an AI lesson is inquiry-driven rather than advocacy-driven?"
    ],
    assignment: {
      title: "AI as a public issue, not just a classroom tool",
      studentTask: "Students identify one AI controversy, construct a two-sided evidence brief, and facilitate a short deliberation in which classmates must argue a position they do not initially hold.",
      aiUse: "AI may be used to generate possible stakeholder positions, but students must verify all claims and disclose the prompt history.",
      assessment: "Grade the quality of evidence, fairness to counterarguments, facilitation moves, and reflective self-correction rather than the position students defend."
    },
    k12: "Use local, concrete cases such as school AI policy, homework tools, phone bans, or image generators. Provide a short curated source set.",
    higherEd: "Ask students to connect AI to disciplinary questions: professional ethics, labor, privacy, research, law, rhetoric, health, or public policy.",
    resources: [
      { title: "PEN America - Index of Educational Gag Orders", url: "https://pen.org/educational-censorship/index-of-educational-gag-orders/" },
      { title: "AAUP - Academic Freedom in the Classroom", url: "https://www.aaup.org/sites/default/files/2025-09/Academic%20Freedom%20in%20the%20Classroom.pdf" },
      { title: "First Amendment Encyclopedia - Divisive Concepts", url: "https://firstamendment.mtsu.edu/article/divisive-concepts/" },
      { title: "UNESCO - Guidance for Generative AI in Education and Research", url: "https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research" }
    ]
  },
  {
    id: "regulation",
    title: "The State AI Rulebook Arrives After the Tools",
    articleTopic: "Should governments regulate AI? If so, how?",
    audience: ["K-12", "Higher Ed"],
    domain: "Governance",
    move: "Policy memo",
    summary: "A campus or district must decide whether to regulate AI use before legislators, vendors, and courts settle the rules.",
    provocation: "Your institution receives an offer for a free AI tutoring, grading, and advising platform. A state legislator proposes strict AI controls, a vendor promises innovation, and faculty want academic autonomy. The institution has 30 days to draft a policy that protects students without freezing experimentation.",
    stakeholders: ["Students", "Teachers and faculty", "Parents and guardians", "IT and legal teams", "Vendors", "State policymakers"],
    deepDive: "Compare risk-based regulation, rights-based regulation, and innovation-first regulation. Ask which risks belong at the classroom, institution, state, national, or international level.",
    reflect: "Which AI decision should never be delegated to an individual teacher alone? Which should never be centralized by administrators alone?",
    discussion: [
      "Should education policy regulate tools, uses, outcomes, or vendors?",
      "What risks require prohibition rather than disclosure?",
      "How should a policy remain flexible when models change every semester?"
    ],
    assignment: {
      title: "Draft a classroom-to-community AI policy memo",
      studentTask: "Students write a short policy memo for a real audience that identifies one AI use, ranks risks, proposes guardrails, and explains tradeoffs.",
      aiUse: "Students may ask AI to critique their policy for missing stakeholders, then must include a human-written response to that critique.",
      assessment: "Assess stakeholder analysis, feasibility, evidence, tradeoff reasoning, and clarity for the intended audience."
    },
    k12: "Frame the policy around homework help, tutoring, image generation, or school surveillance. Include families as stakeholders.",
    higherEd: "Frame the policy around assessment, research data, advising, professional programs, or campus procurement.",
    resources: [
      { title: "NIST - AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { title: "EU Artificial Intelligence Act - Official Journal", url: "https://eur-lex.europa.eu/eli/reg/2024/1689/oj/eng" },
      { title: "OECD - AI Principles", url: "https://www.oecd.org/en/topics/ai-principles.html" },
      { title: "UNESCO - Generative AI in Education and Research", url: "https://unesco.org.uk/site/assets/files/10375/guidance_for_generative_ai_in_education_and_research.pdf" }
    ]
  },
  {
    id: "existential-risk",
    title: "The Pause Button Debate",
    articleTopic: "Does AI pose an existential threat to humanity?",
    audience: ["K-12", "Higher Ed"],
    domain: "Risk and futures",
    move: "Continuum debate",
    summary: "Students must sort real AI risks from speculative ones without dismissing either as hype or panic.",
    provocation: "A student club invites speakers for an AI forum. One argues that advanced AI could threaten humanity and development should pause. Another argues that focusing on distant catastrophe distracts from harms already affecting workers, schools, elections, and the climate. Faculty must design a discussion that treats uncertainty seriously without rewarding sensationalism.",
    stakeholders: ["Students", "AI researchers", "Civil society groups", "Communities facing current harms", "Future generations"],
    deepDive: "Create a risk matrix with two axes: likelihood and severity. Place existential risk, bias, privacy loss, job displacement, misinformation, environmental cost, and overreliance on the matrix. Revisit placements after reading evidence.",
    reflect: "When a risk is uncertain but severe, what standard of evidence should trigger action? Does your answer change when the risk is near-term rather than long-term?",
    discussion: [
      "What makes a future risk worthy of classroom attention?",
      "Who benefits when AI debate centers on extreme futures? Who benefits when it centers on present harms?",
      "What would responsible uncertainty sound like in student writing?"
    ],
    assignment: {
      title: "AI risk hearing: present harms and future threats",
      studentTask: "Students prepare testimony for a mock public hearing. Each team must defend one risk priority and fairly summarize one competing priority.",
      aiUse: "AI may generate a preliminary risk list, but students must replace weak claims with documented evidence.",
      assessment: "Assess risk framing, evidence quality, uncertainty language, and respectful engagement with competing risks."
    },
    k12: "Use a small set of risks and concrete examples. Emphasize claim-evidence-reasoning and uncertainty words such as possible, likely, and known.",
    higherEd: "Add readings on AI governance, model evaluation, and institutional incentives. Require students to distinguish empirical evidence, expert judgment, and speculation.",
    resources: [
      { title: "NIST - Generative AI Profile", url: "https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.600-1.pdf" },
      { title: "Stanford HAI - 2026 AI Index Report", url: "https://hai.stanford.edu/ai-index/2026-ai-index-report" },
      { title: "Stanford HAI - Responsible AI chapter", url: "https://hai.stanford.edu/ai-index/2026-ai-index-report/responsible-ai" },
      { title: "AI Now Institute - 2025 Landscape Report", url: "https://ainowinstitute.org/publications/research/ai-now-2025-landscape-report" }
    ]
  },
  {
    id: "equity-gap",
    title: "The Premium Tutor Lottery",
    articleTopic: "Will AI exacerbate socioeconomic gaps? Will AI create new opportunities?",
    audience: ["K-12", "Higher Ed"],
    domain: "Equity",
    move: "Evidence ranking",
    summary: "An AI tutor may help students, but only some can afford the version that works well.",
    provocation: "A district, college, or program pilots a premium AI tutor. Students with the paid version receive personalized explanations, translation support, practice quizzes, and writing feedback. Others rely on a limited free tool or no tool at all. Leaders call it innovation; critics call it a new shadow curriculum.",
    stakeholders: ["Students with different levels of access", "Families", "Faculty", "Tutoring centers", "Vendors", "Accessibility offices"],
    deepDive: "List the ways AI could widen gaps, then list ways it could close gaps. Sort each claim into evidence needed: access data, learning outcomes, disability support, language support, labor effects, or cost.",
    reflect: "Have you ever designed an assignment assuming access to a tool, device, space, time, or adult support that not all students had? What is the AI version of that assumption?",
    discussion: [
      "Is unequal access a reason to ban a tool, provide the tool, or redesign the task?",
      "Which AI supports should be public goods in education?",
      "How can students discuss inequality without positioning classmates as deficits?"
    ],
    assignment: {
      title: "AI access audit",
      studentTask: "Students audit one AI-supported learning activity for cost, access, disability, language, privacy, and academic-integrity barriers, then propose a redesign.",
      aiUse: "Students test free and paid tools comparatively when allowed, but must document tool limits and access assumptions.",
      assessment: "Assess specificity of barriers, evidence, redesign quality, and attention to dignity."
    },
    k12: "Survey tool access anonymously and provide non-AI alternatives. Avoid asking students to reveal family income or disability status publicly.",
    higherEd: "Connect the audit to institutional procurement, tutoring centers, disability services, and open educational resources.",
    resources: [
      { title: "OECD - AI, equity, and inclusion in education", url: "https://www.oecd.org/en/publications/the-potential-impact-of-artificial-intelligence-on-equity-and-inclusion-in-education_15df715b-en.html" },
      { title: "UNESCO - AI competency framework for students", url: "https://www.unesco.org/en/articles/ai-competency-framework-students" },
      { title: "Brookings - Generative AI, the American worker, and the future of work", url: "https://www.brookings.edu/articles/generative-ai-the-american-worker-and-the-future-of-work/" },
      { title: "Stanford HAI - 2026 AI Index economy chapter", url: "https://hai.stanford.edu/ai-index/2026-ai-index-report/economy" }
    ]
  },
  {
    id: "corporate-hype",
    title: "The AI That Promises the A",
    articleTopic: "Corporate marketing, hype, and trust in AI companies",
    audience: ["K-12", "Higher Ed"],
    domain: "Media and markets",
    move: "Ad analysis",
    summary: "Faculty analyze what student-facing AI marketing teaches students about learning before faculty ever meet them.",
    provocation: "Students keep seeing ads promising that AI will reduce hours of schoolwork to minutes, predict grades, and make writing painless. Some students ask: if companies sell this as smart efficiency, why do teachers call it cheating? Faculty must decide how to teach students to read AI advertising as an argument about education.",
    stakeholders: ["Students as consumers", "Faculty", "Edtech companies", "Parents", "Writing centers", "Institutional marketers"],
    deepDive: "Analyze a vendor claim. What problem does the ad say school is? What does it say learning is? What evidence is provided? What is omitted? Who is made responsible if the tool fails?",
    reflect: "Which part of your course is most vulnerable to being reframed as a shortcut by a vendor? What deeper purpose would students miss if they accepted that framing?",
    discussion: [
      "Should educators counter-market against AI shortcuts? If so, how?",
      "What claims should students demand before trusting a tool that shapes their work?",
      "How can faculty critique hype without becoming anti-technology by default?"
    ],
    assignment: {
      title: "Rhetorical audit of AI marketing",
      studentTask: "Students choose one AI advertisement or product page and write a rhetorical audit: audience, promise, evidence, omissions, educational values, and policy implications.",
      aiUse: "AI may help identify rhetorical appeals, but students must verify product claims and include their own interpretation.",
      assessment: "Assess rhetorical precision, source verification, connection to learning values, and policy recommendation."
    },
    k12: "Use screenshots or archived examples selected by the teacher. Ask students to identify persuasion techniques and missing information.",
    higherEd: "Add product terms, transparency reports, copyright concerns, and institutional procurement questions.",
    resources: [
      { title: "FTC - Crackdown on deceptive AI claims", url: "https://www.ftc.gov/news-events/news/press-releases/2024/09/ftc-announces-crackdown-deceptive-ai-claims-schemes" },
      { title: "Stanford CRFM - Foundation Model Transparency Index", url: "https://crfm.stanford.edu/fmti/December-2025/index.html" },
      { title: "Grammarly for Education - Outcomes page", url: "https://www.grammarly.com/edu/outcomes" },
      { title: "BusinessWire - Grammarly AI agents announcement", url: "https://www.businesswire.com/news/home/20250818186419/en/Grammarly-Launches-Specialized-AI-Agents-and-Writing-Surface-for-Students-and-Professionals" }
    ]
  },
  {
    id: "privacy",
    title: "The Helpful Note-Taker With a Memory",
    articleTopic: "Individual privacy and AI",
    audience: ["K-12", "Higher Ed"],
    domain: "Privacy",
    move: "Case analysis",
    summary: "A convenient AI note-taker captures more student life than anyone intended.",
    provocation: "A student uses an AI note-taker in class, advising meetings, group projects, and disability-support conversations. The notes are excellent. They also include peer names, health details, grades, immigration concerns, and confidential research data. When faculty ask where the data goes, no one can answer clearly.",
    stakeholders: ["Students", "Classmates recorded by others", "Faculty", "Disability services", "IT security", "Vendors"],
    deepDive: "Create a data flow diagram: who inputs data, where it travels, who can access it, how long it remains, and who bears risk if it leaks or is reused.",
    reflect: "Which student information would you never paste into a public AI tool? What makes that boundary clear or unclear?",
    discussion: [
      "Can students consent for classmates when they use AI tools in shared spaces?",
      "What privacy tradeoffs might be justified for accessibility or learning support?",
      "What should a syllabus say about AI, recording, and confidential information?"
    ],
    assignment: {
      title: "AI privacy impact statement",
      studentTask: "Students evaluate a proposed AI tool and write a plain-language privacy impact statement for classmates or families.",
      aiUse: "AI may summarize a privacy policy, but students must check the summary against the original text and mark uncertain areas.",
      assessment: "Assess data-flow accuracy, plain-language communication, consent analysis, and recommended safeguards."
    },
    k12: "Use age-appropriate examples such as chatbots, homework apps, image generators, or school devices. Include parent or guardian communication.",
    higherEd: "Include FERPA, research ethics, clinical placements, advising records, and proprietary course materials where relevant.",
    resources: [
      { title: "Mozilla Foundation - Privacy Not Included: AI chatbots", url: "https://www.mozillafoundation.org/en/privacynotincluded/categories/ai-chatbots/" },
      { title: "EDPS - Generative AI and personal data guidelines", url: "https://www.edps.europa.eu/system/files/2024-06/EDPS-2024-09-Generative-AI-guidelines_EN.pdf" },
      { title: "Harvard University - AI guidelines", url: "https://www.huit.harvard.edu/ai/guidelines" },
      { title: "EPIC - Generating Harms", url: "https://epic.org/generating-harms/" }
    ]
  },
  {
    id: "language-diversity",
    title: "The Standard English Machine",
    articleTopic: "Linguistic diversity and language standardization",
    audience: ["K-12", "Higher Ed"],
    domain: "Language and culture",
    move: "Comparative audit",
    summary: "A writing or translation tool corrects students toward a narrow language norm.",
    provocation: "A school adopts an AI writing assistant that gives high scores to standardized English and low scores to local dialects, code-meshing, Indigenous languages, and multilingual writing. Administrators call it college readiness. Students ask whether the tool is improving writing or erasing voice.",
    stakeholders: ["Multilingual students", "Language teachers", "Families and communities", "Assessment designers", "AI developers"],
    deepDive: "Test or analyze examples of writing across dialects and languages. Ask what the tool treats as error, style, risk, or value. Separate genuine clarity issues from cultural standardization.",
    reflect: "When do you ask students to adapt to a dominant language norm? When do you invite them to challenge that norm?",
    discussion: [
      "Can AI support multilingual access while also intensifying linguistic conformity?",
      "What language practices should never be reduced to a score?",
      "How can assignments distinguish audience adaptation from assimilation?"
    ],
    assignment: {
      title: "Language justice and AI feedback audit",
      studentTask: "Students compare AI feedback on multiple language varieties and write an evidence-based critique of what the tool values.",
      aiUse: "Students use AI as an object of study, not as an authority. They must preserve original language choices in the analysis.",
      assessment: "Assess linguistic observation, respect for language communities, evidence, and clarity about audience and power."
    },
    k12: "Use teacher-created samples and invite students to discuss language variation without requiring personal disclosure.",
    higherEd: "Connect to composition theory, sociolinguistics, translation, global Englishes, computer science datasets, or language policy.",
    resources: [
      { title: "UNESCO - Multilingualism and linguistic diversity", url: "https://www.unesco.org/en/multilingualism-linguistic-diversity" },
      { title: "Stanford - How AI is leaving non-English speakers behind", url: "https://news.stanford.edu/stories/2025/05/digital-divide-ai-llms-exclusion-non-english-speakers-research" },
      { title: "Masakhane - African language AI community", url: "https://www.masakhane.io/" },
      { title: "Microsoft Research - AI for Low-Resource Languages", url: "https://www.microsoft.com/en-us/research/project/ai-for-low-resource-languages/" }
    ]
  },
  {
    id: "student-access-policy",
    title: "The Third Grader, the College Freshman, and the Same Chatbot",
    articleTopic: "AI and learning in K-12 and beyond; access and policies limiting use",
    audience: ["K-12", "Higher Ed"],
    domain: "Education policy",
    move: "Policy comparison",
    summary: "Faculty and teachers debate whether age, course level, or learning purpose should determine AI access.",
    provocation: "A district bans AI for elementary students, permits it in high school with teacher approval, and a nearby college tells faculty to create their own rules. A dual-enrolled student moves between all three systems in the same week and receives conflicting messages about whether AI use is smart, dishonest, dangerous, or required.",
    stakeholders: ["Children and adolescents", "College students", "Teachers", "Faculty", "Families", "Academic integrity officers"],
    deepDive: "Compare an AI-resistant task and an AI-supported task. Identify the learning purpose each protects. Then ask what age or readiness level is necessary for each kind of task.",
    reflect: "What do you want students to learn how to do without AI before they learn to do it with AI? Why?",
    discussion: [
      "Should AI rules be organized by age, discipline, assignment purpose, or student readiness?",
      "How do inconsistent rules across courses affect students?",
      "What policy language would help students make decisions when the teacher is not watching?"
    ],
    assignment: {
      title: "Two-lane learning contract",
      studentTask: "Students co-create a task-specific AI-use contract that names what must remain human, what AI may support, and how use will be disclosed.",
      aiUse: "The class compares an AI-supported draft process with an AI-resistant in-class performance or reflection.",
      assessment: "Assess process evidence, metacognition, disclosure accuracy, and the quality of final reasoning."
    },
    k12: "Use simple categories: no AI, ask first, allowed with citation, and AI as object of critique. Include family-facing language.",
    higherEd: "Require discipline-specific AI-use statements for major assignments and ask students to justify choices in a process memo.",
    resources: [
      { title: "University of Sydney - Two-Lane Approach FAQ", url: "https://educational-innovation.sydney.edu.au/teaching@sydney/frequently-asked-questions-about-the-two-lane-approach-to-assessment-in-the-age-of-ai/" },
      { title: "UNESCO - AI competency framework for teachers", url: "https://www.unesco.org/en/articles/ai-competency-framework-teachers" },
      { title: "UNESCO - AI competency framework for students", url: "https://www.unesco.org/en/articles/ai-competency-framework-students" },
      { title: "Harvard University - AI guidelines", url: "https://www.huit.harvard.edu/ai/guidelines" }
    ]
  },
  {
    id: "relationship-bots",
    title: "The Companion Bot in the Advising Office",
    articleTopic: "Ethical responsibilities for AI-mediated relationship bots",
    audience: ["K-12", "Higher Ed"],
    domain: "Health and relationships",
    move: "Stakeholder role-play",
    summary: "A chatbot offers companionship and support, but it also blurs education, therapy, and product engagement.",
    provocation: "A vendor offers an AI companion that checks in on lonely students, reminds them of deadlines, and provides supportive conversation. Advisers are overwhelmed, students like the 24/7 availability, and counselors worry that the tool simulates care without accountability. Faculty must decide how students should examine the ethics of artificial intimacy.",
    stakeholders: ["Students", "Counselors", "Advisers", "Families", "Vendors", "Regulators"],
    deepDive: "Separate helpful functions from relationship claims. Is the bot a scheduler, tutor, mentor, friend, therapist, or product designed to increase engagement? What obligations attach to each label?",
    reflect: "What forms of care in education require a human relationship? What forms can be safely automated or supplemented?",
    discussion: [
      "Should companion bots be allowed for minors? Under what conditions?",
      "What should a bot be required to disclose about its limits?",
      "How should institutions respond if students form emotional dependence on AI systems?"
    ],
    assignment: {
      title: "Ethics review for AI companions",
      studentTask: "Students conduct a mock ethics review of a relationship bot, including benefits, risks, consent, crisis response, data use, and age limits.",
      aiUse: "Students may role-play a chatbot interaction using a safe, fictional script, but must not disclose personal crises or private information to a tool.",
      assessment: "Assess ethical reasoning, stakeholder care, risk mitigation, and distinction between support and therapy."
    },
    k12: "Use fictional scripts and avoid live interactions with companion bots. Include counselor-approved safety language.",
    higherEd: "Connect to professional ethics, human-computer interaction, counseling, design, business incentives, and regulation.",
    resources: [
      { title: "FTC - Inquiry into AI companion chatbots", url: "https://www.ftc.gov/news-events/news/press-releases/2025/09/ftc-launches-inquiry-ai-chatbots-acting-companions" },
      { title: "Common Sense Media - Chatbots and teen mental health support", url: "https://www.commonsensemedia.org/press-releases/common-sense-media-finds-major-ai-chatbots-unsafe-for-teen-mental-health-support" },
      { title: "APA - Health advisory on AI and adolescent well-being", url: "https://www.apa.org/topics/artificial-intelligence-machine-learning/health-advisory-ai-adolescent-well-being" },
      { title: "Stanford News - AI companions and teens", url: "https://news.stanford.edu/stories/2025/08/ai-companions-chatbots-teens-young-people-risks-dangers-study" }
    ]
  },
  {
    id: "overreliance",
    title: "Always-On Help, Never-Alone Learning",
    articleTopic: "Risks of excessive reliance on AI bots, social isolation, mental health, and self-harm",
    audience: ["K-12", "Higher Ed"],
    domain: "Health and relationships",
    move: "Boundary-setting protocol",
    summary: "A support tool becomes the first place students turn for emotional distress and academic decisions.",
    provocation: "A student says their chatbot knows them better than any teacher, adviser, friend, or counselor. The bot helps them study, manage anxiety, draft emails, and make personal decisions. Faculty want to respect student agency, but they worry that reliance on a persuasive system may deepen isolation.",
    stakeholders: ["Students", "Peers", "Faculty", "Counselors", "Families", "Tool designers"],
    deepDive: "Identify support boundaries: academic help, emotional encouragement, crisis response, medical advice, relationship advice, and identity exploration. Decide which uses require human escalation.",
    reflect: "Where do you personally use automation to avoid a human conversation? What does that make easier, and what might it make thinner?",
    discussion: [
      "How can faculty talk about AI reliance without shaming students who need support?",
      "What warning signs should trigger referral to human resources?",
      "Can an assignment teach healthy AI boundaries as part of digital literacy?"
    ],
    assignment: {
      title: "Human help map",
      studentTask: "Students build a decision tree that distinguishes when AI can help, when peers can help, when instructors can help, and when professional support is necessary.",
      aiUse: "AI is used only on fictional cases. Students do not enter private health or crisis information into tools.",
      assessment: "Assess boundary clarity, resource awareness, empathy, and practical usability."
    },
    k12: "Coordinate with counselors and use approved resources. Keep scenarios fictional and emphasize trusted adults.",
    higherEd: "Connect to campus mental health resources, advising, peer support, professional ethics, and technology design."
,
    resources: [
      { title: "APA - Health advisory on AI and adolescent well-being", url: "https://www.apa.org/topics/artificial-intelligence-machine-learning/health-advisory-ai-adolescent-well-being" },
      { title: "Common Sense Media - Major AI chatbots and teen mental health", url: "https://www.commonsensemedia.org/press-releases/common-sense-media-finds-major-ai-chatbots-unsafe-for-teen-mental-health-support" },
      { title: "RAND - Teens using chatbots as therapists", url: "https://www.rand.org/pubs/commentary/2025/09/teens-are-using-chatbots-as-therapists-thats-alarming.html" },
      { title: "Stanford News - AI companions and young people", url: "https://news.stanford.edu/stories/2025/08/ai-companions-chatbots-teens-young-people-risks-dangers-study" }
    ]
  },
  {
    id: "environment",
    title: "The Invisible Server Behind the Essay",
    articleTopic: "Environmental costs of AI data centers",
    audience: ["K-12", "Higher Ed"],
    domain: "Environment",
    move: "Systems mapping",
    summary: "A seemingly weightless AI prompt depends on energy, water, hardware, land, and labor.",
    provocation: "Students are encouraged to use AI for every draft, quiz, practice problem, and email. A science teacher asks what the energy and water costs are. A humanities teacher asks whether those costs belong in the ethics of writing. The institution has no way to answer because digital convenience has been treated as immaterial.",
    stakeholders: ["Students", "Faculty", "Facilities teams", "Local communities", "Energy utilities", "Technology companies"],
    deepDive: "Build a systems map from prompt to response: device, network, data center, electricity, water, hardware, minerals, waste, and corporate reporting. Mark where evidence is strong, weak, or proprietary.",
    reflect: "Which digital practices in your teaching feel free because their costs are invisible? What would change if those costs were visible?",
    discussion: [
      "Should environmental impact shape acceptable AI use in class?",
      "How can students discuss AI sustainability when exact per-prompt estimates are contested?",
      "What institutional data should faculty ask for before adopting AI at scale?"
    ],
    assignment: {
      title: "AI sustainability inquiry",
      studentTask: "Students research the environmental footprint of an AI-supported practice and produce a balanced explainer that distinguishes known data from uncertain estimates.",
      aiUse: "Students may use AI to generate questions, but evidence must come from traceable sources.",
      assessment: "Assess systems thinking, uncertainty handling, source quality, and actionable recommendations."
    },
    k12: "Connect AI to electricity, water, geography, and everyday device use. Use diagrams instead of technical calculations when appropriate.",
    higherEd: "Connect to sustainability reporting, infrastructure, computer science, environmental justice, public policy, and procurement.",
    resources: [
      { title: "IEA - Energy and AI", url: "https://www.iea.org/reports/energy-and-ai/" },
      { title: "Lawrence Berkeley Lab - 2024 U.S. Data Center Energy Usage Report", url: "https://eta-publications.lbl.gov/sites/default/files/2024-12/lbnl-2024-united-states-data-center-energy-usage-report_1.pdf" },
      { title: "U.S. Department of Energy - Data center electricity demand report", url: "https://www.energy.gov/articles/doe-releases-new-report-evaluating-increase-electricity-demand-data-centers" },
      { title: "Google - 2025 Environmental Report", url: "https://sustainability.google/reports/google-2025-environmental-report/" }
    ]
  },
  {
    id: "data-center-town",
    title: "The Town Hall for a New Data Center",
    articleTopic: "Data centers in rural America and the Global South; local community benefits",
    audience: ["K-12", "Higher Ed"],
    domain: "Environment",
    move: "Town hall simulation",
    summary: "A rural community is promised jobs and tax revenue, but residents ask about water, power, land, and voice.",
    provocation: "A technology company proposes a data center near a rural school or college town. The company promises jobs, tax revenue, broadband investment, and prestige. Residents worry about water, electricity prices, noise, land use, and whether most profits leave the community. Students must decide what counts as a fair bargain.",
    stakeholders: ["Residents", "Students", "Local officials", "Utility providers", "Technology company representatives", "Environmental advocates"],
    deepDive: "Create a benefits-and-burdens ledger. For each promised benefit or cost, identify who receives it, when, and what evidence would verify it after five years.",
    reflect: "What would make you trust or distrust a corporate promise to a local community?",
    discussion: [
      "What should local communities be able to demand before approving AI infrastructure?",
      "Are data centers public infrastructure, private business, or both?",
      "How should rural and remote communities avoid becoming invisible infrastructure zones for urban AI use?"
    ],
    assignment: {
      title: "Data center public hearing",
      studentTask: "Students role-play a public hearing and submit a community benefits agreement with measurable protections and review dates.",
      aiUse: "AI may help draft stakeholder questions, but the final agreement must cite local evidence and community priorities.",
      assessment: "Assess stakeholder realism, specificity of protections, evidence use, and negotiation quality."
    },
    k12: "Use a fictional local map and accessible facts about water, electricity, taxes, and jobs.",
    higherEd: "Add zoning, environmental impact statements, utility regulation, tax incentives, and community benefits agreements.",
    resources: [
      { title: "Brookings - Rural data centers and local tradeoffs", url: "https://www.brookings.edu/articles/rural-data-centers-ai-nicol-turner-lee/" },
      { title: "Pew Research Center - Energy use at U.S. data centers", url: "https://www.pewresearch.org/short-reads/2025/10/24/what-we-know-about-energy-use-at-us-data-centers-amid-the-ai-boom/" },
      { title: "Lincoln Institute - Land and water impacts of data centers", url: "https://www.lincolninst.edu/publications/land-lines-magazine/articles/land-water-impacts-data-centers/" },
      { title: "NPR Illinois - Data centers, water, and electricity", url: "https://www.nprillinois.org/2025-07-21/data-centers-water-electricity-growing-usage" }
    ]
  },
  {
    id: "religion-ethics",
    title: "The AI-Written Sermon",
    articleTopic: "Religious and ethical implications of AI; deployment in churches",
    audience: ["K-12", "Higher Ed"],
    domain: "Ethics",
    move: "Values clarification",
    summary: "A faith leader uses AI to draft sermons and pastoral messages, raising questions about authenticity, labor, and trust.",
    provocation: "A local congregation learns that its leader used AI to draft sermons, prayers, youth lessons, and grief messages. Some members appreciate clearer communication and saved time. Others feel deceived because the words sounded personal and spiritually grounded. Faculty must create a discussion that respects religion while examining authenticity and technology.",
    stakeholders: ["Faith leaders", "Congregants", "Students", "Families", "Technology providers", "Religious educators"],
    deepDive: "Distinguish tasks: translation, administrative writing, sermon drafting, pastoral counseling, prayer, ritual, and theological interpretation. Decide where AI assistance changes the meaning of the act.",
    reflect: "What kinds of words matter because of who says them, not just what they say?",
    discussion: [
      "Does AI assistance make spiritual communication less authentic, or can it be a tool like any other?",
      "What disclosure should be expected in religious or values-based contexts?",
      "How can public schools or colleges discuss religion and AI respectfully and constitutionally?"
    ],
    assignment: {
      title: "Authenticity, authority, and AI",
      studentTask: "Students compare AI use in religious, artistic, legal, medical, and educational contexts to decide when authorship and human presence matter most.",
      aiUse: "AI may generate neutral sample texts for analysis, but students should not impersonate real religious leaders or communities.",
      assessment: "Assess respectful comparison, concept definition, evidence, and recognition of plural values."
    },
    k12: "Use opt-in or secular examples alongside religious examples. Focus on authenticity and disclosure rather than evaluating beliefs.",
    higherEd: "Connect to theology, philosophy, rhetoric, anthropology, communication, or professional ethics.",
    resources: [
      { title: "Vatican - Antiqua et nova: Note on AI and human intelligence", url: "https://www.vatican.va/roman_curia/congregations/cfaith/documents/rc_ddf_doc_20250128_antiqua-et-nova_en.html" },
      { title: "Pew Research Center - Views of AI's impact", url: "https://www.pewresearch.org/science/2025/09/17/views-of-ais-impact-on-society-and-human-abilities/" },
      { title: "Barna - Pastors' use of AI", url: "https://www.barna.com/research/pastors-use-ai/" },
      { title: "Lausanne Movement - AI use in the church", url: "https://lausanne.org/global-analysis/ai-use-in-the-church" }
    ]
  },
  {
    id: "geopolitics",
    title: "The Classroom Becomes an AI Arms Race Table",
    articleTopic: "AI and geopolitical conflicts, including U.S. relationships with China and Russia",
    audience: ["K-12", "Higher Ed"],
    domain: "Security and geopolitics",
    move: "Negotiation simulation",
    summary: "Students weigh national competitiveness against international cooperation and safety.",
    provocation: "A world affairs class learns that governments are competing for AI talent, chips, infrastructure, military applications, and model leadership. One group argues that slowing down means losing strategic advantage. Another argues that an unchecked race makes everyone less safe. Faculty need a simulation that avoids nationalism and fatalism.",
    stakeholders: ["Governments", "Technology firms", "Researchers", "Citizens", "Global South nations", "International organizations"],
    deepDive: "Map incentives for cooperation and competition. For each country or bloc, identify what it fears losing and what it fears others will do first.",
    reflect: "When does competition improve technology, and when does it make democratic oversight harder?",
    discussion: [
      "Can AI safety be internationally coordinated when states distrust one another?",
      "How should students evaluate national-security arguments made by companies or governments?",
      "Who is left out when AI geopolitics is framed only as great-power competition?"
    ],
    assignment: {
      title: "AI treaty negotiation",
      studentTask: "Students represent governments, companies, civil society, and affected communities to negotiate a narrow AI agreement on transparency, export controls, safety testing, or military use.",
      aiUse: "AI may help prepare role briefs, but students must cite independent sources and disclose generated material.",
      assessment: "Assess role fidelity, negotiation strategy, evidence, and attention to global consequences."
    },
    k12: "Use simplified roles and one concrete issue such as deepfakes, autonomous weapons, or AI chips.",
    higherEd: "Add readings on strategic competition, trade policy, defense, sanctions, international law, and global governance.",
    resources: [
      { title: "Brookings - How AI may influence U.S.-China relations", url: "https://www.brookings.edu/articles/how-will-ai-influence-us-china-relations-in-the-next-5-years/" },
      { title: "CSIS - Artificial Intelligence topic page", url: "https://www.csis.org/topics/artificial-intelligence" },
      { title: "Stanford HAI - 2026 AI Index Report", url: "https://hai.stanford.edu/ai-index/2026-ai-index-report" },
      { title: "Federal Reserve - State of AI competition in advanced economies", url: "https://www.federalreserve.gov/econres/notes/feds-notes/the-state-of-ai-competition-in-advanced-economies-20251006.html" }
    ]
  },
  {
    id: "military-surveillance",
    title: "The Vendor Also Works for Defense",
    articleTopic: "Federal power over AI companies for military and surveillance",
    audience: ["Higher Ed", "K-12"],
    domain: "Security and geopolitics",
    move: "Ethics case",
    summary: "The same AI capabilities used in classrooms can be connected to surveillance, defense, and state power.",
    provocation: "A university considers an AI platform for research, advising, writing, and campus safety. Faculty discover the vendor also builds tools for defense, intelligence, or surveillance. Some argue that dual-use technology is normal. Others ask whether procurement makes the institution complicit in uses students would contest.",
    stakeholders: ["Students", "Faculty governance", "Procurement officers", "Defense agencies", "Vendors", "Civil liberties groups"],
    deepDive: "Define dual use. Then trace how capabilities such as summarization, image recognition, prediction, and data fusion move between classrooms, policing, borders, and war.",
    reflect: "What institutional partnerships would you want students to know about before they use a required AI platform?",
    discussion: [
      "Can an institution use a tool while rejecting some of the vendor's other uses?",
      "What transparency should faculty governance demand in AI procurement?",
      "How should classrooms handle national-security topics without reducing them to slogans?"
    ],
    assignment: {
      title: "Dual-use AI ethics brief",
      studentTask: "Students analyze one AI capability across educational, commercial, and security contexts, then recommend procurement questions for an institution.",
      aiUse: "AI may help brainstorm dual-use examples, but final claims must be sourced and specific.",
      assessment: "Assess transfer analysis, ethical reasoning, procurement literacy, and use of evidence."
    },
    k12: "Keep focus on civil liberties, school safety, and public decision-making rather than classified or graphic military content.",
    higherEd: "Connect to defense policy, public administration, engineering ethics, computing ethics, law, and institutional governance.",
    resources: [
      { title: "U.S. Department of Defense - Chief Digital and Artificial Intelligence Office", url: "https://www.ai.mil/" },
      { title: "DoD - Data, Analytics, and AI Adoption Strategy", url: "https://media.defense.gov/2023/Nov/02/2003333300/-1/-1/1/DOD_DATA_ANALYTICS_AI_ADOPTION_STRATEGY.PDF" },
      { title: "DoD - Responsible AI Strategy and Implementation Pathway", url: "https://media.defense.gov/2024/Oct/26/2003571790/-1/-1/0/2024-06-RAI-STRATEGY-IMPLEMENTATION-PATHWAY.PDF" },
      { title: "NIST - AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" }
    ]
  },
  {
    id: "expert-blind-spots",
    title: "The Experts Who Missed the Wave",
    articleTopic: "Expert skepticism about neural nets and LLMs; orthodoxies and blind spots",
    audience: ["Higher Ed", "K-12"],
    domain: "Knowledge and science",
    move: "History of ideas",
    summary: "Students examine how expert consensus can be both necessary and blinding.",
    provocation: "A faculty member tells students that many experts once doubted neural networks would become so powerful. A student responds: if experts missed this, why trust experts about AI risks, climate change, vaccines, economics, or anything else? The class must distinguish humility from anti-expertise.",
    stakeholders: ["Students", "Researchers", "Teachers", "Public audiences", "Journalists", "Funders"],
    deepDive: "Compare three claims: one dismissed too early, one hyped too quickly, and one supported by a strong consensus. What evidence, incentives, and methods make them different?",
    reflect: "What belief in your field feels obvious today but might look narrow in twenty years?",
    discussion: [
      "How can students critique experts without falling into conspiracy thinking?",
      "What makes an intellectual orthodoxy productive, and what makes it blinding?",
      "How should teachers model changing their mind?"
    ],
    assignment: {
      title: "Orthodoxy audit",
      studentTask: "Students study a scientific or disciplinary reversal and build a timeline of evidence, skepticism, incentives, and eventual change.",
      aiUse: "AI may help identify possible case studies, but students must verify timeline details from credible sources.",
      assessment: "Assess historical accuracy, distinction between skepticism and denial, and insight about disciplinary methods."
    },
    k12: "Use accessible examples such as plate tectonics, handwashing, or early computing debates alongside AI.",
    higherEd: "Connect to philosophy of science, disciplinary methodology, research funding, peer review, and benchmark culture.",
    resources: [
      { title: "Nature - Deep learning review", url: "https://www.nature.com/articles/nature14539" },
      { title: "Nobel Prize - Geoffrey Hinton prize presentation", url: "https://www.nobelprize.org/prizes/physics/2024/hinton/prize-presentation/" },
      { title: "Stanford HAI - AI Index technical performance", url: "https://hai.stanford.edu/ai-index/2026-ai-index-report/technical-performance" },
      { title: "Stanford HAI - 2026 AI Index Report", url: "https://hai.stanford.edu/ai-index/2026-ai-index-report" }
    ]
  },
  {
    id: "medicine-science",
    title: "The Non-Human Doctor in Exam Room Three",
    articleTopic: "AI in scientific and medical research and practice; receiving care from a non-human doctor",
    audience: ["K-12", "Higher Ed"],
    domain: "Health and science",
    move: "Ethics case",
    summary: "AI may expand diagnosis and research, but patients and students must ask what trust requires.",
    provocation: "A clinic uses an AI system to summarize patient histories, flag diagnoses, and recommend treatment. It is fast and often accurate, but no patient fully understands how it works. Students must decide whether they would accept care from a non-human doctor, and what human oversight would change their answer.",
    stakeholders: ["Patients", "Clinicians", "Researchers", "Medical device regulators", "Families", "Insurers"],
    deepDive: "Separate clinical tasks: scheduling, note summarization, triage, diagnosis, treatment recommendation, surgery, and research discovery. Rank each by acceptable autonomy and required human oversight.",
    reflect: "Would you accept an AI decision if it were more accurate on average but less explainable in your own case?",
    discussion: [
      "Is accuracy enough for medical trust?",
      "Who is accountable when an AI-supported medical decision harms a patient?",
      "How should students weigh access benefits against bias and oversight risks?"
    ],
    assignment: {
      title: "AI medical ethics review",
      studentTask: "Students evaluate a fictional AI health tool and produce a patient-facing consent sheet plus a regulator-facing risk memo.",
      aiUse: "AI may help simplify technical language, but students must verify medical and regulatory claims from credible sources.",
      assessment: "Assess risk-benefit analysis, consent quality, explainability, and accountability reasoning."
    },
    k12: "Use general health examples, avoid personal medical disclosure, and focus on trust, consent, and evidence.",
    higherEd: "Connect to bioethics, nursing, medicine, public health, data science, clinical trials, FDA pathways, and research methods.",
    resources: [
      { title: "FDA - Artificial intelligence-enabled medical devices", url: "https://www.fda.gov/medical-devices/software-medical-device-samd/artificial-intelligence-enabled-medical-devices" },
      { title: "WHO - Ethics and governance of AI for health", url: "https://iris.who.int/server/api/core/bitstreams/e9e62c65-6045-481e-bd04-20e206bc5039/content" },
      { title: "National Academy of Medicine - Health care AI code of conduct", url: "https://nam.edu/our-work/programs/leadership-consortium/health-care-artificial-intelligence-code-of-conduct/" },
      { title: "Pew - Oversight gaps for AI in radiology", url: "https://www.pew.org/en/research-and-analysis/articles/2025/03/19/research-reveals-gaps-in-oversight-of-artificial-intelligence-for-radiology" }
    ]
  },
  {
    id: "jobs-displacement",
    title: "The Internship That Became a Bot",
    articleTopic: "Should society pursue AI development if it replaces jobs?",
    audience: ["K-12", "Higher Ed"],
    domain: "Workforce",
    move: "Policy debate",
    summary: "Entry-level work may be automated just as students are preparing for it.",
    provocation: "A local employer cancels internships because an AI system now drafts reports, analyzes spreadsheets, writes code, and prepares client notes. Leaders say productivity gains will create better jobs later. Students ask how they are supposed to gain experience if the first rung of the ladder disappears.",
    stakeholders: ["Students", "Recent graduates", "Employers", "Career services", "Unions", "Regional economies"],
    deepDive: "Identify which tasks are automated, which skills remain valuable, and which learning pathways depend on doing the automated tasks first.",
    reflect: "Which part of your discipline's novice work seems tedious but teaches judgment? What happens if students skip it?",
    discussion: [
      "Should education protect students from automation or prepare them to manage it?",
      "What responsibilities do employers have when productivity gains reduce training opportunities?",
      "What new forms of apprenticeship might replace entry-level routine work?"
    ],
    assignment: {
      title: "Future-of-work transition plan",
      studentTask: "Students choose an occupation, analyze AI-exposed tasks, and propose a transition plan for education, employers, and workers.",
      aiUse: "AI may help list tasks in a job, but students must verify with occupational sources and, when possible, interviews.",
      assessment: "Assess task analysis, worker-centered reasoning, realism, and ethical treatment of tradeoffs."
    },
    k12: "Connect to career exploration and ask students to interview adults about tasks, skills, and change.",
    higherEd: "Connect to internships, curriculum redesign, professional licensure, labor policy, and career services.",
    resources: [
      { title: "World Economic Forum - Future of Jobs Report 2025", url: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/" },
      { title: "ILO - Generative AI and jobs: 2025 update", url: "https://www.ilo.org/publications/generative-ai-and-jobs-2025-update" },
      { title: "Brookings - Generative AI and the future of work", url: "https://www.brookings.edu/articles/generative-ai-the-american-worker-and-the-future-of-work/" },
      { title: "Anthropic - Economic Index", url: "https://www.anthropic.com/economic-index" }
    ]
  },
  {
    id: "meaning-work",
    title: "What Is Work For If AI Can Do It?",
    articleTopic: "If AI displaces human workers, how will people find purpose?",
    audience: ["K-12", "Higher Ed"],
    domain: "Workforce",
    move: "Reflective dialogue",
    summary: "Students consider work as income, identity, service, community, status, discipline, and meaning.",
    provocation: "A futurist visits campus and says AI will free people from unpleasant labor. A student whose family identity is tied to a trade asks whether being 'freed' from work means losing dignity, structure, and belonging. Faculty must help students discuss the meaning of work without romanticizing exploitation.",
    stakeholders: ["Students", "Workers", "Families", "Employers", "Communities", "Policymakers"],
    deepDive: "Create a concept map of work: income, identity, contribution, care, discipline, status, creativity, time, and survival. Then mark which dimensions AI threatens, changes, or could expand.",
    reflect: "Name a task that gives you meaning even when it is hard. Would outsourcing it make your life better, poorer, or simply different?",
    discussion: [
      "Is the purpose of technology to reduce work, transform work, or distribute work more fairly?",
      "How should education prepare students for purpose when occupations change?",
      "What kinds of human effort should remain valuable even when machines can imitate outputs?"
    ],
    assignment: {
      title: "Work, dignity, and AI interview project",
      studentTask: "Students interview two people about how work shapes meaning, then connect those interviews to AI labor debates and propose one educational response.",
      aiUse: "AI may help draft interview questions, but interviews, consent, analysis, and reflection must be human-led.",
      assessment: "Assess ethical interviewing, synthesis, attention to dignity, and connection to AI futures."
    },
    k12: "Use family or community interviews with consent and alternative options for students who prefer not to interview relatives.",
    higherEd: "Connect to sociology, philosophy, economics, career readiness, theology, public policy, or organizational studies.",
    resources: [
      { title: "Pew Research Center - Americans on AI risks and benefits", url: "https://www.pewresearch.org/science/2025/09/17/americans-on-the-risks-benefits-of-ai-in-their-own-words/" },
      { title: "IMF - Gen-AI: Artificial intelligence and the future of work", url: "https://www.imf.org/-/media/files/publications/sdn/2024/english/sdnea2024001.pdf" },
      { title: "World Economic Forum - Future of Jobs Report 2025", url: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/" },
      { title: "Brookings - Generative AI and workers", url: "https://www.brookings.edu/articles/generative-ai-the-american-worker-and-the-future-of-work/" }
    ]
  },
  {
    id: "disinformation",
    title: "The Deepfake School Board Election",
    articleTopic: "AI's role in disinformation and civic-minded AI curriculum",
    audience: ["K-12", "Higher Ed"],
    domain: "Civic life",
    move: "Media literacy lab",
    summary: "AI-generated media turns a local civic event into a lesson about evidence, trust, and democracy.",
    provocation: "Days before a school board, student government, or city election, a realistic AI-generated audio clip circulates online. It appears to show a candidate saying something inflammatory. Some students share it before verifying it. Faculty must design a lesson that builds civic resilience without feeding cynicism that nothing can be known.",
    stakeholders: ["Students", "Voters", "Candidates", "Journalists", "Election officials", "Platforms"],
    deepDive: "Build a verification protocol: source, context, corroboration, metadata, expert confirmation, motive, and harm. Then ask which steps students can realistically perform under time pressure.",
    reflect: "What makes you believe a piece of media quickly? What slows you down?",
    discussion: [
      "How can teachers build skepticism without creating nihilism?",
      "Should schools simulate deepfake detection, or does that risk teaching misuse?",
      "What civic habits are more important than any single detection tool?"
    ],
    assignment: {
      title: "AI misinformation response plan",
      studentTask: "Students create a rapid-response guide for a local institution facing an AI-generated rumor, including verification steps and ethical communication.",
      aiUse: "Students do not create harmful deepfakes. They may analyze benign examples or teacher-provided materials.",
      assessment: "Assess verification logic, civic responsibility, source quality, and communication under uncertainty."
    },
    k12: "Use non-personal fictional examples and emphasize pause-before-share habits.",
    higherEd: "Add platform governance, election law, journalism ethics, crisis communication, and civic trust research.",
    resources: [
      { title: "UNESCO - AI can make mistakes: media literacy matters", url: "https://www.unesco.org/en/articles/ai-can-make-mistakes-why-media-literacy-matters-more-ever" },
      { title: "CISA - Generative AI and elections risk in focus", url: "https://www.cisa.gov/sites/default/files/2024-01/Consolidated_Risk_in_Focus_Gen_AI_Elections_508c.pdf" },
      { title: "News Literacy Project - AI misinformation review", url: "https://newslit.org/news-and-research/2025-year-in-review-ai-misinformation/" },
      { title: "Partnership on AI - Synthetic media case studies", url: "https://partnershiponai.org/nov-2024-synthetic-media-case-studies-announcement/" }
    ]
  },
  {
    id: "no-tech-classroom",
    title: "The Phone Hotel Week",
    articleTopic: "Pen-and-paper classrooms, no personal technology, AI disruption, and post-pandemic teaching",
    audience: ["K-12", "Higher Ed"],
    domain: "Teaching practice",
    move: "Classroom design studio",
    summary: "A teacher removes personal devices to rebuild attention and interaction, but students raise access, disability, and authenticity concerns.",
    provocation: "A faculty member announces a week of no personal technology: no phones, laptops, or AI. Students talk more, read more slowly, and write by hand. Some also struggle because they rely on devices for accessibility, translation, anxiety management, or work responsibilities. Faculty must decide whether no-tech teaching is resistance, nostalgia, equity risk, or necessary reset.",
    stakeholders: ["Students", "Faculty", "Disability services", "Families", "IT", "Student support staff"],
    deepDive: "Sort activities into three categories: tech-free by design, tech-supported by access need, and tech-rich by learning purpose. Identify why each category exists.",
    reflect: "What classroom interaction did you lose during the pandemic or AI disruption that you want back? What technology practice should not come back unchanged?",
    discussion: [
      "When is a device ban pedagogically justified?",
      "How can no-tech spaces avoid punishing students with accessibility needs?",
      "What does handwriting or live talk reveal that AI-mediated work hides?"
    ],
    assignment: {
      title: "Attention and tool choice experiment",
      studentTask: "Students complete parallel learning tasks in tech-free and tech-supported modes, then analyze differences in attention, memory, collaboration, and equity.",
      aiUse: "AI is withheld in one phase and permitted with disclosure in another phase so students can compare processes.",
      assessment: "Assess reflection quality, evidence from process artifacts, and connection to learning goals."
    },
    k12: "Coordinate with IEP/504 needs and family communication. Use short, structured tech-free intervals rather than blanket bans.",
    higherEd: "Connect to attention research, writing process, disability accommodation, post-pandemic classroom culture, and assessment design.",
    resources: [
      { title: "MIT Sloan - Teaching with Generative AI Resource Hub", url: "https://mitsloanedtech.mit.edu/ai/" },
      { title: "University of Michigan - Designing teaching activities in the GenAI era", url: "https://academictechnology.umich.edu/instructional-resources/generative-ai/designing-teaching-activities" },
      { title: "University of Sydney - Two-Lane Approach FAQ", url: "https://educational-innovation.sydney.edu.au/teaching@sydney/frequently-asked-questions-about-the-two-lane-approach-to-assessment-in-the-age-of-ai/" },
      { title: "Stanford Teaching Commons - Integrating AI into assignments", url: "https://teachingcommons.stanford.edu/teaching-guides/artificial-intelligence-teaching-guide/integrating-ai-assignments" }
    ]
  },
  {
    id: "faculty-development",
    title: "The AI Pilot With No Students in the Room",
    articleTopic: "GenAI as catalyst for improving teaching; faculty development and student involvement",
    audience: ["Higher Ed", "K-12"],
    domain: "Teaching practice",
    move: "Design sprint",
    summary: "An institution supports faculty experimentation but forgets that students experience the policy collisions first.",
    provocation: "Administrators fund an AI teaching pilot. Faculty attend workshops and design creative assignments. Students, however, report that every course has different rules, some tools are inaccessible, and no one asked how AI changes their learning. The pilot must be redesigned with students as partners rather than subjects.",
    stakeholders: ["Students", "Faculty", "Instructional designers", "Administrators", "Accessibility staff", "Teaching centers"],
    deepDive: "Analyze an AI pilot through four lenses: faculty autonomy, student experience, equity/accessibility, and evidence of learning. Identify missing feedback loops.",
    reflect: "When have you made a teaching innovation for students without designing with students? What did you miss?",
    discussion: [
      "What should students help decide in AI pedagogy, and what remains the teacher's responsibility?",
      "How should institutions evaluate AI experiments before scaling them?",
      "What faculty development supports courage without creating pressure to adopt tools?"
    ],
    assignment: {
      title: "Student-partner AI assignment redesign",
      studentTask: "Students review an existing assignment, identify where AI creates confusion or opportunity, and co-author a revised prompt with use rules and reflection questions.",
      aiUse: "AI may be used as a test participant to stress-test instructions, but students provide the final human critique.",
      assessment: "Assess design rationale, student voice, feasibility, and alignment with learning goals."
    },
    k12: "Use student advisory groups, family input, and teacher teams. Keep pilots small and transparent.",
    higherEd: "Use teaching centers, course evaluation supplements, student consultants, and department-level policy alignment.",
    resources: [
      { title: "MIT Sloan - Teaching with Generative AI Resource Hub", url: "https://mitsloanedtech.mit.edu/ai/" },
      { title: "University of Michigan - Designing teaching activities in the GenAI era", url: "https://academictechnology.umich.edu/instructional-resources/generative-ai/designing-teaching-activities" },
      { title: "Stanford Teaching Commons - Integrating AI into assignments", url: "https://teachingcommons.stanford.edu/teaching-guides/artificial-intelligence-teaching-guide/integrating-ai-assignments" },
      { title: "UNESCO - AI competency framework for teachers", url: "https://www.unesco.org/en/articles/ai-competency-framework-teachers" }
    ]
  },
  {
    id: "ai-literacy-employability",
    title: "The Employer Wants Prompt Fluency",
    articleTopic: "AI literacy as a job skill and workforce upskilling",
    audience: ["K-12", "Higher Ed"],
    domain: "Workforce",
    move: "Skills framework",
    summary: "Programs debate whether AI literacy is a practical job skill, a civic skill, or both.",
    provocation: "An advisory board says graduates need AI fluency now. Faculty worry that chasing tools will narrow education into vendor training. Students want marketable skills but also want to understand privacy, bias, labor, and accuracy. The program must define AI literacy without letting employability swallow the curriculum.",
    stakeholders: ["Students", "Employers", "Faculty", "Career services", "Accreditors", "Community partners"],
    deepDive: "Create an AI literacy framework with three columns: tool use, critical evaluation, and civic/ethical judgment. Identify what students should be able to do in each column.",
    reflect: "Which AI skill would genuinely empower students in your field? Which would merely help them comply with a trend?",
    discussion: [
      "Should every program teach AI literacy, or should it live in general education?",
      "How can employability goals include ethics and democratic participation?",
      "What skills remain durable when specific tools disappear?"
    ],
    assignment: {
      title: "AI literacy portfolio",
      studentTask: "Students complete three artifacts: a useful AI workflow, a critique of its limits, and a civic or ethical implication brief.",
      aiUse: "AI is required for the workflow artifact and critiqued in the reflection artifact.",
      assessment: "Assess transferable strategy, verification habits, ethical awareness, and communication of limits."
    },
    k12: "Frame AI literacy as digital citizenship, source evaluation, responsible creation, and future readiness.",
    higherEd: "Map AI literacy outcomes to disciplinary competencies, internships, capstones, and accreditation language.",
    resources: [
      { title: "UNESCO - AI competency framework for students", url: "https://www.unesco.org/en/articles/ai-competency-framework-students" },
      { title: "World Economic Forum - Future of Jobs Report 2025", url: "https://www.weforum.org/publications/the-future-of-jobs-report-2025/" },
      { title: "ILO - Generative AI and jobs: 2025 update", url: "https://www.ilo.org/publications/generative-ai-and-jobs-2025-update" },
      { title: "Anthropic - Economic Index", url: "https://www.anthropic.com/economic-index" }
    ]
  },
  {
    id: "research-paper",
    title: "The Perfect Paper Nobody Trusts",
    articleTopic: "Traditional research paper reliability and assignment redesign",
    audience: ["K-12", "Higher Ed"],
    domain: "Assessment",
    move: "Assignment redesign",
    summary: "AI forces faculty to ask what the research paper was supposed to assess in the first place.",
    provocation: "A student submits a polished research paper with flawless citations and no obvious errors. The teacher cannot tell whether it represents learning. AI detectors are contested, oral defense takes time, and a ban may not be enforceable. The faculty group must decide whether the traditional paper needs repair, replacement, or a clearer purpose.",
    stakeholders: ["Students", "Faculty", "Writing programs", "Librarians", "Academic integrity officers", "Administrators"],
    deepDive: "Break the research paper into assessable subskills: question formation, search strategy, source evaluation, synthesis, drafting, revision, citation, and voice. Decide which artifacts reveal each skill.",
    reflect: "What part of the research process do your current assignments make visible? What important learning remains hidden?",
    discussion: [
      "What evidence of learning is stronger than a final paper alone?",
      "When should an assignment lean into AI, and when should it resist AI?",
      "How can assessment protect trust without turning faculty into police?"
    ],
    assignment: {
      title: "Research process dossier",
      studentTask: "Students submit a dossier: research question evolution, source trail, annotated evidence, draft history, AI-use disclosure, peer feedback, and final reflection.",
      aiUse: "AI use is either limited to a declared phase or deliberately compared with human-only work, depending on instructor goals.",
      assessment: "Assess process evidence, source judgment, synthesis, revision decisions, and integrity of disclosure."
    },
    k12: "Use checkpoints, mini-conferences, source cards, and in-class writing samples.",
    higherEd: "Add oral defense, research logs, methods memo, library consultation, and disciplinary genre expectations.",
    resources: [
      { title: "MLA-CCCC Joint Task Force on Writing and AI", url: "https://cccc.ncte.org/mla-cccc-joint-task-force-on-writing-and-ai" },
      { title: "MLA-CCCC - Working Paper on policy development", url: "https://hcommons.org/app/uploads/sites/1003160/2024/04/MLA-CCCC-Joint-Task-Force-on-Writing-and-AI-Working-Paper-2.pdf" },
      { title: "Vanderbilt - Why disabling Turnitin's AI detector", url: "https://www.vanderbilt.edu/brightspace/2023/08/16/guidance-on-ai-detection-and-why-were-disabling-turnitins-ai-detector/" },
      { title: "University of Pittsburgh - Encouraging academic integrity", url: "https://teaching.pitt.edu/resources/encouraging-academic-integrity/" }
    ]
  },
  {
    id: "good-bad-ugly",
    title: "The Good Bot, the Bad Shortcut, and the Ugly Blind Spot",
    articleTopic: "The good, bad, and ugly of AI in postsecondary education; ethical experimentation and productive human toil",
    audience: ["Higher Ed", "K-12"],
    domain: "Teaching practice",
    move: "Ethical experimentation",
    summary: "Faculty try to use AI as a partner while preserving the productive struggle that learning requires.",
    provocation: "A department encourages faculty to experiment with AI. One assignment uses AI to give students practice feedback. Another lets AI write too much of the thinking. A third exposes bias and error but leaves students confused about what counts as learning. Faculty must identify when AI partnership becomes intellectual outsourcing.",
    stakeholders: ["Students", "Faculty", "Teaching centers", "Accreditors", "Employers", "Vendors"],
    deepDive: "Choose one assignment and mark every moment of intellectual labor. Label each moment as productive toil, unnecessary friction, accessibility barrier, or automatable support.",
    reflect: "What difficult part of your course do students need to experience because the difficulty is the point?",
    discussion: [
      "What is the difference between support and substitution?",
      "How can AI reduce barriers without removing the struggle that builds judgment?",
      "What evidence would show that an AI experiment improved learning rather than convenience?"
    ],
    assignment: {
      title: "Productive toil audit",
      studentTask: "Students analyze their own workflow for one assignment, identify where AI helped or harmed thinking, and propose a revised workflow for future learning.",
      aiUse: "AI is used in a bounded phase, followed by a human-only explanation of what changed and why.",
      assessment: "Assess metacognition, honesty, connection to learning goals, and ability to name tradeoffs."
    },
    k12: "Use simple workflow diagrams and teacher-approved AI phases. Emphasize effort, help-seeking, and reflection.",
    higherEd: "Connect to threshold concepts, disciplinary judgment, professional practice, writing process, and assessment validity.",
    resources: [
      { title: "MIT Sloan - Teaching with Generative AI Resource Hub", url: "https://mitsloanedtech.mit.edu/ai/" },
      { title: "Harvard University - AI guidelines", url: "https://www.huit.harvard.edu/ai/guidelines" },
      { title: "NIST - AI Risk Management Framework", url: "https://www.nist.gov/itl/ai-risk-management-framework" },
      { title: "Stanford Teaching Commons - Integrating AI into assignments", url: "https://teachingcommons.stanford.edu/teaching-guides/artificial-intelligence-teaching-guide/integrating-ai-assignments" }
    ]
  },
  {
    id: "global-reach",
    title: "Mauritius Is Not Waiting for the Future",
    articleTopic: "GenAI's simultaneous global reach, remote communities, UNESCO, and international collaboration",
    audience: ["K-12", "Higher Ed"],
    domain: "Global",
    move: "Global case comparison",
    summary: "AI arrives in remote and well-resourced contexts at nearly the same time, but not under equal conditions.",
    provocation: "A remote island school, a rural U.S. college, and a wealthy urban university all gain access to the same public AI model in the same year. Leaders say this levels the playing field. Students ask whether equal access to a chatbot means equal power, language representation, infrastructure, privacy protection, or local relevance.",
    stakeholders: ["Students in remote communities", "Educators", "Policymakers", "Technology companies", "Language communities", "International organizations"],
    deepDive: "Compare access layers: device, broadband, language, local curriculum, data protection, teacher training, cultural relevance, and influence over tool design.",
    reflect: "When have you mistaken access for equity? What would real participation require?",
    discussion: [
      "Can GenAI level the playing field if the rules, data, and profits are controlled elsewhere?",
      "What should global collaboration between educators, policymakers, and companies look like?",
      "How can students analyze AI globally without treating the Global South as only a recipient of technology?"
    ],
    assignment: {
      title: "Global AI education comparison",
      studentTask: "Students compare AI education opportunities and constraints across two locations, then propose a collaboration model that respects local agency.",
      aiUse: "AI may help generate comparison questions, but students must use credible local or international sources and note missing perspectives.",
      assessment: "Assess comparative nuance, respect for local agency, source diversity, and policy imagination."
    },
    k12: "Use country or community profiles with maps, language data, and student-friendly UNESCO materials.",
    higherEd: "Connect to development studies, global education, ICT, language justice, postcolonial critique, and technology governance.",
    resources: [
      { title: "UNESCO - Guidance for generative AI in education and research", url: "https://www.unesco.org/en/articles/guidance-generative-ai-education-and-research" },
      { title: "OECD AI Policy Observatory - Policy Navigator", url: "https://oecd.ai/en/dashboards/overview" },
      { title: "UNDP - Every language matters in a digital future", url: "https://www.undp.org/digital/blog/every-language-matters-building-more-inclusive-digital-future" },
      { title: "IDRC - Masakhane AI Languages Hub", url: "https://idrc-crdi.ca/en/what-we-do/projects-we-support/project/masakhane-ai-languages-hub" }
    ]
  },
  {
    id: "copyright-authorship",
    title: "The Famous Author Feedback Button",
    articleTopic: "Authorial intent, agency, and copyright in AI feedback and style imitation",
    audience: ["K-12", "Higher Ed"],
    domain: "Authorship and law",
    move: "Copyright clinic",
    summary: "An AI writing feature claims to give feedback in the persona or style of a known author, raising authorship and consent questions.",
    provocation: "A writing tool offers students feedback from simulated famous authors, living and dead. Students enjoy the novelty, but faculty ask whether the tool is appropriating authorial identity, misleading learners about real writing advice, or training students to treat style as a detachable commodity.",
    stakeholders: ["Students", "Writers and artists", "Publishers", "Faculty", "Tool vendors", "Copyright offices"],
    deepDive: "Distinguish style, voice, persona, quotation, training data, feedback, and authorship. Ask which uses require permission, disclosure, or prohibition.",
    reflect: "Whose voice would you feel uncomfortable seeing simulated by a tool? Why does consent matter even when the output is not a direct quote?",
    discussion: [
      "Can a tool ethically imitate a living person's feedback style?",
      "How should students cite or disclose AI-shaped feedback?",
      "What does AI imitation teach students about originality and influence?"
    ],
    assignment: {
      title: "Authorship and imitation case brief",
      studentTask: "Students analyze a fictional AI style-imitation feature and write a case brief on consent, copyright, learning value, and disclosure.",
      aiUse: "Students do not imitate living private individuals. Any AI-generated sample must be generic, disclosed, and critiqued.",
      assessment: "Assess concept clarity, legal/ethical distinction, source use, and original recommendation."
    },
    k12: "Use age-appropriate examples of fan art, remix, parody, and citation before moving to AI imitation.",
    higherEd: "Connect to copyright, rhetoric, creative writing, publishing, media studies, and research ethics.",
    resources: [
      { title: "U.S. Copyright Office - AI and copyrightability report", url: "https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-2-Copyrightability-Report.pdf" },
      { title: "U.S. Copyright Office - Generative AI training report", url: "https://www.copyright.gov/ai/Copyright-and-Artificial-Intelligence-Part-3-Generative-AI-Training-Report-Pre-Publication-Version.pdf" },
      { title: "UK Government - Copyright and artificial intelligence consultation", url: "https://www.gov.uk/government/consultations/copyright-and-artificial-intelligence" },
      { title: "MLA-CCCC - Joint Task Force on Writing and AI", url: "https://cccc.ncte.org/mla-cccc-joint-task-force-on-writing-and-ai" }
    ]
  }
];

const STORAGE_KEYS = {
  selected: "aiDivisiveSelectedScenarios",
  notes: "aiDivisiveScenarioNotes"
};

let selectedIds = new Set(loadJSON(STORAGE_KEYS.selected, []));
let scenarioNotes = loadJSON(STORAGE_KEYS.notes, {});
let openScenarioId = null;

const els = {};

document.addEventListener("DOMContentLoaded", () => {
  cacheElements();
  hydrateFilters();
  bindEvents();
  renderCards();
  renderSelected();
});

function cacheElements() {
  els.cards = document.getElementById("scenarioCards");
  els.detail = document.getElementById("detailPanel");
  els.resultCount = document.getElementById("resultCount");
  els.search = document.getElementById("searchInput");
  els.audience = document.getElementById("audienceFilter");
  els.domain = document.getElementById("domainFilter");
  els.move = document.getElementById("moveFilter");
  els.random = document.getElementById("randomScenario");
  els.reset = document.getElementById("resetFilters");
  els.selectedList = document.getElementById("selectedList");
  els.clearSelected = document.getElementById("clearSelected");
  els.form = document.getElementById("assignmentForm");
  els.output = document.getElementById("assignmentOutput");
  els.copyPlan = document.getElementById("copyPlan");
  els.downloadPlan = document.getElementById("downloadPlan");
  els.exportNotes = document.getElementById("exportNotes");
  els.printPage = document.getElementById("printPage");
  els.toast = document.getElementById("toast");
  els.menuToggle = document.getElementById("menuToggle");
  els.navLinks = document.getElementById("navLinks");
}

function hydrateFilters() {
  populateSelect(els.audience, uniqueFlat(scenarios.map(s => s.audience)));
  populateSelect(els.domain, unique(scenarios.map(s => s.domain)));
  populateSelect(els.move, unique(scenarios.map(s => s.move)));
}

function bindEvents() {
  [els.search, els.audience, els.domain, els.move].forEach(el => el.addEventListener("input", renderCards));

  els.reset.addEventListener("click", () => {
    els.search.value = "";
    els.audience.value = "all";
    els.domain.value = "all";
    els.move.value = "all";
    renderCards();
    toast("Filters reset");
  });

  els.random.addEventListener("click", () => {
    const list = getFilteredScenarios();
    if (!list.length) return toast("No matching scenarios");
    const item = list[Math.floor(Math.random() * list.length)];
    openScenario(item.id);
    document.getElementById("detailPanel").scrollIntoView({ behavior: "smooth", block: "start" });
  });

  els.cards.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    const card = event.target.closest(".scenario-card");
    if (!card) return;
    const id = card.dataset.id;
    if (button) {
      const action = button.dataset.action;
      if (action === "open") openScenario(id);
      if (action === "add") addToBuilder(id);
      if (action === "copy") copyText(buildScenarioPrompt(getScenario(id)), "Scenario prompt copied");
      return;
    }
    openScenario(id);
  });

  els.detail.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const id = button.dataset.id;
    const scenario = getScenario(id);
    if (!scenario) return;
    if (button.dataset.action === "add-detail") addToBuilder(id);
    if (button.dataset.action === "copy-detail") copyText(buildScenarioPrompt(scenario), "Scenario prompt copied");
    if (button.dataset.action === "print-detail") window.print();
  });

  els.detail.addEventListener("input", (event) => {
    const note = event.target.closest("textarea[data-note-id]");
    if (!note) return;
    scenarioNotes[note.dataset.noteId] = note.value;
    saveJSON(STORAGE_KEYS.notes, scenarioNotes);
  });

  els.clearSelected.addEventListener("click", () => {
    selectedIds.clear();
    saveSelection();
    renderSelected();
    renderCards();
    toast("Selected scenarios cleared");
  });

  els.selectedList.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-remove-id]");
    if (!button) return;
    selectedIds.delete(button.dataset.removeId);
    saveSelection();
    renderSelected();
    renderCards();
  });

  els.form.addEventListener("submit", (event) => {
    event.preventDefault();
    generateAssignmentPlan();
  });

  els.copyPlan.addEventListener("click", () => {
    ensurePlan();
    if (els.output.value.trim()) copyText(els.output.value, "Assignment plan copied");
  });

  els.downloadPlan.addEventListener("click", () => {
    ensurePlan();
    if (els.output.value.trim()) downloadFile("ai-divisive-topic-assignment-plan.md", els.output.value, "text/markdown");
  });

  els.exportNotes.addEventListener("click", exportNotes);
  els.printPage.addEventListener("click", () => window.print());

  els.menuToggle.addEventListener("click", () => {
    const isOpen = els.navLinks.classList.toggle("open");
    els.menuToggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function populateSelect(select, values) {
  values.forEach(value => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function getFilteredScenarios() {
  const query = els.search.value.trim().toLowerCase();
  const audience = els.audience.value;
  const domain = els.domain.value;
  const move = els.move.value;

  return scenarios.filter(s => {
    const haystack = [s.title, s.articleTopic, s.domain, s.move, s.summary, s.provocation, ...s.stakeholders, ...s.discussion].join(" ").toLowerCase();
    const matchesQuery = !query || haystack.includes(query);
    const matchesAudience = audience === "all" || s.audience.includes(audience);
    const matchesDomain = domain === "all" || s.domain === domain;
    const matchesMove = move === "all" || s.move === move;
    return matchesQuery && matchesAudience && matchesDomain && matchesMove;
  });
}

function renderCards() {
  const list = getFilteredScenarios();
  els.resultCount.textContent = `${list.length} scenario${list.length === 1 ? "" : "s"}`;
  if (!list.length) {
    els.cards.innerHTML = `<div class="empty-state"><h3>No scenarios match these filters.</h3><p>Try clearing the search term or choosing a different domain.</p></div>`;
    return;
  }

  els.cards.innerHTML = list.map(s => `
    <article class="scenario-card ${s.id === openScenarioId ? "active" : ""}" data-id="${escapeAttr(s.id)}" tabindex="0">
      <div class="card-topline">
        <span class="pill domain">${escapeHTML(s.domain)}</span>
        <span class="pill move">${escapeHTML(s.move)}</span>
        ${s.audience.map(a => `<span class="pill">${escapeHTML(a)}</span>`).join("")}
      </div>
      <h3 class="card-title">${escapeHTML(s.title)}</h3>
      <p class="small"><strong>Article topic:</strong> ${escapeHTML(s.articleTopic)}</p>
      <p class="card-summary">${escapeHTML(s.summary)}</p>
      <div class="card-actions">
        <button class="button small primary" data-action="open">Open</button>
        <button class="button small" data-action="add">${selectedIds.has(s.id) ? "Added" : "Add to builder"}</button>
        <button class="button small" data-action="copy">Copy prompt</button>
      </div>
    </article>
  `).join("");

  els.cards.querySelectorAll(".scenario-card").forEach(card => {
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        openScenario(card.dataset.id);
      }
    });
  });
}

function openScenario(id) {
  const s = getScenario(id);
  if (!s) return;
  openScenarioId = id;
  renderCards();
  els.detail.innerHTML = `
    <div class="detail-topline">
      <span class="pill domain">${escapeHTML(s.domain)}</span>
      <span class="pill move">${escapeHTML(s.move)}</span>
      ${s.audience.map(a => `<span class="pill">${escapeHTML(a)}</span>`).join("")}
    </div>
    <h3>${escapeHTML(s.title)}</h3>
    <p class="small"><strong>Article topic:</strong> ${escapeHTML(s.articleTopic)}</p>
    <div class="callout"><p><strong>Provocative scenario:</strong> ${escapeHTML(s.provocation)}</p></div>
    <div class="card-actions" style="margin-top: .8rem;">
      <button class="button small primary" data-action="add-detail" data-id="${escapeAttr(s.id)}">${selectedIds.has(s.id) ? "Added to builder" : "Add to builder"}</button>
      <button class="button small" data-action="copy-detail" data-id="${escapeAttr(s.id)}">Copy prompt</button>
      <button class="button small" data-action="print-detail" data-id="${escapeAttr(s.id)}">Print</button>
    </div>
    <section class="detail-section">
      <h4>Stakeholders to assign</h4>
      <ul>${s.stakeholders.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ul>
    </section>
    <section class="detail-section">
      <h4>Deep dive</h4>
      <p>${escapeHTML(s.deepDive)}</p>
    </section>
    <section class="detail-section">
      <h4>Reflective pause</h4>
      <p>${escapeHTML(s.reflect)}</p>
    </section>
    <section class="detail-section">
      <h4>Faculty discussion prompts</h4>
      <ol>${s.discussion.map(item => `<li>${escapeHTML(item)}</li>`).join("")}</ol>
    </section>
    <section class="detail-section">
      <h4>Assignment seed</h4>
      <p><strong>${escapeHTML(s.assignment.title)}</strong></p>
      <p>${escapeHTML(s.assignment.studentTask)}</p>
      <p><strong>AI-use guardrail:</strong> ${escapeHTML(s.assignment.aiUse)}</p>
      <p><strong>Assessment focus:</strong> ${escapeHTML(s.assignment.assessment)}</p>
      <p><strong>K-12 adaptation:</strong> ${escapeHTML(s.k12)}</p>
      <p><strong>Higher education adaptation:</strong> ${escapeHTML(s.higherEd)}</p>
    </section>
    <section class="detail-section">
      <h4>Source links</h4>
      <ul class="resource-list">
        ${s.resources.map(r => `<li><a href="${escapeAttr(r.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(r.title)}</a></li>`).join("")}
      </ul>
    </section>
    <section class="detail-section note-box">
      <h4>Your notes for this scenario</h4>
      <textarea data-note-id="${escapeAttr(s.id)}" placeholder="Capture faculty insights, local constraints, student assignment ideas, or questions for follow-up.">${escapeHTML(scenarioNotes[s.id] || "")}</textarea>
    </section>
  `;
}

function addToBuilder(id) {
  selectedIds.add(id);
  saveSelection();
  renderSelected();
  renderCards();
  if (openScenarioId === id) openScenario(id);
  toast("Added to assignment builder");
}

function renderSelected() {
  const chosen = getSelectedScenarios();
  if (!chosen.length) {
    els.selectedList.innerHTML = `<p class="muted">No scenarios selected yet.</p>`;
    return;
  }
  els.selectedList.innerHTML = chosen.map(s => `
    <div class="selected-chip">
      <strong>${escapeHTML(s.title)}</strong>
      <button type="button" data-remove-id="${escapeAttr(s.id)}" aria-label="Remove ${escapeAttr(s.title)}">Remove</button>
    </div>
  `).join("");
}

function generateAssignmentPlan() {
  const chosen = getSelectedScenarios();
  if (!chosen.length) {
    toast("Select at least one scenario first");
    return;
  }

  const context = document.getElementById("courseContext").value.trim() || "your course or program";
  const product = document.getElementById("studentProduct").value;
  const aiRule = document.getElementById("aiUseRule").value;
  const protocol = document.getElementById("discussionProtocol").value;
  const time = document.getElementById("timeAvailable").value;
  const goal = document.getElementById("learningGoal").value.trim() || "students practice evidence-based disagreement, ethical reasoning, and metacognitive AI use";

  const drivingQuestion = buildDrivingQuestion(chosen);
  const sourceSet = chosen.flatMap(s => s.resources.slice(0, 2).map(r => `- ${r.title}: ${r.url}`)).join("\n");
  const tensions = chosen.map(s => `- ${s.title}: ${s.articleTopic}`).join("\n");
  const prompts = chosen.flatMap(s => s.discussion.slice(0, 2).map(q => `- ${q}`)).join("\n");

  const plan = `# AI as a Divisive Topic Assignment Plan\n\n` +
`## Context\n${context}\n\n` +
`## Time frame\n${time}\n\n` +
`## Driving question\n${drivingQuestion}\n\n` +
`## Learning goal\n${goal}\n\n` +
`## Tensions selected\n${tensions}\n\n` +
`## Student product\n${product}\n\n` +
`## AI-use rule\n${aiRule}\n\n` +
`Require a short disclosure note: what tool was used, for what purpose, what was accepted or rejected, what was verified, and what remained human-authored or human-decided.\n\n` +
`## Discussion protocol\n${protocol}\n\n` +
`Recommended roles: facilitator, evidence keeper, skeptic, connector, and equity/accessibility checker. Rotate roles if the activity spans more than one class period.\n\n` +
`## Sequence\n` +
`1. Private entry reflection: students write what they currently believe, what they are unsure about, and what evidence could change their mind.\n` +
`2. Source jigsaw: students read across the starter source set and label each source as policy, research, advocacy, industry, journalism, or institutional guidance.\n` +
`3. Stakeholder mapping: students identify who benefits, who bears risk, who decides, and who is missing from the conversation.\n` +
`4. Structured disagreement: students use the selected protocol to argue more than one defensible position before stating their own view.\n` +
`5. Product creation: students create the chosen product for a real or realistic audience.\n` +
`6. Reflection: students explain how their position changed, what uncertainty remains, and how AI use affected their thinking.\n\n` +
`## Discussion prompts\n${prompts}\n\n` +
`## Starter source set\n${sourceSet}\n\n` +
`## Assessment criteria\n` +
`- Evidence quality: claims are supported by credible, traceable sources.\n` +
`- Fairness: opposing views are represented accurately before critique.\n` +
`- Stakeholder reasoning: benefits and burdens are located with specific people or communities.\n` +
`- AI literacy: students verify outputs, disclose use, and name limits.\n` +
`- Reflection: students identify uncertainty, assumptions, and changes in judgment.\n\n` +
`## Equity and safety guardrails\n` +
`- Provide a non-AI pathway when access, privacy, disability, age, or family preference makes AI use inappropriate.\n` +
`- Do not require students to disclose private health, immigration, disability, family, financial, or religious information.\n` +
`- Use fictional cases for sensitive topics such as mental health, surveillance, religion, and self-harm.\n` +
`- Make disagreement about claims and policies, not about classmates' identities or lived experiences.\n` +
`- Build in human support: office hours, counselor referral language, library help, writing support, and technology assistance where relevant.\n`;

  els.output.value = plan;
  toast("Assignment plan generated");
}

function buildDrivingQuestion(chosen) {
  if (chosen.length === 1) {
    return `How should educators and students respond to ${chosen[0].articleTopic.toLowerCase()} in ways that protect learning and civic judgment?`;
  }
  const domains = unique(chosen.map(s => s.domain)).join(", ");
  return `How should educators and students navigate AI controversies across ${domains} while preserving learning, fairness, and democratic disagreement?`;
}

function ensurePlan() {
  if (!els.output.value.trim() && selectedIds.size) generateAssignmentPlan();
  if (!els.output.value.trim()) toast("Generate a plan first");
}

function exportNotes() {
  const lines = ["# AI Divisive Topic Studio - Scenario Notes", "", `Exported: ${new Date().toLocaleString()}`, ""];
  scenarios.forEach(s => {
    const note = (scenarioNotes[s.id] || "").trim();
    if (!note) return;
    lines.push(`## ${s.title}`);
    lines.push(`Article topic: ${s.articleTopic}`);
    lines.push("");
    lines.push(note);
    lines.push("");
  });
  const text = lines.join("\n");
  if (!text.includes("## ")) {
    toast("No scenario notes to export yet");
    return;
  }
  downloadFile("ai-divisive-topic-scenario-notes.md", text, "text/markdown");
}

function buildScenarioPrompt(s) {
  return `${s.title}\n\nArticle topic: ${s.articleTopic}\n\nProvocative scenario:\n${s.provocation}\n\nDeep dive:\n${s.deepDive}\n\nReflective pause:\n${s.reflect}\n\nFaculty discussion prompts:\n${s.discussion.map(q => `- ${q}`).join("\n")}\n\nAssignment seed: ${s.assignment.title}\n${s.assignment.studentTask}\nAI-use guardrail: ${s.assignment.aiUse}\nAssessment focus: ${s.assignment.assessment}\n\nSource links:\n${s.resources.map(r => `- ${r.title}: ${r.url}`).join("\n")}`;
}

function getScenario(id) {
  return scenarios.find(s => s.id === id);
}

function getSelectedScenarios() {
  return Array.from(selectedIds).map(getScenario).filter(Boolean);
}

function saveSelection() {
  saveJSON(STORAGE_KEYS.selected, Array.from(selectedIds));
}

function unique(values) {
  return Array.from(new Set(values)).sort((a, b) => a.localeCompare(b));
}

function uniqueFlat(values) {
  return unique(values.flat());
}

function loadJSON(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch (error) {
    return fallback;
  }
}

function saveJSON(key, value) {
  localStorage.setItem(key, JSON.stringify(value));
}

function escapeHTML(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

function escapeAttr(value) {
  return escapeHTML(value);
}

function copyText(text, successMessage = "Copied") {
  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(text).then(() => toast(successMessage)).catch(() => fallbackCopy(text, successMessage));
  } else {
    fallbackCopy(text, successMessage);
  }
}

function fallbackCopy(text, successMessage) {
  const temp = document.createElement("textarea");
  temp.value = text;
  temp.setAttribute("readonly", "");
  temp.style.position = "absolute";
  temp.style.left = "-9999px";
  document.body.appendChild(temp);
  temp.select();
  document.execCommand("copy");
  document.body.removeChild(temp);
  toast(successMessage);
}

function downloadFile(filename, text, mime) {
  const blob = new Blob([text], { type: mime });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

let toastTimer = null;
function toast(message) {
  els.toast.textContent = message;
  els.toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => els.toast.classList.remove("show"), 2300);
}
