// --- Data -----------------------------------------------------------------

const DOMAINS = [
  {
    key: 'systemic',
    label: 'Systemic & Relational Concepts'
  },
  {
    key: 'assessment',
    label: 'Assessment & Case Conceptualization'
  },
  {
    key: 'treatment',
    label: 'Treatment Planning'
  },
  {
    key: 'intervention',
    label: 'Therapeutic Interventions'
  },
  {
    key: 'ethics',
    label: 'Legal & Ethical Issues'
  },
  {
    key: 'research',
    label: 'Research & Evaluation'
  }
];

const FLASHCARDS = [
  // Key theorists
  { id: 'theorist-bowen', category: 'Key Theorists', front: 'Murray Bowen', back: 'Family systems theory; concepts include differentiation of self, multigenerational transmission, triangles, nuclear family emotional system.' },
  { id: 'theorist-minuchin', category: 'Key Theorists', front: 'Salvador Minuchin', back: 'Structural family therapy; focuses on family structure, boundaries, subsystems, and hierarchy.' },
  { id: 'theorist-haley', category: 'Key Theorists', front: 'Jay Haley', back: 'Strategic family therapy; symptom as functional in the system, use of directives and paradoxical interventions.' },
  { id: 'theorist-satir', category: 'Key Theorists', front: 'Virginia Satir', back: 'Human validation process model; communication stances, self-esteem, congruence.' },
  { id: 'theorist-whitaker', category: 'Key Theorists', front: 'Carl Whitaker', back: 'Experiential family therapy; use of therapist’s self, symbolic interventions, spontaneity.' },
  { id: 'theorist-narrative', category: 'Key Theorists', front: 'Narrative Therapy', back: 'Externalizing problems, deconstruction, unique outcomes; focus on meaning and dominant stories.' },
  { id: 'theorist-solution', category: 'Key Theorists', front: 'Solution-Focused Brief Therapy', back: 'Focus on solutions and exceptions, scaling questions, miracle question, small achievable goals.' },

  // Systemic & relational concepts
  { id: 'sys-triangle', category: 'Systemic & Relational Concepts', front: 'Triangles', back: 'Three-person emotional configurations that stabilize anxiety in dyads by involving a third party.' },
  { id: 'sys-homeostasis', category: 'Systemic & Relational Concepts', front: 'Homeostasis', back: 'The family’s tendency to maintain stability and resist change, even if the pattern is dysfunctional.' },
  { id: 'sys-boundaries', category: 'Systemic & Relational Concepts', front: 'Family Boundaries', back: 'Invisible rules that regulate contact and emotional closeness; can be clear, diffuse, or rigid.' },
  { id: 'sys-enmeshment', category: 'Systemic & Relational Concepts', front: 'Enmeshment vs. Disengagement', back: 'Patterns of overly diffuse (enmeshed) or overly rigid (disengaged) boundaries between family members or subsystems.' },
  { id: 'sys-circular', category: 'Systemic & Relational Concepts', front: 'Circular Causality', back: 'Mutual, recursive influence between people, in contrast to linear cause-and-effect thinking.' },

  // Ethics & law
  { id: 'ethics-tarasoff', category: 'Legal & Ethical Issues', front: 'Tarasoff Duty', back: 'When a client makes a serious threat of physical violence against an identifiable person, therapist may have a duty to protect (e.g., warn, notify authorities, take reasonable steps). Laws vary by jurisdiction.' },
  { id: 'ethics-mandated-report', category: 'Legal & Ethical Issues', front: 'Mandated Reporting', back: 'Therapists must report suspected abuse or neglect of children, elders, and dependent adults, consistent with state law. Standard is reasonable suspicion, not proof.' },
  { id: 'ethics-hipaa', category: 'Legal & Ethical Issues', front: 'HIPAA Basics', back: 'Federal law protecting privacy of health information; requires secure storage, minimum necessary disclosure, and client access to records, with some exceptions.' },
  { id: 'ethics-confidentiality', category: 'Legal & Ethical Issues', front: 'Confidentiality Limits', back: 'Explain at outset: danger to self/others, suspected abuse/neglect, court orders, supervision/consultation, and other legal exceptions.' },
  { id: 'ethics-dual', category: 'Legal & Ethical Issues', front: 'Dual Relationships', back: 'AAMFT discourages multiple relationships that impair professional judgment or increase risk of exploitation; when unavoidable, take steps to protect clients and document rationale.' },

  // Assessment & case conceptualization
  { id: 'ass-joining', category: 'Assessment & Case Conceptualization', front: 'Joining', back: 'Therapist’s process of connecting with family members, showing respect for their worldview, and building a working alliance.' },
  { id: 'ass-genogram', category: 'Assessment & Case Conceptualization', front: 'Genogram', back: 'Diagram of family structure, relationships, patterns, and significant events across at least three generations.' },
  { id: 'ass-cultural', category: 'Assessment & Case Conceptualization', front: 'Cultural Humility', back: 'Ongoing self-reflection, recognition of power and privilege, and collaborative stance toward clients’ cultural expertise.' },

  // Treatment planning & interventions
  { id: 'tx-goals', category: 'Treatment Planning', front: 'Systemic Treatment Goals', back: 'Goals should be specific, observable, and framed in relational terms (patterns, interactions, and context), not just individual symptoms.' },
  { id: 'tx-measure', category: 'Treatment Planning', front: 'Measuring Progress', back: 'Use client-defined outcomes, scaling questions, standardized measures, and observation of interactional change.' },
  { id: 'int-reframe', category: 'Therapeutic Interventions', front: 'Reframing', back: 'Offering an alternative, more functional meaning for a behavior or symptom to reduce blame and open space for change.' },
  { id: 'int-enactment', category: 'Therapeutic Interventions', front: 'Enactment', back: 'Having family members interact in session so patterns can be observed and shifted in vivo.' },
  { id: 'int-exception', category: 'Therapeutic Interventions', front: 'Exception Questions', back: 'Solution-focused questions that explore times when the problem is less intense or absent, to build on existing strengths.' },
  { id: 'int-miracle', category: 'Therapeutic Interventions', front: 'Miracle Question', back: 'A solution-focused intervention inviting clients to imagine life without the problem and describe concrete differences.' },

  // Research & exam tips
  { id: 'res-validity', category: 'Research & Evaluation', front: 'Internal vs. External Validity', back: 'Internal validity: confidence that change is due to the intervention. External validity: generalizability of findings to other settings and populations.' },
  { id: 'res-ebp', category: 'Research & Evaluation', front: 'Evidence-Based Practice', back: 'Integration of best research evidence, clinical expertise, and client preferences/culture in treatment decisions.' },
  { id: 'res-outcomes', category: 'Research & Evaluation', front: 'Outcome Evaluation', back: 'Systematic assessment of client change over time using qualitative and quantitative data to inform treatment.' },
  { id: 'tip-stem', category: 'Exam Tips', front: 'Reading the Stem', back: 'First identify the client’s stated goal and what the question is asking (assessment vs. intervention vs. ethics) before looking at answer options.' },
  { id: 'tip-best', category: 'Exam Tips', front: '"Best" vs. "First"', back: 'On exam items, “first” usually prioritizes safety, assessment, or rapport; “best” asks which option most directly addresses the clinical priority.' },
  { id: 'tip-systemic', category: 'Exam Tips', front: 'Think Systemically', back: 'Prioritize answers that reference patterns, interactions, and context rather than focusing solely on one individual.' },
  { id: 'tip-scope', category: 'Exam Tips', front: 'Scope of Practice', back: 'Select answers that stay within an MFT’s role and training; consult, refer, or coordinate care when needs fall outside scope.' },
  { id: 'tip-selfcare', category: 'Exam Tips', front: 'Therapist Self-of-the-Therapist', back: 'Awareness of your own reactions, values, and biases is part of ethical practice and often the “best” answer in supervision/values conflicts.' }
];

// Question bank: ~55 items, distributed across domains
const QUESTIONS = [
  // Systemic & Relational Concepts
  {
    id: 'q-sys-1',
    domain: 'systemic',
    stem: 'A couple describes their 10-year-old son as “the only one who keeps us talking” because they often argue about how to parent him. From a systemic perspective, the son’s behavior is BEST conceptualized as:',
    options: [
      'A manifestation of his unresolved intrapsychic conflict.',
      'A homeostatic mechanism that helps stabilize the parents’ relationship.',
      'Evidence of insecure attachment to both parents.',
      'A sign that he should be seen individually before family work.'
    ],
    correctIndex: 1,
    rationale: 'Systemic formulations focus on the function of symptoms in maintaining patterns. The son organizes parental interaction, serving a homeostatic function in the marital subsystem.'
  },
  {
    id: 'q-sys-2',
    domain: 'systemic',
    stem: 'During a first family session, the therapist notices that whenever the mother and teenage daughter begin to argue, the father shifts the topic to school grades. The therapist is MOST likely observing:',
    options: [
      'A complementary communication pattern.',
      'A double bind.',
      'A triangle that reduces dyadic tension.',
      'Clear generational boundaries.'
    ],
    correctIndex: 2,
    rationale: 'The father repeatedly entering when conflict escalates between mother and daughter is a classic example of a triangle used to manage dyadic anxiety.'
  },
  {
    id: 'q-sys-3',
    domain: 'systemic',
    stem: 'In structural family therapy, an enmeshed parent–child subsystem is BEST addressed initially by:',
    options: [
      'Interpreting the child’s need for autonomy.',
      'Clarifying long-term treatment goals with the parents.',
      'Strengthening the parental subsystem and encouraging clear boundaries.',
      'Assigning individual therapy to the child.'
    ],
    correctIndex: 2,
    rationale: 'Structural therapists focus on realigning the family hierarchy and boundaries. Strengthening the parental subsystem helps reduce enmeshment with the child.'
  },
  {
    id: 'q-sys-4',
    domain: 'systemic',
    stem: 'A Bowenian therapist is MOST interested in which aspect of a client’s family-of-origin history?',
    options: [
      'Frequency of hospitalizations across generations.',
      'Patterns of emotional cutoff and fusion in multigenerational relationships.',
      'Specific traumatic events in childhood.',
      'Use of behavioral reinforcement by parents.'
    ],
    correctIndex: 1,
    rationale: 'Bowen’s multigenerational framework emphasizes differentiation, fusion, emotional cutoff, and transmission of patterns across generations.'
  },
  {
    id: 'q-sys-5',
    domain: 'systemic',
    stem: 'A narrative therapist asks, “When the anger shows up between you and your partner, what does it try to get you to do?” This question is PRIMARILY intended to:',
    options: [
      'Clarify the client’s defense mechanisms.',
      'Externalize the problem and explore its influence on the relationship.',
      'Identify cognitive distortions fueling the anger.',
      'Assess for underlying medical conditions.'
    ],
    correctIndex: 1,
    rationale: 'Narrative therapists externalize problems and ask about the problem’s influence on people and their relationships.'
  },

  // Assessment & Case Conceptualization
  {
    id: 'q-assess-1',
    domain: 'assessment',
    stem: 'At the beginning of treatment with a blended family, which assessment task should the MFT prioritize?',
    options: [
      'Exploring each parent’s individual trauma history.',
      'Mapping family structure, alliances, and boundaries among subsystems.',
      'Administering a standardized depression inventory to each member.',
      'Determining which parent is “the problem.”'
    ],
    correctIndex: 1,
    rationale: 'Early assessment in systemic work often focuses on structure, alliances, and boundaries to understand interactional patterns, especially in blended families.'
  },
  {
    id: 'q-assess-2',
    domain: 'assessment',
    stem: 'A therapist conducting an assessment with a Latinx family wants to demonstrate cultural humility. The MOST appropriate action is to:',
    options: [
      'Rely solely on cultural genograms prepared before the session.',
      'Assume shared values about familismo and respeto.',
      'Invite family members to describe what is most important about their cultural and spiritual identities.',
      'Avoid discussing culture because it may feel intrusive.'
    ],
    correctIndex: 2,
    rationale: 'Cultural humility involves curiosity and inviting clients to define what culture and identity mean to them, rather than relying on assumptions or stereotypes.'
  },
  {
    id: 'q-assess-3',
    domain: 'assessment',
    stem: 'A client reports recent onset of panic-like symptoms. Before assuming an anxiety disorder, the therapist’s FIRST priority is to:',
    options: [
      'Assign a thought record.',
      'Rule out possible medical causes and encourage a medical evaluation as needed.',
      'Begin exposure exercises.',
      'Explore early attachment experiences.'
    ],
    correctIndex: 1,
    rationale: 'Ethical assessment includes screening for possible medical contributions to symptoms and referring for medical evaluation when indicated.'
  },
  {
    id: 'q-assess-4',
    domain: 'assessment',
    stem: 'A family reports escalating conflict and occasional pushing during arguments. The therapist’s BEST initial assessment question is:',
    options: [
      '“Who usually wins the arguments?”',
      '“What did conflict look like in your families-of-origin?”',
      '“How do you repair after arguments?”',
      '“Can you walk me through the last incident step by step, including any injuries or use of weapons?”'
    ],
    correctIndex: 3,
    rationale: 'Safety assessment is primary. The therapist needs clear details about physical aggression, injuries, and escalation to determine risk and next steps.'
  },
  {
    id: 'q-assess-5',
    domain: 'assessment',
    stem: 'When creating a genogram, the therapist notices that several family members died by suicide. The MOST clinically appropriate next step is to:',
    options: [
      'Ignore the pattern to avoid re-traumatizing the family.',
      'Ask about how these losses have affected current relationships and coping.',
      'Focus exclusively on resilience and avoid discussing loss.',
      'Immediately hospitalize all family members.'
    ],
    correctIndex: 1,
    rationale: 'Genograms help link multigenerational events to current functioning. Exploring the impact of these losses supports understanding risk and resilience.'
  },

  // Treatment Planning
  {
    id: 'q-tx-1',
    domain: 'treatment',
    stem: 'A couple reports that arguments escalate quickly and they want “less fighting.” A systemic, measurable treatment goal would be:',
    options: [
      '“The couple will feel happier.”',
      '“The couple will reduce conflict by 50%.”',
      '“The couple will use agreed-upon time-out strategies when conflicts escalate and resume discussion within 24 hours.”',
      '“The couple will understand their childhood patterns.”'
    ],
    correctIndex: 2,
    rationale: 'This goal is specific, observable, and describes a new interactional pattern rather than a vague feeling state.'
  },
  {
    id: 'q-tx-2',
    domain: 'treatment',
    stem: 'In treatment planning with an adolescent and parents, the therapist wants to support collaborative goal-setting. The BEST approach is to:',
    options: [
      'Ask the parents to set goals without the adolescent present.',
      'Invite each family member to describe what positive change would look like and synthesize shared goals.',
      'Focus only on school performance goals.',
      'Ask the adolescent to write goals and present them to the parents as homework.'
    ],
    correctIndex: 1,
    rationale: 'Collaborative treatment planning includes eliciting each member’s desired outcomes and integrating them into shared systemic goals.'
  },
  {
    id: 'q-tx-3',
    domain: 'treatment',
    stem: 'Which treatment plan BEST reflects an MFT’s systemic orientation?',
    options: [
      'Decrease client’s anxiety symptoms from 8/10 to 3/10.',
      'Increase client’s use of deep breathing exercises.',
      'Increase couple’s use of problem-solving communication when facing parenting disagreements.',
      'Eliminate all conflict between family members.'
    ],
    correctIndex: 2,
    rationale: 'Systemic plans emphasize interactional change (e.g., how the couple communicates around stressors), not only individual symptom reduction.'
  },
  {
    id: 'q-tx-4',
    domain: 'treatment',
    stem: 'A client with severe substance use and repeated relapses presents for couple therapy only. The therapist’s treatment plan should FIRST:',
    options: [
      'Focus solely on communication skills.',
      'Address safety, medical, and withdrawal risks and coordinate care with addiction services.',
      'Explore childhood trauma in depth.',
      'Avoid discussing substance use to maintain rapport.'
    ],
    correctIndex: 1,
    rationale: 'Safety and medical risk are primary; coordinating with appropriate addiction/medical services is an ethical first step before or alongside relational work.'
  },
  {
    id: 'q-tx-5',
    domain: 'treatment',
    stem: 'A family has met initial treatment goals and reports improved functioning. The MOST appropriate next step is to:',
    options: [
      'Immediately terminate without discussion.',
      'Collaboratively plan for consolidation of gains, relapse prevention, and an ending phase.',
      'Extend sessions indefinitely to prevent relapse.',
      'Shift to purely supportive therapy without goals.'
    ],
    correctIndex: 1,
    rationale: 'Ethical treatment planning includes planning for termination, consolidating gains, and developing relapse-prevention strategies.'
  },

  // Interventions
  {
    id: 'q-int-1',
    domain: 'intervention',
    stem: 'In session, a structural therapist invites parents to discuss a recent argument while the therapist observes and later directs the adolescent to step out briefly. The therapist is MOST likely attempting to:',
    options: [
      'Increase insight into childhood experiences.',
      'Test and restructure boundaries in the parental subsystem.',
      'Assess for psychosis.',
      'Implement exposure therapy.'
    ],
    correctIndex: 1,
    rationale: 'By orchestrating interactions (enactments) and adjusting who participates, structural therapists assess and shift boundaries and hierarchy.'
  },
  {
    id: 'q-int-2',
    domain: 'intervention',
    stem: 'A solution-focused therapist asks, “On a scale from 0 to 10, where 0 is the worst things have ever been and 10 is after the problem is solved, where are you today?” This question is PRIMARILY used to:',
    options: [
      'Assess readiness for psychopharmacology.',
      'Identify risk of suicide.',
      'Measure progress and elicit concrete descriptions of small changes.',
      'Evaluate attachment style.'
    ],
    correctIndex: 2,
    rationale: 'Scaling questions help clients quantify progress and describe specific behaviors associated with different points on the scale.'
  },
  {
    id: 'q-int-3',
    domain: 'intervention',
    stem: 'In emotionally focused therapy (EFT) for couples, a key intervention involves:',
    options: [
      'Assigning paradoxical directives to intensify symptoms.',
      'Tracking and restructuring negative interaction cycles to create new bonding events.',
      'Teaching cognitive restructuring to challenge distorted thoughts.',
      'Focusing only on behavioral contracts.'
    ],
    correctIndex: 1,
    rationale: 'EFT focuses on identifying negative interaction cycles and facilitating new emotional responses that promote secure bonding.'
  },
  {
    id: 'q-int-4',
    domain: 'intervention',
    stem: 'A couple frequently escalates into mutual blame. The therapist says, “It sounds like both of you care deeply and this argument is your way of trying to be heard.” This is an example of:',
    options: [
      'Reframing.',
      'Interpretation.',
      'Behavioral rehearsal.',
      'Paradoxical injunction.'
    ],
    correctIndex: 0,
    rationale: 'The therapist is offering a more functional meaning for the conflict (an attempt to be heard), which is a systemic reframing intervention.'
  },
  {
    id: 'q-int-5',
    domain: 'intervention',
    stem: 'A therapist working with a family impacted by trauma spends several sessions establishing routines, grounding skills, and predictable structure. This approach MOST directly reflects:',
    options: [
      'Exposure therapy.',
      'Phase-based trauma treatment emphasizing safety and stabilization before processing.',
      'Flooding.',
      'Systematic desensitization.'
    ],
    correctIndex: 1,
    rationale: 'Trauma-informed systemic work often uses a phase-based model: first safety and stabilization, then processing, then integration.'
  },

  // Ethics & law
  {
    id: 'q-ethics-1',
    domain: 'ethics',
    stem: 'A 16-year-old in family therapy shares privately that she is smoking cannabis daily and asks the therapist not to tell her parents. There is no immediate safety risk. According to AAMFT ethical principles, the therapist should FIRST:',
    options: [
      'Promise absolute confidentiality to maintain rapport.',
      'Immediately disclose the information to parents.',
      'Discuss confidentiality limits, explore the youth’s concerns, and support her in planning how to involve parents as appropriate.',
      'Terminate treatment due to deception.'
    ],
    correctIndex: 2,
    rationale: 'Ethical practice balances minors’ privacy with parental involvement, encouraging collaborative disclosure when safe while clarifying limits of confidentiality.'
  },
  {
    id: 'q-ethics-2',
    domain: 'ethics',
    stem: 'A client expresses vague homicidal thoughts such as, “Sometimes I wish my boss would just disappear,” but denies plan or intent. The therapist’s MOST appropriate response is to:',
    options: [
      'Immediately contact law enforcement.',
      'Ignore the comment to avoid escalating anxiety.',
      'Conduct a thorough risk assessment and document findings and rationale.',
      'Inform the employer of potential danger.'
    ],
    correctIndex: 2,
    rationale: 'Tarasoff-related duties are triggered by serious threats toward identifiable others. The therapist must assess risk, document, and decide whether duty to protect is triggered based on findings and state law.'
  },
  {
    id: 'q-ethics-3',
    domain: 'ethics',
    stem: 'An MFT in private practice is invited to attend a client’s wedding. There is no clinical reason to attend. According to AAMFT ethical standards, the therapist should FIRST consider:',
    options: [
      'Whether the therapist has time in their schedule.',
      'How attendance may affect boundaries, power dynamics, and risk of exploitation.',
      'Whether the client will bring in more family members.',
      'How to bill for the time.'
    ],
    correctIndex: 1,
    rationale: 'Multiple relationships are evaluated based on potential for harm, exploitation, and impaired judgment, not convenience.'
  },
  {
    id: 'q-ethics-4',
    domain: 'ethics',
    stem: 'A therapist receives a court order to release a couple’s treatment records. One partner objects and refuses to sign a release. The therapist’s BEST course of action is to:',
    options: [
      'Refuse to release any records regardless of the order.',
      'Explain the court order, seek legal consultation as needed, and release only the information required while attempting to protect both clients’ privacy.',
      'Destroy the records to avoid disclosure.',
      'Release only the objecting partner’s notes.'
    ],
    correctIndex: 1,
    rationale: 'Court orders generally must be followed. The therapist should seek consultation and release the minimum necessary information while protecting client welfare.'
  },
  {
    id: 'q-ethics-5',
    domain: 'ethics',
    stem: 'A supervisee tells the supervisor that they began telehealth sessions with a client in another state where they are not licensed. The supervisor’s FIRST ethical responsibility is to:',
    options: [
      'Ignore the issue because it is the supervisee’s license.',
      'Clarify legal requirements, direct the supervisee to cease practicing outside their jurisdiction, and develop a plan to transfer care as appropriate.',
      'Encourage the supervisee to get licensed later.',
      'Immediately report the supervisee to every possible board.'
    ],
    correctIndex: 1,
    rationale: 'Supervisors must ensure supervisees practice within legal and ethical boundaries, providing guidance to correct violations and protect clients.'
  },

  // Research & evaluation
  {
    id: 'q-res-1',
    domain: 'research',
    stem: 'A clinic wants to evaluate outcomes of a parenting group. The MOST appropriate first step is to:',
    options: [
      'Randomize clients to different groups.',
      'Select outcome measures that reflect clients’ goals and are feasible to administer.',
      'Hire an external researcher before collecting any data.',
      'Ask only for anecdotal feedback.'
    ],
    correctIndex: 1,
    rationale: 'Thoughtful outcome evaluation begins with selecting meaningful, feasible measures aligned with client goals and program aims.'
  },
  {
    id: 'q-res-2',
    domain: 'research',
    stem: 'In reading a research article, an MFT notes that the sample consisted mostly of middle-class White couples. The MOST relevant concern is about:',
    options: [
      'Construct validity.',
      'Internal validity.',
      'External validity and generalizability to diverse clients.',
      'Interrater reliability.'
    ],
    correctIndex: 2,
    rationale: 'A narrow, homogeneous sample limits external validity and the ability to generalize findings to other populations.'
  },
  {
    id: 'q-res-3',
    domain: 'research',
    stem: 'When collecting client outcome data, informed consent requires that clients are told:',
    options: [
      'That participation is mandatory.',
      'How their information will be used, stored, and de-identified when applicable.',
      'That they will receive financial compensation.',
      'That their therapist will share results on social media.'
    ],
    correctIndex: 1,
    rationale: 'Ethical research and program evaluation include clear information about use, storage, confidentiality, and voluntariness of data participation.'
  },
  {
    id: 'q-res-4',
    domain: 'research',
    stem: 'A therapist tracks session-by-session symptom scores and notices a sudden spike. The MOST appropriate clinical response is to:',
    options: [
      'Ignore the data if the client has not mentioned concerns.',
      'Discuss the change with the client and collaboratively reassess risk, stressors, and treatment plan.',
      'Terminate treatment immediately.',
      'Assume the measure is invalid and stop using it.'
    ],
    correctIndex: 1,
    rationale: 'Outcome data should be integrated into ongoing assessment and treatment planning, prompting collaborative discussion of significant changes.'
  },
  {
    id: 'q-res-5',
    domain: 'research',
    stem: 'A researcher wants to ensure that a new couples measure is consistent over time when there is no real change. The researcher is MOST concerned with:',
    options: [
      'Test–retest reliability.',
      'Content validity.',
      'Face validity.',
      'Internal consistency.'
    ],
    correctIndex: 0,
    rationale: 'Test–retest reliability refers to the stability of scores across time when the construct has not changed.'
  },

  // Additional mixed questions to reach ~55
  {
    id: 'q-sys-6',
    domain: 'systemic',
    stem: 'A therapist views a client’s “resistance” as information about the therapy relationship and context rather than a trait within the client. This perspective BEST reflects:',
    options: [
      'Linear causality.',
      'Systemic thinking.',
      'Behaviorism.',
      'Psychodynamic interpretation.'
    ],
    correctIndex: 1,
    rationale: 'Systemic thinking locates problems in interactional patterns and contexts rather than solely within individuals.'
  },
  {
    id: 'q-assess-6',
    domain: 'assessment',
    stem: 'During intake, a couple discloses that they occasionally slap each other during arguments but “it’s never serious.” The therapist’s FIRST response should be to:',
    options: [
      'Normalize the behavior as common conflict.',
      'Conduct a thorough safety and lethality assessment and discuss options for safety planning.',
      'Focus on communication skills only.',
      'Refer immediately without further assessment.'
    ],
    correctIndex: 1,
    rationale: 'Physical aggression requires immediate, thorough assessment of safety and risk, even when clients minimize it.'
  },
  {
    id: 'q-tx-6',
    domain: 'treatment',
    stem: 'A therapist and family develop goals together. To maintain an ethical, collaborative stance, the therapist should:',
    options: [
      'Impose goals based on the therapist’s theoretical orientation.',
      'Review and revise goals periodically with the family based on progress and changing needs.',
      'Avoid changing goals once established.',
      'Let the youngest child determine all goals.'
    ],
    correctIndex: 1,
    rationale: 'Treatment planning is an ongoing, collaborative process that should be revisited as circumstances change.'
  },
  {
    id: 'q-int-6',
    domain: 'intervention',
    stem: 'A therapist asks partners to slow down a recent argument, speak in the present tense, and respond directly to each other while the therapist coaches more vulnerable expression. This MOST closely reflects:',
    options: [
      'Narrative deconstruction.',
      'EFT-based enactment to access primary emotions.',
      'Behavioral activation.',
      'Strategic ordeal.'
    ],
    correctIndex: 1,
    rationale: 'This describes an EFT-style enactment aimed at accessing primary emotions and restructuring interactions.'
  },
  {
    id: 'q-ethics-6',
    domain: 'ethics',
    stem: 'A therapist wants to post de-identified clinical anecdotes on social media for marketing. To act ethically, the therapist should FIRST:',
    options: [
      'Ensure that no details, even changed ones, would allow a client or others to reasonably recognize themselves.',
      'Ask clients to like and share the posts.',
      'Share stories freely as long as names are changed.',
      'Use real client messages without permission.'
    ],
    correctIndex: 0,
    rationale: 'Even de-identified material can be recognizable. Ethics codes stress protecting confidentiality and avoiding using clients for marketing without fully informed consent.'
  },
  {
    id: 'q-res-6',
    domain: 'research',
    stem: 'A program evaluation shows that most clients improve, but a small group deteriorates. The MOST ethical response is to:',
    options: [
      'Exclude deteriorating clients from reports.',
      'Examine characteristics of those clients, adjust services, and consider additional safeguards.',
      'Stop offering services.',
      'Blame clients for not following recommendations.'
    ],
    correctIndex: 1,
    rationale: 'Outcome data should be used to improve services and address subgroups who may not be benefiting or who are harmed.'
  }
];

// Study guide content
const STUDY_GUIDE = {
  systemic: {
    summary:
      'Systemic and relational concepts focus on how patterns of interaction, context, and multigenerational processes shape presenting problems. Symptoms are viewed as meaningful responses within a relational system rather than traits inside individuals.',
    tags: [
      'circular causality',
      'homeostasis',
      'family structure',
      'boundaries',
      'subsystems',
      'triangles',
      'differentiation of self',
      'family life cycle',
      'attachment and bonding'
    ]
  },
  assessment: {
    summary:
      'Assessment explores safety, context, culture, strengths, and patterns of interaction. MFTs integrate individual concerns with relational dynamics, using tools such as genograms, structured interviews, and standardized measures when appropriate.',
    tags: [
      'safety & risk assessment',
      'intimate partner violence',
      'suicide & self-harm',
      'substance use',
      'genogram',
      'family structure mapping',
      'cultural humility',
      'diagnosis in context'
    ]
  },
  treatment: {
    summary:
      'Treatment planning is collaborative, systemic, and goal-focused. Plans translate client hopes into specific, observable interactional changes, while attending to safety, scope of practice, and coordination of care as needed.',
    tags: [
      'collaborative goal-setting',
      'measurable objectives',
      'relational goals',
      'levels of care',
      'relapse prevention',
      'termination planning',
      'interprofessional collaboration'
    ]
  },
  intervention: {
    summary:
      'Therapeutic interventions in MFT target patterns of interaction, emotional processes, and meaning-making. Interventions draw from multiple models (structural, strategic, EFT, narrative, solution-focused) and are adapted to culture and context.',
    tags: [
      'joining & alliance',
      'reframing',
      'enactments',
      'directives',
      'externalizing problems',
      'exception questions',
      'emotion coaching',
      'parenting interventions'
    ]
  },
  ethics: {
    summary:
      'Legal and ethical issues center on protecting clients from harm, honoring autonomy, and practicing within one’s competence and jurisdiction. MFTs follow the AAMFT Code of Ethics and relevant laws related to confidentiality, consent, mandated reporting, and duty to protect.',
    tags: [
      'AAMFT Code of Ethics',
      'confidentiality & limits',
      'mandated reporting',
      'Tarasoff & duty to protect',
      'HIPAA & records',
      'dual relationships',
      'supervision responsibilities',
      'technology & telehealth'
    ]
  },
  research: {
    summary:
      'Research and evaluation skills help MFTs be informed consumers of research and use outcome data to improve services. Understanding basic design, validity, reliability, and ethics of data collection is essential.',
    tags: [
      'evidence-based practice',
      'internal vs. external validity',
      'reliability types',
      'program evaluation',
      'informed consent for research',
      'using outcome measures',
      'cultural considerations in research'
    ]
  }
};

// --- Persistence helpers ---------------------------------------------------

const STORAGE_KEYS = {
  stats: 'mftExamStats',
  flashcards: 'mftFlashcardStatus'
};

function safeGetItem(key) {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetItem(key, value) {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // ignore
  }
}

function loadStats() {
  const raw = safeGetItem(STORAGE_KEYS.stats);
  if (!raw) {
    return {
      totalAnswered: 0,
      totalCorrect: 0,
      perDomain: {}
    };
  }
  try {
    const parsed = JSON.parse(raw);
    return {
      totalAnswered: parsed.totalAnswered || 0,
      totalCorrect: parsed.totalCorrect || 0,
      perDomain: parsed.perDomain || {}
    };
  } catch {
    return {
      totalAnswered: 0,
      totalCorrect: 0,
      perDomain: {}
    };
  }
}

function saveStats(stats) {
  safeSetItem(STORAGE_KEYS.stats, JSON.stringify(stats));
}

function updateStatsWithSession(sessionQuestions) {
  const stats = loadStats();
  let answered = 0;
  let correct = 0;

  for (const q of sessionQuestions) {
    if (typeof q.userAnswerIndex === 'number') {
      answered += 1;
      const isCorrect = q.userAnswerIndex === q.correctIndex;
      if (isCorrect) correct += 1;

      const domainStats = stats.perDomain[q.domain] || { answered: 0, correct: 0 };
      domainStats.answered += 1;
      if (isCorrect) domainStats.correct += 1;
      stats.perDomain[q.domain] = domainStats;
    }
  }

  stats.totalAnswered += answered;
  stats.totalCorrect += correct;
  saveStats(stats);

  return { answered, correct };
}

function loadFlashcardStatus() {
  const raw = safeGetItem(STORAGE_KEYS.flashcards);
  if (!raw) return {};
  try {
    const parsed = JSON.parse(raw);
    return parsed && typeof parsed === 'object' ? parsed : {};
  } catch {
    return {};
  }
}

function saveFlashcardStatus(status) {
  safeSetItem(STORAGE_KEYS.flashcards, JSON.stringify(status));
}

// --- Navigation ------------------------------------------------------------

function setupNavigation() {
  const navButtons = document.querySelectorAll('.nav-btn');
  const views = document.querySelectorAll('.view');

  function showView(viewId) {
    views.forEach(v => v.classList.remove('active'));
    document.getElementById(`view-${viewId}`).classList.add('active');
    navButtons.forEach(btn => btn.classList.toggle('active', btn.dataset.view === viewId));

    if (viewId === 'home') refreshDashboard();
  }

  navButtons.forEach(btn => {
    btn.addEventListener('click', () => showView(btn.dataset.view));
  });

  document.querySelectorAll('[data-view-target]').forEach(btn => {
    btn.addEventListener('click', () => {
      const target = btn.dataset.viewTarget;
      showView(target);
    });
  });
}

// --- Dashboard -------------------------------------------------------------

function refreshDashboard() {
  const stats = loadStats();
  const flashStatus = loadFlashcardStatus();

  const totalAnsweredEl = document.getElementById('stat-total-answered');
  const overallAccuracyEl = document.getElementById('stat-overall-accuracy');
  const cardsMasteredEl = document.getElementById('stat-cards-mastered');
  const domainListEl = document.getElementById('domain-progress-list');

  const totalAnswered = stats.totalAnswered || 0;
  const totalCorrect = stats.totalCorrect || 0;
  const overallPct = totalAnswered ? Math.round((totalCorrect / totalAnswered) * 100) : 0;

  totalAnsweredEl.textContent = totalAnswered;
  overallAccuracyEl.textContent = `${overallPct}%`;

  const masteredCount = Object.values(flashStatus).filter(v => v === 'gotIt').length;
  cardsMasteredEl.textContent = masteredCount;

  domainListEl.innerHTML = '';
  DOMAINS.forEach(domain => {
    const dStats = stats.perDomain[domain.key] || { answered: 0, correct: 0 };
    const pct = dStats.answered ? Math.round((dStats.correct / dStats.answered) * 100) : 0;

    const row = document.createElement('div');
    row.className = 'domain-row';
    row.innerHTML = `
      <div class="domain-label">${domain.label}</div>
      <div class="progress-bar-outer">
        <div class="progress-bar-inner" style="width: ${pct}%;"></div>
      </div>
      <div class="progress-text">${dStats.answered} Q · ${pct}% correct</div>
    `;
    domainListEl.appendChild(row);
  });
}

// --- Flashcards ------------------------------------------------------------

function setupFlashcards() {
  const filterEl = document.getElementById('flashcard-filter');
  const shuffleBtn = document.getElementById('flashcard-shuffle');
  const prevBtn = document.getElementById('flashcard-prev');
  const nextBtn = document.getElementById('flashcard-next');
  const flipBtn = document.getElementById('flashcard-flip');
  const gotItBtn = document.getElementById('flashcard-got-it');
  const reviewBtn = document.getElementById('flashcard-review');
  const statusLabel = document.getElementById('flashcard-status-label');

  const frontEl = document.getElementById('flashcard-front');
  const backEl = document.getElementById('flashcard-back');
  const cardEl = document.getElementById('flashcard');

  let currentIndex = 0;
  let currentSide = 'front';
  let currentList = [];
  let flashStatus = loadFlashcardStatus();

  const categories = Array.from(new Set(FLASHCARDS.map(c => c.category)));
  filterEl.innerHTML = '<option value="all">All categories</option>' +
    categories.map(cat => `<option value="${cat}">${cat}</option>`).join('');

  function buildList() {
    const selected = filterEl.value;
    currentList = FLASHCARDS.filter(fc => selected === 'all' || fc.category === selected);
    if (currentList.length === 0) {
      frontEl.textContent = 'No cards in this category.';
      backEl.textContent = '';
      statusLabel.textContent = '';
      return;
    }
    currentIndex = 0;
    currentSide = 'front';
    renderCard();
  }

  function renderCard() {
    const card = currentList[currentIndex];
    if (!card) return;

    frontEl.textContent = card.front;
    backEl.textContent = card.back;

    cardEl.classList.remove('show-back');
    currentSide = 'front';

    const status = flashStatus[card.id];
    if (status === 'gotIt') {
      statusLabel.textContent = 'Marked as: Got it';
    } else if (status === 'review') {
      statusLabel.textContent = 'Marked as: Review again';
    } else {
      statusLabel.textContent = '';
    }
  }

  function shuffleCards() {
    for (let i = currentList.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [currentList[i], currentList[j]] = [currentList[j], currentList[i]];
    }
    currentIndex = 0;
    renderCard();
  }

  filterEl.addEventListener('change', buildList);
  shuffleBtn.addEventListener('click', () => {
    if (currentList.length > 0) shuffleCards();
  });

  prevBtn.addEventListener('click', () => {
    if (currentList.length === 0) return;
    currentIndex = (currentIndex - 1 + currentList.length) % currentList.length;
    renderCard();
  });

  nextBtn.addEventListener('click', () => {
    if (currentList.length === 0) return;
    currentIndex = (currentIndex + 1) % currentList.length;
    renderCard();
  });

  flipBtn.addEventListener('click', () => {
    if (currentList.length === 0) return;
    currentSide = currentSide === 'front' ? 'back' : 'front';
    cardEl.classList.toggle('show-back');
  });

  cardEl.addEventListener('click', () => {
    flipBtn.click();
  });

  gotItBtn.addEventListener('click', () => {
    const card = currentList[currentIndex];
    if (!card) return;
    flashStatus[card.id] = 'gotIt';
    saveFlashcardStatus(flashStatus);
    statusLabel.textContent = 'Marked as: Got it';
    refreshDashboard();
  });

  reviewBtn.addEventListener('click', () => {
    const card = currentList[currentIndex];
    if (!card) return;
    flashStatus[card.id] = 'review';
    saveFlashcardStatus(flashStatus);
    statusLabel.textContent = 'Marked as: Review again';
    refreshDashboard();
  });

  buildList();
}

// --- Practice Quiz ---------------------------------------------------------

function setupQuiz() {
  const domainSelect = document.getElementById('quiz-domain');
  const countSelect = document.getElementById('quiz-count');
  const startBtn = document.getElementById('quiz-start');
  const setupCard = document.getElementById('quiz-setup');
  const sessionCard = document.getElementById('quiz-session');
  const summaryCard = document.getElementById('quiz-summary');

  const progressEl = document.getElementById('quiz-progress');
  const domainLabelEl = document.getElementById('quiz-domain-label');
  const questionTextEl = document.getElementById('quiz-question-text');
  const optionsEl = document.getElementById('quiz-options');
  const feedbackEl = document.getElementById('quiz-feedback');

  const prevBtn = document.getElementById('quiz-prev');
  const nextBtn = document.getElementById('quiz-next');
  const endBtn = document.getElementById('quiz-end');

  domainSelect.innerHTML = '<option value="mixed">All domains (mixed)</option>' +
    DOMAINS.map(d => `<option value="${d.key}">${d.label}</option>`).join('');

  let sessionQuestions = [];
  let currentIndex = 0;

  function startQuiz() {
    const domainKey = domainSelect.value;
    const countVal = countSelect.value;

    let pool = QUESTIONS;
    if (domainKey !== 'mixed') {
      pool = QUESTIONS.filter(q => q.domain === domainKey);
    }

    // Shuffle copy
    const shuffled = [...pool].sort(() => Math.random() - 0.5);
    let sliceCount = countVal === 'all' ? shuffled.length : Math.min(parseInt(countVal, 10), shuffled.length);

    sessionQuestions = shuffled.slice(0, sliceCount).map(q => ({ ...q }));
    currentIndex = 0;

    if (sessionQuestions.length === 0) {
      alert('No questions available for this domain.');
      return;
    }

    setupCard.classList.add('hidden');
    summaryCard.classList.add('hidden');
    sessionCard.classList.remove('hidden');

    renderQuestion();
  }

  function renderQuestion() {
    const q = sessionQuestions[currentIndex];
    if (!q) return;

    progressEl.textContent = `Question ${currentIndex + 1} of ${sessionQuestions.length}`;
    const domain = DOMAINS.find(d => d.key === q.domain);
    domainLabelEl.textContent = domain ? domain.label : '';
    questionTextEl.textContent = q.stem;

    optionsEl.innerHTML = '';
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt;

      if (typeof q.userAnswerIndex === 'number') {
        if (idx === q.correctIndex) btn.classList.add('correct');
        if (idx === q.userAnswerIndex) btn.classList.add('chosen');
        if (idx === q.userAnswerIndex && idx !== q.correctIndex) {
          btn.classList.add('incorrect');
        }
      }

      btn.addEventListener('click', () => handleAnswer(idx));
      const li = document.createElement('li');
      li.appendChild(btn);
      optionsEl.appendChild(li);
    });

    if (typeof q.userAnswerIndex === 'number') {
      const isCorrect = q.userAnswerIndex === q.correctIndex;
      feedbackEl.textContent = (isCorrect ? 'Correct. ' : 'Incorrect. ') + q.rationale;
      feedbackEl.className = 'quiz-feedback ' + (isCorrect ? 'correct' : 'incorrect');
    } else {
      feedbackEl.textContent = '';
      feedbackEl.className = 'quiz-feedback';
    }

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === sessionQuestions.length - 1;
  }

  function handleAnswer(idx) {
    const q = sessionQuestions[currentIndex];
    if (!q) return;

    q.userAnswerIndex = idx;
    renderQuestion();
  }

  function endQuiz() {
    // Update cumulative stats
    const { answered, correct } = updateStatsWithSession(sessionQuestions);
    refreshDashboard();

    // Build summary
    const domainMap = {};
    for (const q of sessionQuestions) {
      if (typeof q.userAnswerIndex !== 'number') continue;
      const d = domainMap[q.domain] || { answered: 0, correct: 0 };
      d.answered += 1;
      if (q.userAnswerIndex === q.correctIndex) d.correct += 1;
      domainMap[q.domain] = d;
    }

    const overallPct = answered ? Math.round((correct / answered) * 100) : 0;

    let html = `<h3>Quiz Summary</h3>
      <p>You answered ${correct} out of ${answered} questions correctly (${overallPct}%).</p>
      <h4>By Domain</h4>
      <ul>`;

    DOMAINS.forEach(d => {
      const ds = domainMap[d.key];
      if (!ds) return;
      const pct = ds.answered ? Math.round((ds.correct / ds.answered) * 100) : 0;
      html += `<li><strong>${d.label}:</strong> ${ds.correct}/${ds.answered} correct (${pct}%)</li>`;
    });

    html += '</ul>';

    summaryCard.innerHTML = html;
    summaryCard.classList.remove('hidden');
    sessionCard.classList.add('hidden');
    setupCard.classList.remove('hidden');
  }

  startBtn.addEventListener('click', startQuiz);
  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderQuestion();
    }
  });
  nextBtn.addEventListener('click', () => {
    if (currentIndex < sessionQuestions.length - 1) {
      currentIndex += 1;
      renderQuestion();
    }
  });
  endBtn.addEventListener('click', () => {
    if (sessionQuestions.length === 0) return;
    endQuiz();
  });
}

// --- Mock Exam -------------------------------------------------------------

function setupMockExam() {
  const lengthSelect = document.getElementById('mock-length');
  const timeSelect = document.getElementById('mock-time');
  const startBtn = document.getElementById('mock-start');

  const setupCard = document.getElementById('mock-setup');
  const sessionCard = document.getElementById('mock-session');
  const summaryCard = document.getElementById('mock-summary');

  const progressEl = document.getElementById('mock-progress');
  const domainLabelEl = document.getElementById('mock-domain-label');
  const timerEl = document.getElementById('mock-timer');
  const questionTextEl = document.getElementById('mock-question-text');
  const optionsEl = document.getElementById('mock-options');

  const prevBtn = document.getElementById('mock-prev');
  const nextBtn = document.getElementById('mock-next');
  const flagBtn = document.getElementById('mock-flag');
  const submitBtn = document.getElementById('mock-submit');
  const flagNote = document.getElementById('mock-flag-note');

  let sessionQuestions = [];
  let currentIndex = 0;
  let remainingSeconds = 0;
  let timerId = null;

  function startTimer() {
    if (timerId) clearInterval(timerId);
    updateTimerDisplay();
    timerId = setInterval(() => {
      remainingSeconds -= 1;
      if (remainingSeconds <= 0) {
        remainingSeconds = 0;
        clearInterval(timerId);
        timerId = null;
        submitExam(true);
      }
      updateTimerDisplay();
    }, 1000);
  }

  function updateTimerDisplay() {
    const minutes = Math.floor(remainingSeconds / 60);
    const seconds = remainingSeconds % 60;
    timerEl.textContent = `${minutes.toString().padStart(2, '0')}:${seconds
      .toString()
      .padStart(2, '0')}`;

    const total = parseInt(timeSelect.value, 10) * 60;
    const ratio = total ? remainingSeconds / total : 1;
    if (ratio <= 0.1) {
      timerEl.classList.add('low');
    } else {
      timerEl.classList.remove('low');
    }
  }

  function startExam() {
    const length = parseInt(lengthSelect.value, 10);
    const minutes = parseInt(timeSelect.value, 10);
    let pool = [...QUESTIONS];

    // Ensure variety by shuffling
    pool.sort(() => Math.random() - 0.5);
    const sliceCount = Math.min(length, pool.length);
    sessionQuestions = pool.slice(0, sliceCount).map(q => ({ ...q, flagged: false }));
    currentIndex = 0;

    if (sessionQuestions.length === 0) {
      alert('No questions available.');
      return;
    }

    remainingSeconds = minutes * 60;
    startTimer();

    setupCard.classList.add('hidden');
    summaryCard.classList.add('hidden');
    sessionCard.classList.remove('hidden');

    renderQuestion();
  }

  function renderQuestion() {
    const q = sessionQuestions[currentIndex];
    if (!q) return;

    progressEl.textContent = `Question ${currentIndex + 1} of ${sessionQuestions.length}`;
    const domain = DOMAINS.find(d => d.key === q.domain);
    domainLabelEl.textContent = domain ? domain.label : '';
    questionTextEl.textContent = q.stem;

    optionsEl.innerHTML = '';
    q.options.forEach((opt, idx) => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = opt;

      if (idx === q.userAnswerIndex) {
        btn.classList.add('chosen');
      }

      btn.addEventListener('click', () => {
        q.userAnswerIndex = idx;
        renderQuestion();
      });

      const li = document.createElement('li');
      li.appendChild(btn);
      optionsEl.appendChild(li);
    });

    flagNote.classList.toggle('hidden', !q.flagged);

    prevBtn.disabled = currentIndex === 0;
    nextBtn.disabled = currentIndex === sessionQuestions.length - 1;
  }

  function submitExam(fromTimeout = false) {
    if (timerId) {
      clearInterval(timerId);
      timerId = null;
    }

    // Optional: remind about flagged items if not timeout
    if (!fromTimeout) {
      const flaggedUnanswered = sessionQuestions.filter(
        q => q.flagged && typeof q.userAnswerIndex !== 'number'
      );
      if (flaggedUnanswered.length > 0) {
        const proceed = window.confirm(
          'You have flagged questions without answers. Submit exam anyway?'
        );
        if (!proceed) {
          startTimer();
          return;
        }
      }
    }

    const { answered, correct } = updateStatsWithSession(sessionQuestions);
    refreshDashboard();

    const domainMap = {};
    let missedList = '';
    sessionQuestions.forEach((q, idx) => {
      if (typeof q.userAnswerIndex === 'number') {
        const d = domainMap[q.domain] || { answered: 0, correct: 0 };
        d.answered += 1;
        if (q.userAnswerIndex === q.correctIndex) d.correct += 1;
        domainMap[q.domain] = d;
      }

      if (
        typeof q.userAnswerIndex === 'number' &&
        q.userAnswerIndex !== q.correctIndex
      ) {
        missedList += `<li><strong>Q${idx + 1} (${(DOMAINS.find(d => d.key === q.domain) || {}).label || ''})</strong><br>${q.stem}<br><em>Correct answer:</em> ${q.options[q.correctIndex]}<br><em>Rationale:</em> ${q.rationale}</li>`;
      }
    });

    const overallPct = answered ? Math.round((correct / answered) * 100) : 0;

    let html = `<h3>Mock Exam Summary</h3>
      <p>You answered ${correct} out of ${answered} questions correctly (${overallPct}%).</p>
      <h4>By Domain</h4>
      <ul>`;

    DOMAINS.forEach(d => {
      const ds = domainMap[d.key];
      if (!ds) return;
      const pct = ds.answered ? Math.round((ds.correct / ds.answered) * 100) : 0;
      html += `<li><strong>${d.label}:</strong> ${ds.correct}/${ds.answered} correct (${pct}%)</li>`;
    });

    html += '</ul>';

    if (missedList) {
      html += '<h4>Missed Questions</h4><ul>' + missedList + '</ul>';
    }

    summaryCard.innerHTML = html;
    summaryCard.classList.remove('hidden');
    sessionCard.classList.add('hidden');
    setupCard.classList.remove('hidden');
  }

  startBtn.addEventListener('click', startExam);

  prevBtn.addEventListener('click', () => {
    if (currentIndex > 0) {
      currentIndex -= 1;
      renderQuestion();
    }
  });

  nextBtn.addEventListener('click', () => {
    if (currentIndex < sessionQuestions.length - 1) {
      currentIndex += 1;
      renderQuestion();
    }
  });

  flagBtn.addEventListener('click', () => {
    const q = sessionQuestions[currentIndex];
    if (!q) return;
    q.flagged = !q.flagged;
    renderQuestion();
  });

  submitBtn.addEventListener('click', () => submitExam(false));
}

// --- Study Guide -----------------------------------------------------------

function setupStudyGuide() {
  const container = document.getElementById('study-guide');
  container.innerHTML = '';

  DOMAINS.forEach(domain => {
    const content = STUDY_GUIDE[domain.key];
    if (!content) return;

    const section = document.createElement('div');
    section.className = 'study-section';

    const header = document.createElement('div');
    header.className = 'study-header';

    const title = document.createElement('h3');
    title.className = 'study-title';
    title.textContent = domain.label;

    const toggle = document.createElement('button');
    toggle.className = 'study-toggle';
    toggle.textContent = '+';

    const body = document.createElement('div');
    body.className = 'study-body hidden';
    body.innerHTML = `<p>${content.summary}</p>`;

    const ul = document.createElement('ul');
    ul.className = 'tag-list';
    content.tags.forEach(tag => {
      const li = document.createElement('li');
      li.className = 'tag';
      li.textContent = tag;
      ul.appendChild(li);
    });
    body.appendChild(ul);

    toggle.addEventListener('click', () => {
      const isHidden = body.classList.contains('hidden');
      body.classList.toggle('hidden');
      toggle.textContent = isHidden ? '–' : '+';
    });

    header.appendChild(title);
    header.appendChild(toggle);
    section.appendChild(header);
    section.appendChild(body);
    container.appendChild(section);
  });
}

// --- Init ------------------------------------------------------------------

document.addEventListener('DOMContentLoaded', () => {
  setupNavigation();
  setupFlashcards();
  setupQuiz();
  setupMockExam();
  setupStudyGuide();
  refreshDashboard();
});
