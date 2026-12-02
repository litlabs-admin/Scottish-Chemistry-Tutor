// Central place for site copy/business facts, sourced from the client's brief docs.
// Editing copy should mean editing this file, not hunting through components.

export const business = {
  name: "Scottish Chemistry Tutor",
  legalName: "Scotland Chemistry Tutor",
  tutorName: "Lisa McCulloch",
  tagline: "Expert support for National 5, Higher and Advanced Higher Chemistry.",
  /**
   * Confirmed by the client. Surfaces in: Footer, CTA band, homepage FAQ,
   * contact rail, the contact-page mailto, the enquiry success state, the
   * enquiry error state and the privacy policy — all driven off this one value.
   */
  email: "lisa@scottishchemistrytutor.co.uk",
  /**
   * Hourly rates for new enquiries. National 5, Higher and Advanced Higher all
   * share `priceWeekly`; project support is priced separately. Every price on
   * the site — page copy, cards, FAQs, meta descriptions — reads from these two
   * values, so a rate change is a two-line edit here.
   */
  priceWeekly: "£50",
  priceProjectSupport: "£60",
} as const;

export const socialLinks = [
  { label: "Facebook", platform: "facebook", href: "https://www.facebook.com/share/1BaK153Bbz" },
  { label: "Instagram", platform: "instagram", href: "https://www.instagram.com/scottishchemistrytutor" },
] as const;

/**
 * Every route on the site. Referenced everywhere rather than written inline, so
 * renaming a URL is a one-line change here.
 */
export const routes = {
  home: "/",
  about: "/about",
  tutoring: "/chemistry-tutoring",
  pricing: "/pricing",
  contact: "/contact",
  privacy: "/privacy",
} as const;

/**
 * The nav lists pages and only pages. Testimonials, FAQs and "How lessons work"
 * used to sit here as on-page anchors, which made five sections look like five
 * destinations; they are sections of the pages below and are reached from the
 * footer's Explore column instead.
 */
export const navLinks = [
  { label: "Home", href: routes.home },
  { label: "About", href: routes.about },
  { label: "Chemistry Tutoring", href: routes.tutoring },
  { label: "Pricing", href: routes.pricing },
  { label: "Contact", href: routes.contact },
] as const;

/**
 * The header/footer enquire button, deliberately separate from `hero.primaryCta`.
 * Both used to render the hero's copy, so editing the hero button silently
 * retitled the chrome. The chrome wants the shorter label.
 */
export const enquireCta = { label: "Enquire", href: routes.contact } as const;

/** Per-page <title>/description. Kept here so copy edits stay in one file. */
export const meta = {
  home: {
    title: "Scottish Chemistry Tutor | Online National 5, Higher & Advanced Higher Chemistry",
    description:
      "Specialist online 1:1 Chemistry tutoring for Scottish pupils. Taught by a Chemistry teacher with 12 years' classroom experience and Qualifications Scotland marking experience.",
  },
  about: {
    title: "About Lisa | Scottish Chemistry Tutor",
    description:
      "Chemistry teacher, tutor and Qualifications Scotland marker. First Class Honours from the University of Glasgow, PGDE, a Master's in Education, 12 years teaching and 13 years tutoring National 5, Higher and Advanced Higher Chemistry.",
  },
  tutoring: {
    title: "Chemistry Tutoring | National 5, Higher & Advanced Higher | Online 1:1",
    description:
      `Online 1:1 Chemistry tutoring for Scottish pupils. National 5, Higher and Advanced Higher, plus Advanced Higher project support. ${business.priceWeekly}/hour. Get in touch to ask about availability.`,
  },
  pricing: {
    title: "Pricing | Online Chemistry Tutoring in Scotland | Scottish Chemistry Tutor",
    description: `National 5, Higher and Advanced Higher Chemistry lessons are ${business.priceWeekly}/hour, and Advanced Higher project support is ${business.priceProjectSupport}/hour. Online 1:1, paid after each lesson, nothing upfront.`,
  },
  contact: {
    title: "Contact | Scottish Chemistry Tutor",
    description:
      "Enquire about online Chemistry tutoring for National 5, Higher and Advanced Higher. Tell me the pupil's level and preferred lesson times and I'll come back to you.",
  },
  privacy: {
    title: "Privacy Policy | Scottish Chemistry Tutor",
    description:
      "How Scottish Chemistry Tutor collects, uses and stores the information you send through the enquiry form.",
  },
} as const;

/**
 * Footer "Explore" column: the deep sections of Chemistry Tutoring and About
 * that used to be top-level nav items. These anchors land on Chemistry Tutoring
 * sections that arrive with the full page; until then they resolve to the top of
 * that page, which is the correct destination anyway.
 */
export const footerExplore = [
  { label: "How lessons work", href: `${routes.tutoring}#how-lessons-work` },
  { label: "Advanced Higher project support", href: `${routes.tutoring}#project-support` },
  { label: "Lesson rates by level", href: `${routes.pricing}#rates` },
  { label: "FAQs", href: `${routes.tutoring}#faqs` },
  { label: "Reviews", href: `${routes.about}#testimonials` },
] as const;

export const hero = {
  eyebrow: "Specialist online Chemistry tuition, Scotland-wide",
  title: [
    "Chemistry, taught by someone who",
    "knows exactly how it's marked.",
  ],
  highlight: "how it's marked",
  subtitle:
    "Specialist online 1:1 tutoring for Scottish pupils studying National 5, Higher and Advanced Higher Chemistry, taught by a Chemistry teacher with twelve years in the classroom and experience marking for Qualifications Scotland (formerly known as SQA).",
  primaryCta: { label: "Enquire about lessons", href: routes.contact },
  // TODO round 2: → `${routes.tutoring}#how-lessons-work` once that section exists.
  // Left on the homepage anchor deliberately: re-pointing it now would trade a
  // working scroll-to-section for a landing on a stub page.
  secondaryCta: { label: "See how lessons work", href: "/#how-lessons-work" },
  riskLine: "Not sure if tutoring is the right fit? I'm happy to answer any questions before you decide.",
  microLine: `Online 1:1 · 1-hour lessons · ${business.priceWeekly}/hour · National 5, Higher & Advanced Higher`,
} as const;

export const credibilityStrip = [
  { stat: "12 years", label: "teaching Chemistry in Scottish schools" },
  { stat: "13 years", label: "tutoring one-to-one and in small groups" },
  { stat: "First Class Honours", label: "Chemistry, University of Glasgow" },
  { stat: "Qualifications Scotland", label: "marking experience" },
] as const;

/**
 * The two stat widgets that sit inside the hero photo mosaic. Copy is drawn
 * from the same source facts as everything else; the pull-quote is the pupil
 * line from the featured testimonial.
 */
export const heroMosaic = {
  stat: {
    headline: "12 years teaching Chemistry in Scottish classrooms",
    caption: "…and marking for Qualifications Scotland",
  },
  quote: {
    text: "I couldn't have done it without her, that's a fact.",
    attribution: "Advanced Higher Chemistry pupil",
  },
} as const;

export const problem = {
  heading: "Most pupils don't fail Chemistry because they don't understand it.",

  /**
   * Was two paragraphs. The first was already a list of three failure modes, so
   * it is carried by `gaps` below, one mode per card, and only the second
   * survives as prose. The single deletion is "and it's where tutoring makes the
   * biggest difference", which the kicker says better.
   */
  body: "That gap, between understanding chemistry and answering a Qualifications Scotland question about chemistry, is where most marks are lost. It's also the part that's hardest to fix alone, because it needs someone who knows precisely what a marker is looking for.",

  /**
   * The front of each card states the failure, lifted from the original first
   * paragraph. The answer is revealed on hover and is drawn from copy that
   * already appears elsewhere on the page, so this section promises nothing the
   * rest of the site doesn't go on to say in full.
   */
  gaps: [
    {
      icon: "question",
      kicker: "Reading the question",
      title: "They can't work out what the question is actually asking.",
      answer:
        "We take the topic straight into exam-style questions, so the pupil practises the thing they'll actually be assessed on rather than a tidier version of it.",
    },
    {
      icon: "wording",
      kicker: "Writing the answer",
      title: "They know the reaction, but not the wording.",
      answer:
        "I've marked for Qualifications Scotland. Once you've marked hundreds of scripts, you stop guessing what an examiner wants and start knowing.",
    },
    {
      icon: "confidence",
      kicker: "Losing confidence",
      title: "A subject they used to be fine at starts to feel like one they're bad at.",
      answer:
        "What matters most to me is that pupils feel able to ask the question they think is stupid. Confidence comes first; the marks follow it.",
    },
  ],

  kicker: "That's the gap my lessons are built to close.",
} as const;

/**
 * `accent` picks one of the four background families in globals.css. Colour is
 * decorative here: it separates the cards at a glance and carries no meaning,
 * so nothing is lost if a reader can't distinguish them.
 */
export const levels = [
  {
    name: "National 5 Chemistry",
    meta: "Qualifications Scotland course · 1-hour lessons",
    description:
      "Building solid foundations in the concepts that everything after this depends on. Ideal for pupils who want to go into Higher feeling steady rather than scrambling.",
    icon: "flask",
    accent: "sky",
  },
  {
    name: "Higher Chemistry",
    meta: "Qualifications Scotland course · 1-hour lessons",
    description:
      "The step up that catches most pupils out. Focused on applying knowledge to unfamiliar contexts, structuring written answers and getting comfortable with Qualifications Scotland-style questions.",
    icon: "cap",
    accent: "mint",
  },
  {
    name: "Advanced Higher Chemistry",
    meta: "Qualifications Scotland course · course + project support",
    description:
      "Deeper theory, more demanding calculations, and the project. Support across the course and, separately, for the project itself.",
    icon: "award",
    accent: "peach",
  },
  {
    name: "BGE Science",
    meta: "Pre-National 5 · subject to availability",
    description:
      "Support for younger pupils building confidence in the basics before National 5. Availability depends on the pupil's needs and my current timetable.",
    icon: "sparkles",
    accent: "cream",
  },
] as const;

export const levelsCta = {
  label: "Explore Chemistry tutoring →",
  href: `${routes.tutoring}#levels`,
} as const;

export const services = [
  {
    name: "Weekly Chemistry tutoring",
    price: `${business.priceWeekly}/hour`,
    description:
      "Regular 1:1 lessons across National 5, Higher and Advanced Higher. Consistent support that builds understanding, confidence and exam technique over the course of the year.",
    tags: ["Online 1:1", "Usually 1 hour"],
    icon: "flask",
    cta: { label: "See what's covered →", href: `${routes.tutoring}#levels` },
  },
  {
    name: "Advanced Higher project support",
    price: `${business.priceProjectSupport}/hour`,
    description:
      "Guidance and feedback at any stage of the project, from choosing an area of investigation to interpreting results, handling uncertainties and strengthening the written report.",
    tags: ["Online 1:1", "Usually 1 hour"],
    note: "Guidance and feedback. The work stays the pupil's own.",
    icon: "award",
    cta: { label: "How project support works →", href: `${routes.tutoring}#project-support` },
  },
  {
    name: "Revision and exam preparation",
    price: "By arrangement",
    description:
      "Shorter, focused support closer to prelims and final exams, aimed squarely at technique when it counts most.",
    tags: ["Subject to availability"],
    icon: "sparkles",
    cta: { label: "Enquire about availability →", href: routes.contact },
  },
] as const;

/**
 * Was five sequential steps rendered as a numbered timeline. The section is now
 * a three-item accordion paired with a swapping illustration, so the five
 * collapsed to three without losing anything: steps 2+3 (build it, then use it
 * on SQA questions) became one item, as did steps 4+5 (saved to Drive, plus
 * practice between sessions). Each `id` keys the illustration panel that
 * accompanies it in `LessonPanels.tsx`.
 */
export const howLessonsWork = {
  heading: "What actually happens in an hour.",
  intro:
    "No two lessons look the same, because no two pupils arrive with the same problem. The structure, though, is consistent.",
  items: [
    {
      id: "agenda",
      title: "We start with what's on your mind",
      body: "A topic that didn't land in class, a homework question, an upcoming assessment, a past paper that went badly. The pupil sets the agenda; I make sure we cover what matters.",
    },
    {
      id: "build",
      title: "We build the understanding, then apply it",
      body: "I create notes and resources live during the lesson: explanations, worked examples, diagrams and key definitions, all shaped around the way that pupil is thinking about the topic, then take it straight into exam-style Qualifications Scotland questions.",
    },
    {
      id: "keep",
      title: "Everything is saved, and it compounds",
      body: "Lesson notes are saved as PDFs and uploaded to the pupil's own Google Drive folder, so by exam season they have a revision resource built entirely around their own gaps. Where extra practice would consolidate a topic, I set targeted questions and give feedback.",
    },
  ],
  cta: { label: "Enquire about lessons", href: routes.contact },
} as const;

export const aboutPreview = {
  credential: { name: "Lisa", headline: "First Class Honours", caption: "Chemistry, University of Glasgow" },
  heading: "Hello, I'm Lisa.",
  paragraph:
    "I graduated from the University of Glasgow with a First Class Honours degree in Chemistry, then completed my PGDE in secondary teaching. Since then I've spent twelve years teaching Chemistry in schools and thirteen years tutoring pupils one-to-one and in small groups. I've also marked for Qualifications Scotland, which shapes how I teach more than anything else on my CV, because once you've marked hundreds of scripts, you stop guessing what an examiner wants and start knowing.",
  paragraph2:
    "What I care about most is that pupils feel able to ask the question they think is stupid. Confidence comes first; the marks follow it.",
  cta: { label: "More about my background and approach →", href: routes.about },
} as const;

export const testimonialsHeading = "What pupils and parents say." as const;

export const featuredTestimonial = {
  quote:
    "We had a relatively short and intense period of tutoring with Lisa, from early March to mid May. She had great rapport with my son, and worked with him to focus on the 'biggest bang for buck' areas, given the short timeframe. As a result, my son got a B band 3 and this has helped him secure a place at his first choice University studying Genetics.",
  pupilLine: "I couldn't have done it without her, that's a fact.",
  attribution: "Parent of Advanced Higher Chemistry pupil",
} as const;

/**
 * Drawn from the five 5★ First Tutors reviews and the parent/pupil messages in
 * the client's testimonials brief. Attributions follow the brief's stated
 * preference for anonymous-but-specific role labels; where a source review
 * doesn't name the level, the label stays general rather than guessing one.
 */
export const supportingTestimonials: {
  quote: string;
  attribution: string;
  type: "parent" | "pupil";
}[] = [
  {
    quote:
      "Her confidence has grown significantly after only a couple of sessions. My daughter is easily able to take on board and understand both the subject and, importantly, SQA requirements for Higher Chemistry due to the excellent way Lisa approaches each session.",
    attribution: "Parent of Higher Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "She is an excellent tutor and follows up after each session with areas of focus. My children are less anxious and feel more in control, having gained a better understanding of the topics.",
    attribution: "Parent of Higher Chemistry pupils",
    type: "parent",
  },
  {
    quote:
      "Exceptional tutor. Improved not only our daughter's knowledge in chemistry but also her confidence. Very understanding and explains the topics well, excellent notes and overall delivers an outstanding tutor service.",
    attribution: "Parent of a Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "Lisa has a wonderful approach to tutoring, putting my daughter at ease and doing everything she can to get her back on track with her learning. She consistently tailors her lessons to her pupil's needs and is flexible and considerate around the timings of school practice exams.",
    attribution: "Parent of a Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "You really made me understand everything whilst making it enjoyable to learn. So grateful I had you as my tutor, and I will definitely be recommending you to anyone struggling with chemistry.",
    attribution: "Chemistry pupil",
    type: "pupil",
  },
];

/**
 * Every testimonial in the client's brief (`6.Testimonials.pdf`): the five
 * First Tutors reviews, the parent messages, and the pupil messages. The About
 * page renders this array in full; the homepage shows the curated subset above.
 *
 * Pupil first names in the source (Rory, Musab, Kyla, Zak, Marcie, Haris,
 * Nicole, Eva, Evie, Kirsty, Thea, Gregor, Rebecca) are stripped and rewritten
 * to he/she, per the brief's stated preference for anonymous-but-specific role
 * labels.
 *
 * PUBLICATION: cleared by the site owner on 2026-08-06 for all of the above,
 * including the private email and WhatsApp messages. An earlier revision held
 * these back pending consent checks; that decision has been taken and the hold
 * is lifted. The five First Tutors reviews are credited in the section eyebrow
 * ("Rated 5 out of 5 on First Tutors") rather than left unsourced.
 *
 * One rule survives the clearance: DO NOT GUESS a pupil's level. Several
 * sources never state one, so those stay labelled generically. The specific
 * labels are only persuasive if they're true.
 *
 * Kept as its own array rather than an extension of `supportingTestimonials`.
 * One array serving both, with the homepage slicing the first five, would mean
 * reordering this list silently reorders the homepage carousel.
 */
export type Testimonial = {
  quote: string;
  attribution: string;
  type: "parent" | "pupil";
  pullLine?: string;
};

export const allTestimonials: Testimonial[] = [
  // ---- Parents: the five First Tutors reviews ----
  {
    quote:
      "We engaged Lisa as a Chemistry tutor for our son who was studying Advanced Higher. His prelim result was a D, and a place at his first choice university was contingent on him getting a B grade. I had reservations about the sessions being over video link, but those were unfounded. My son loved the tutoring sessions with Lisa. She was reliable, and had great communications with me over arrangements. She made a significant impact on my son's knowledge, confidence, and his ability to answer questions in an exam setting. As a result, my son got a B band 3.",
    pullLine: "I couldn't have done it without her, that's a fact.",
    attribution: "Parent of Advanced Higher Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "My daughter is absolutely delighted with the support Lisa has given her so far. Her confidence has grown significantly after only a couple of sessions. My daughter is easily able to take on board and understand both the subject and, importantly, SQA requirements for Higher Chemistry due to the excellent way Lisa approaches each session.",
    attribution: "Parent of Higher Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "She is an excellent tutor and follows up after each session with areas of focus. My children are less anxious and feel more in control, having gained a better understanding of the topics. I wouldn't hesitate to recommend Lisa.",
    attribution: "Parent of Higher Chemistry pupils",
    type: "parent",
  },
  {
    quote:
      "Exceptional tutor. Improved not only our daughter's knowledge in chemistry but also her confidence. Very understanding and explains the topics well, excellent notes and overall delivers an outstanding tutor service.",
    attribution: "Parent of a Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "Lisa has a wonderful approach to tutoring, putting my daughter at ease and doing everything she can to get her back on track with her learning. She consistently tailors her lessons to her pupil's needs and is flexible and considerate around the timings of school practice exams. Whatever results day holds, I know Lisa has done everything she can to secure success.",
    attribution: "Parent of a Chemistry pupil",
    type: "parent",
  },

  // ---- Parents: messages sent directly to Lisa ----
  {
    quote:
      "When you think of where she started back in January, honestly I cannot thank you enough. You brought her interest and confidence back again. I know she loved doing the chemistry past papers, which was amazing, and honestly it's been working with yourself that brought that love of the subject back.",
    attribution: "Parent of a Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "He really appreciated all of your help, as did I. I don't know how you do it, motivating and teaching teenagers, but thank you for keeping going.",
    attribution: "Parent of a Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "He achieved a B in his Advanced Higher. He struggled with chemistry, so you really helped him get this grade.",
    attribution: "Parent of Advanced Higher Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "He struggled the most with Chemistry and was far behind, but with your excellent tutoring he managed a B.",
    // The source only adds "even though he only got a B in Higher", which implies
    // but never states the level of the B being celebrated. Kept generic.
    attribution: "Parent of a Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "He got an A in chemistry. Thank you so much for the work you did with him. I don't think this would have been possible without your guidance.",
    attribution: "Parent of a Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "She did amazingly well and got a B in chemistry. She couldn't have done it without you! Thank you for your brilliant tutoring skills and support. She's been accepted for Abertay University. We are so proud of her.",
    attribution: "Parent of a Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "He got an A for Higher Chemistry, so he is thrilled and very grateful for your help, as am I.",
    attribution: "Parent of Higher Chemistry pupil",
    type: "parent",
  },
  {
    quote:
      "She got an A, and that means she got into her chosen course. Thank you so much for all your help. She said you were her best tutor ever.",
    attribution: "Parent of a Chemistry pupil",
    type: "parent",
  },

  // ---- Pupils ----
  {
    quote: "I couldn't have done it without her. That's a fact.",
    attribution: "Advanced Higher Chemistry pupil",
    type: "pupil",
  },
  {
    quote:
      "Thank you so much for all your help, you really made me understand everything whilst making it enjoyable to learn; so grateful I had you as my tutor and I will definitely be recommending you to anyone struggling with chemistry.",
    // Source message never states a level, and the homepage carries the same
    // quote — keep both generic rather than guessing "Higher" on one of them.
    attribution: "Chemistry pupil",
    type: "pupil",
  },
  {
    quote:
      "I couldn't pluck up the courage to open my results till 5pm. I'm happy to say I got an A band 1 in chemistry. Thank you so much for helping me get there.",
    attribution: "Chemistry pupil",
    type: "pupil",
  },
  {
    quote:
      "I managed to get an A, which I was very pleased with, so thank you very much for all your help this year.",
    attribution: "Chemistry pupil",
    type: "pupil",
  },
  {
    quote: "I got an A in AH chemistry. Thank you so much for your help this year.",
    attribution: "Advanced Higher Chemistry pupil",
    type: "pupil",
  },
  {
    quote: "I got an A for higher chemistry! Thank you so much for all the help this year.",
    attribution: "Higher Chemistry pupil",
    type: "pupil",
  },
  {
    quote: "I got my results and got an A in chemistry. Thanks again for all your help.",
    attribution: "Chemistry pupil",
    type: "pupil",
  },
  {
    quote: "I got an A in chemistry, thanks again for your help.",
    attribution: "Chemistry pupil",
    type: "pupil",
  },
  {
    quote: "I got an A in chemistry which I am over the moon about. Thank you for all your help, couldn't have done it without you.",
    attribution: "Chemistry pupil",
    type: "pupil",
  },
  {
    quote:
      "I got a B in chemistry. I'm really happy as that is what I wanted. Thank you again for all your help over the past year, it is really appreciated.",
    attribution: "Chemistry pupil",
    type: "pupil",
  },
  {
    quote: "I got a B and I met my conditions. Thank you so much for everything.",
    attribution: "Chemistry pupil",
    type: "pupil",
  },
  {
    quote:
      "I got a B for Chemistry. I am going to Edinburgh Medical School! Thank you so much for all your help.",
    attribution: "Chemistry pupil",
    type: "pupil",
  },
];

export const testimonialsCta = {
  label: "Read more reviews →",
  href: `${routes.about}#testimonials`,
} as const;

export const faqsHeading = "Questions parents usually ask." as const;

export const faqs = [
  {
    question: "Which levels do you tutor?",
    answer:
      "National 5, Higher and Advanced Higher Chemistry. BGE Science support may also be available depending on the pupil's needs and my current availability.",
  },
  {
    question: "How much do lessons cost?",
    answer: `National 5, Higher and Advanced Higher lessons are ${business.priceWeekly} per hour. Advanced Higher project support is ${business.priceProjectSupport} per hour.`,
  },
  {
    question: "Are lessons online only?",
    answer:
      "Yes. All lessons are delivered online, 1:1, so pupils can access specialist Scottish Chemistry support wherever they're based.",
  },
  {
    question: "How long are lessons?",
    answer: "Usually one hour.",
  },
  {
    question: "Are you taking on new pupils?",
    answer:
      "Availability varies by level and preferred lesson time, and it changes through the year. It's always worth asking what's open.",
  },
] as const;

export const faqsCta = { label: "See all FAQs →", href: `${routes.tutoring}#faqs` } as const;

/**
 * About. The page a hesitant parent reads before filling in the form, so it is
 * the most editorial thing on the site: narrow measure, large comfortable type,
 * and credentials kept deliberately plain so the restraint reads as confidence.
 *
 * The credentials now live in `hero.highlights` rather than in their own block.
 * They were a separate eight-cell grid two sections down, which put the proof
 * below the fold and left the hero leaning on a single column; folding the ones
 * that still earn their place in around the portrait puts the face and the
 * evidence in the same glance.
 */
export const aboutPage = {
  hero: {
    eyebrow: "About Lisa",
    title: "Twelve years teaching it. Thirteen years tutoring it. One subject.",
    highlight: "One subject",
    subtitle: `I'm ${business.tutorName.split(" ")[0]}, a Chemistry teacher and specialist tutor supporting Scottish pupils through National 5, Higher and Advanced Higher.`,
    /**
     * The cards flanking the portrait, condensed from what used to be an
     * eight-cell `Credentials` grid two sections further down the page.
     *
     * Five, not eight, because the header already does half the work: the H1
     * states the twelve/thirteen years verbatim and the subtitle names the three
     * exam levels, so cards repeating either would be duplication rather than
     * proof. What survives is the facts nothing else on the page carries — the
     * degree, the two teaching qualifications, the marking experience and the
     * delivery model.
     *
     * EVERY CARD MUST BE EVIDENCED BY THE CLIENT'S BRIEFING DOCS OR BY WRITTEN
     * CLIENT FEEDBACK. The Master's in Education appears in neither of the eight
     * source PDFs nor the original brief — it was added on the client's own
     * written instruction ("On the about me page can we add my Masters degree in
     * Education to the list"), which is why it carries no institution: they
     * didn't name one, and nothing here should invent it. The same round of
     * feedback confirmed an enhanced PVG membership, but they asked for that as
     * an FAQ rather than a credential card, so it lives in
     * `tutoringPage.faqGroups` and not here.
     *
     * The fifth card is the full-width band under the grid rather than a sixth
     * flanking slot: four cards two-per-side is what the portrait's row-span
     * allows, and a fifth in a side column would leave a hole opposite it. See
     * `AboutHero`'s PLACEMENT for the mechanics.
     *
     * `note` is what the credential means for a pupil, and it is what makes the
     * card a card rather than a label in a box: term and detail alone filled
     * barely a quarter of the height the portrait beside them dictates. They
     * paraphrase `story.paragraphs` and the source docs closely rather than
     * asserting anything new — the qualifications are the client's, so the claims
     * about them should be too.
     */
    highlights: [
      {
        term: "First Class Honours, Chemistry",
        detail: "University of Glasgow",
        note: "The subject I studied is the only one I teach, so I know the courses in detail rather than in outline.",
      },
      {
        term: "PGDE, secondary teaching",
        detail: "Postgraduate teaching qualification",
        note: "Classroom-trained as well as subject-specialist: in how pupils actually learn, not only in the chemistry.",
      },
      {
        term: "Master's degree in Education",
        detail: "Postgraduate degree in teaching and learning",
        note: "Education studied as a subject in its own right, not only practised. That's where a lot of my lesson design comes from.",
      },
      {
        term: "Qualifications Scotland marking experience",
        detail: "The exam board pupils sit",
        note: "Marking shows you exactly how narrow the gap is between an answer that scores and one that doesn't.",
      },
      {
        term: "Online 1:1, Scotland-wide",
        detail: "Wherever the pupil is based",
        note: "Lessons are delivered online and one-to-one, so pupils can access specialist Scottish Chemistry support wherever they are.",
      },
    ],
  },

  story: {
    eyebrow: "Why chemistry only",
    heading: "Why chemistry only.",
    highlight: "chemistry only",
    paragraphs: [
      "Chemistry is the only subject I teach, and that's deliberate. It means I know the courses in detail rather than in outline: where National 5 pupils usually come unstuck, why Higher feels like such a jump, which parts of Advanced Higher separate a B from an A. It means when a pupil brings me a question from a 2019 past paper, I recognise it.",
      "I graduated from the University of Glasgow with a First Class Honours degree in Chemistry, then completed my PGDE in secondary teaching and, later, a Master's degree in Education. Twelve years of classroom teaching followed, alongside thirteen years of tutoring, both one-to-one and in small groups.",
      "I've also had experience marking for Qualifications Scotland (formerly known as SQA). That's the part that changed how I teach. Marking shows you exactly how narrow the gap often is between an answer that scores and one that doesn't: the missing word, the unstated assumption, the correct chemistry expressed in a way that doesn't quite earn the mark. Once you've seen that from the marker's side, you teach it differently, and pupils stop losing marks they'd already earned.",
    ],
    /** Duplicates a sentence from the third paragraph, so it is aria-hidden. */
    pullQuote: "Once you've seen that from the marker's side, you teach it differently.",
  },

  approach: {
    eyebrow: "How I work",
    heading: "How I teach.",
    highlight: "I teach",
    intro:
      "Every pupil arrives with a different problem, but the principles behind my lessons don't change.",
    principles: [
      {
        title: "Confidence comes before content",
        body: "Some pupils need help with the basics; others need to stop panicking when a question looks unfamiliar. I aim to create an environment where pupils feel comfortable asking questions, making mistakes and gradually trusting their own thinking. That has to come first: a pupil who's afraid of getting it wrong can't learn.",
      },
      {
        title: "Tailored to the pupil, not the timetable",
        body: "There's no fixed programme. Some pupils need core understanding rebuilt. Others understand the chemistry perfectly and need help applying it to Qualifications Scotland-style questions, tightening their written answers or preparing for finals. The lesson follows the pupil.",
      },
      {
        title: "Exam technique, taught explicitly",
        body: "A large part of what I do is making pupils familiar with the wording, structure and level of detail Qualifications Scotland Chemistry exams expect. I use past paper questions regularly, provide extra practice where it helps, and give feedback that identifies specific things to fix rather than general encouragement.",
      },
      {
        title: "Notes they'll actually use",
        body: "The resources I create during lessons are saved as PDFs and uploaded to the pupil's own Google Drive folder. Over a year, that becomes a revision file built around one pupil's specific gaps, far more useful in May than a generic revision guide.",
      },
      {
        title: "Support that stays honest",
        body: "I give guidance and feedback on assignments and Advanced Higher projects: helping pupils understand what's required, improve the clarity of their explanations and reflect on how to strengthen their own work. What I don't do is write it for them. The work remains the pupil's. That isn't a caveat, it's the point.",
      },
    ],
    // Doc §2.2: an exit to action for readers convinced before the quote wall.
    inlineCta: { label: "See tutoring options →", href: routes.tutoring },
  },

  cta: {
    heading: "If it sounds like the right fit, let's talk.",
    body: "Tell me the pupil's level, what they're finding difficult and roughly when they'd like lessons. I'll reply with an honest view of whether I can help and what availability looks like.",
    primaryCta: { label: "Enquire about lessons", href: routes.contact },
    secondaryCta: { label: "See tutoring options", href: routes.tutoring },
  },
} as const;

/**
 * Contact. The form is the page; everything else supports it. Field order and
 * option lists match the client's brief (doc lines 667–703) exactly.
 */
export const contactPage = {
  hero: {
    heading: "Get in touch.",
    subtitle:
      "Enquiries are welcome for regular Chemistry tutoring and for Advanced Higher project support.",
  },

  beforeYouWrite: {
    heading: "What helps me give you a useful reply.",
    body: "The more you can tell me, the more honest I can be about whether I'm the right fit and what availability looks like. It's especially helpful to know the pupil's current level, what they'd like support with, and any preferred lesson times.",
    reassurance: "And if you're not sure yet, that's fine. Send what you know and we'll work it out.",
  },

  form: {
    heading: "Enquiry form",
    submitLabel: "Send enquiry",
    pendingLabel: "Sending…",
    /**
     * Sits directly under the submit button, so it is the last thing read before
     * someone commits. It used to open "No obligation." — the client asked for
     * the warmer register they set in `hero.riskLine` instead of the
     * transactional one, and "no obligation" is the phrase they named.
     *
     * It also can't say "I'll reply personally" any more: `privacyNote` renders
     * a few hundred pixels away in `ContactRail` and already opens "I read every
     * enquiry personally." What's left is the reassurance neither of those two
     * lines carries — that sending the form isn't the decision.
     */
    microcopy: "Sending this doesn't commit you to anything. It's just the start of a conversation.",
    privacyNote:
      "I read every enquiry personally. Your details are only ever used to reply to you.",
    groups: {
      pupil: "About the pupil",
      needs: "What they need",
    },
    optionalHint: "Optional, but helpful.",
    mobileHint: "For a faster response, provide a mobile contact number.",
    // ⚠️ Doc §3.1 (🔴 blocking): the source brief writes the checkbox text
    // against "Scotland Chemistry Tutor" (business.legalName), while the live
    // site's name/logo/domain all say "Scottish Chemistry Tutor" (business.name).
    // Driven off `business.name` to match the rest of the site; confirm the
    // trading name with the client before launch — this is the one line where
    // getting it wrong actually matters legally.
    consentLabel: `I consent to ${business.name} contacting me about my enquiry.`,
    captchaLabel: "I am human",
    captchaError: "Please confirm you're not a robot.",
    emailSubject: "New enquiry from the website",
    emailFromName: `${business.name} website`,
    success: {
      heading: "Thanks, your enquiry is with me.",
      body: `I'll come back to you with an honest answer on availability. If you don't hear from me, check your spam folder or email me directly at ${business.email}.`,
    },
    error: {
      message: `Something went wrong sending that. Please try again, or email me directly at ${business.email}.`,
    },
  },

  otherWays: {
    heading: "Prefer email?",
    body: "You're welcome to email me directly. The same details are helpful: the pupil's level, what they'd like help with, and any preferred lesson times.",
    mailtoSubject: "Chemistry tutoring enquiry",
  },

  whatHappensNext: {
    heading: "What happens after you get in touch.",
    steps: [
      { title: "I read your enquiry", body: "Every enquiry comes to me directly." },
      {
        title: "I reply with an honest answer",
        body: "Including whether I have suitable availability for the pupil's level and preferred times.",
      },
      {
        title: "We agree a slot and get started",
        body: "Lessons run online, one-to-one, usually an hour at a time.",
      },
    ],
  },

  faqs: [
    {
      question: "Are you taking on new pupils?",
      answer:
        "Availability varies depending on the pupil's level, preferred lesson time and my current timetable. It's always worth asking what's open.",
    },
    {
      question: "How much do lessons cost?",
      answer: `National 5, Higher and Advanced Higher lessons are ${business.priceWeekly} per hour. Advanced Higher project support is ${business.priceProjectSupport} per hour.`,
    },
    {
      question: "How does payment work?",
      answer: "Usually after each lesson, though monthly invoicing can be arranged if you'd prefer.",
    },
    {
      question: "What if we need to cancel a lesson?",
      answer:
        "I ask for 24 hours' notice where possible, but I understand things come up and I'll always try to be reasonable.",
    },
  ],
} as const;

/**
 * Content blocks for the privacy policy's numbered sections. `flag` is its own
 * type (not a `p` with bracketed text) so the renderer can give
 * `[TODO client: …]` gaps a distinct "note to client" treatment via a plain
 * `switch`, and so a future pass to clear the scaffolding is a mechanical grep
 * for `type: "flag"` rather than a search through prose for bracket syntax.
 */
export type PolicyBlock =
  | { type: "p"; text: string }
  | { type: "list"; items: string[] }
  | { type: "rows"; rows: { left: string; right: string }[] }
  | { type: "flag"; text: string };

export type PolicySection = {
  id: string;
  heading: string;
  /** "card" gives the section a tinted box — used once, for the identity/contact section. */
  variant?: "card";
  blocks: PolicyBlock[];
};

/**
 * ⚠️ SCAFFOLDING, NOT LEGAL COPY. Doc Part 3 item 3.2 is a 🔴 blocker: the
 * enquiry form collects personal data about children (level, learning needs,
 * previous exam results, confidence issues), so a consent checkbox without a
 * backing policy is not adequate under UK GDPR.
 *
 * Every `flag` block below is a `[TODO client: …]` question only the client
 * can answer. The structure is correct; the facts are missing. This page must
 * be completed before the form goes live.
 */
export const privacyPage = {
  eyebrow: "Legal",
  heading: "Privacy Policy",
  updated: "Last updated: not yet published",
  intro: `This policy explains what happens to the information you send through the enquiry form on this site. ${business.name} is the data controller for that information.`,
  sections: [
    {
      id: "who-i-am",
      heading: "Who I am",
      variant: "card",
      blocks: [
        { type: "p", text: `${business.name} is a sole-trader online tutoring service run by ${business.tutorName}.` },
        {
          type: "flag",
          text: "[TODO client: trading address, or the county/region you're willing to publish. A controller has to be identifiable.]",
        },
        { type: "p", text: `You can reach me at ${business.email}.` },
      ],
    },
    {
      id: "what-i-collect",
      heading: "What I collect",
      blocks: [
        {
          type: "list",
          items: [
            "Your name",
            "Your email address",
            "Your mobile number, if you choose to give one",
            "The pupil's level",
            "The type of support wanted",
            "When you'd like to start",
            "Preferred lesson times",
            "Anything you choose to write in the free-text boxes",
          ],
        },
        {
          type: "p",
          text: "Those free-text boxes may include information about a child, for example their confidence, their learning needs or their previous exam results. Please share only what you think is useful for me to know.",
        },
        { type: "p", text: "I do not collect payment details through this website." },
      ],
    },
    {
      id: "why-i-collect-it",
      heading: "Why I collect it, and my lawful basis",
      blocks: [
        {
          type: "rows",
          rows: [
            {
              left: "Reading your enquiry and replying, including whether I have suitable availability",
              right: "Consent — Article 6(1)(a)",
            },
            {
              left: "Any detail about a child's health, learning needs or confidence",
              right: "Explicit consent — Article 9(2)(a)",
            },
          ],
        },
        { type: "p", text: "I will not add you to a mailing list or send marketing." },
      ],
    },
    {
      id: "who-it-is-shared-with",
      heading: "Who it is shared with",
      blocks: [
        { type: "p", text: "I do not sell your information, and I do not share it with anyone for their own purposes." },
        {
          type: "p",
          text: "The enquiry form is processed by Web3Forms, which transmits what you submit to my inbox by email and does not otherwise retain or use it.",
        },
        {
          type: "p",
          text: "The form also uses hCaptcha (Intuition Machines, Inc.) to tell human visitors from automated spam. hCaptcha may process a small amount of technical data from your browser to make that judgement.",
        },
        {
          type: "flag",
          text: "[TODO client: name the email provider that will hold the enquiry once it is delivered, e.g. Google Workspace, Microsoft 365.]",
        },
      ],
    },
    {
      id: "how-long-its-kept",
      heading: "How long it is kept",
      blocks: [
        {
          type: "flag",
          text: "[TODO client: how long do you keep enquiries that don't become lessons, and how long do you keep records for pupils you do teach? A common answer is 12 months for unsuccessful enquiries, and for the duration of tutoring plus a set period afterwards.]",
        },
      ],
    },
    {
      id: "information-about-children",
      heading: "Information about children",
      blocks: [
        {
          type: "p",
          text: "Enquiries are normally made by a parent or guardian. If you are under 18 and enquiring for yourself, please ask a parent or guardian to do it with you.",
        },
        { type: "p", text: "Information about a pupil is used only to prepare for and deliver their lessons." },
      ],
    },
    {
      id: "your-rights",
      heading: "Your rights",
      blocks: [
        {
          type: "list",
          items: [
            "A copy of the information I hold about you",
            "Correction of it",
            "Deletion of it",
            "Restriction of what I do with it",
            "Objection to my using it",
            "It in a portable format",
          ],
        },
        {
          type: "p",
          text: "Because I rely on your consent, you can withdraw that consent at any time. That won't affect anything done before you withdrew it.",
        },
        { type: "flag", text: `[TODO client: confirm the route for these requests; ${business.email} is assumed.]` },
      ],
    },
    {
      id: "cookies-and-analytics",
      heading: "Cookies and analytics",
      blocks: [
        { type: "p", text: "This site runs no analytics or advertising tracking. Nothing here follows you around the web." },
        {
          type: "p",
          text: "The one exception is the contact form: it uses hCaptcha to tell human visitors from automated spam, which may set a cookie and collect device and browser signals for that purpose only. It only runs on the contact page, and only when you use the form.",
        },
        {
          type: "flag",
          text: "[TODO client: this must be re-checked before every release: adding analytics, embedded video or another third-party widget beyond hCaptcha would make the first line untrue.]",
        },
      ],
    },
    {
      id: "complaints",
      heading: "Complaints",
      blocks: [
        { type: "p", text: "If you think I've handled your information badly, please tell me first and I'll try to put it right." },
        {
          type: "p",
          text: "You also have the right to complain to the Information Commissioner's Office, the UK's data protection regulator, at ico.org.uk.",
        },
      ],
    },
  ],
} satisfies {
  eyebrow: string;
  heading: string;
  updated: string;
  intro: string;
  sections: PolicySection[];
};

/**
 * Chemistry Tutoring, first pass. The full page (levels, how lessons work,
 * project support, pricing, FAQs) lands next round; this hero plus the closing
 * CTA is what makes the nav item a real destination in the meantime.
 */
export const tutoringPage = {
  hero: {
    eyebrow: "Online 1:1 · National 5 · Higher · Advanced Higher",
    title: ["Chemistry tutoring built around", "one pupil at a time."],
    highlight: "one pupil at a time",
    subtitle:
      "Weekly online lessons across National 5, Higher and Advanced Higher Chemistry, plus dedicated support for the Advanced Higher project and focused revision closer to exams.",
    microLine: `Online 1:1 · Usually 1 hour · ${business.priceWeekly}/hour · Project support ${business.priceProjectSupport}/hour`,
    primaryCta: { label: "Enquire about lessons", href: routes.contact },
    // Doc line 444: "Jump to pricing" — now that #pricing is a real section.
    secondaryCta: { label: "Jump to pricing", href: "#pricing" },
  },

  /**
   * "Who I support" `#levels`. Fuller paragraphs than the homepage `levels`
   * array on purpose — doc §2.3 wants stacked full-width blocks here, each
   * carrying real persuasive copy, not a card-sized sentence.
   */
  levels: {
    heading: "Whatever stage they're at.",
    highlight: "stage they're at",
    intro:
      "I tutor Chemistry at every level of the Scottish secondary curriculum. Support is shaped by the demands of the course and the needs of the individual pupil: some need core understanding rebuilt, others need to turn solid knowledge into marks.",
    items: [
      {
        name: "National 5 Chemistry",
        body: "National 5 is where the habits form. Pupils who leave it with genuine understanding, rather than memorised answers, find Higher far more manageable. Lessons focus on building secure foundations in the key concepts, getting comfortable with calculations, and learning to read a question properly before answering it.",
      },
      {
        name: "Higher Chemistry",
        body: "Higher is the level most pupils find hardest, and it's rarely because the content is impossible. It's because the questions stop testing recall and start testing application: unfamiliar contexts, longer written answers, more marks riding on precision. Lessons focus on applying knowledge confidently, structuring written responses and building fluency with Qualifications Scotland-style questions.",
      },
      {
        name: "Advanced Higher Chemistry",
        body: "Advanced Higher demands more depth, more mathematical confidence and more independence, and it comes with a project. I support the taught course throughout the year and offer separate, focused help with the project itself.",
        cta: { label: "See project support →", href: "#project-support" },
      },
      {
        name: "BGE Science",
        body: "For younger pupils who need to build confidence in the fundamentals before National 5. Availability depends on my current timetable, please enquire for availability.",
      },
    ],
  },

  /** "What we work on" — a scan section between two reading sections. */
  focus: {
    heading: "What we work on.",
    highlight: "work on",
    intro: "The balance shifts depending on the pupil's course, their confidence and what's coming up in their calendar.",
    items: [
      "Strengthening understanding of key Chemistry concepts",
      "Working through Qualifications Scotland-style questions",
      "Improving answer structure and use of correct terminology",
      "Identifying the mistakes that come up again and again",
      "Building confidence ahead of assessments and exams",
      // Was "Using tailored notes, resources and practice questions built for
      // that pupil" — a one-line summary of the `howLessonsWork` accordion that
      // now renders directly above this checklist. Calculations replace it
      // because nothing else on the page lists them as a work area, though
      // `levels` twice says pupils need them (N5 "getting comfortable with
      // calculations", AH "more mathematical confidence").
      "Getting comfortable with calculations and the maths behind them",
    ],
  },

  projectSupport: {
    eyebrow: `${business.priceProjectSupport}/hour · Online 1:1`,
    heading: "Advanced Higher project support.",
    subtitle:
      "Guidance and feedback for pupils working through their Advanced Higher Chemistry project, at whatever stage they've reached.",
    body: "The project is where a lot of Advanced Higher pupils lose ground, and it's rarely because the chemistry is beyond them. It's because the requirements are unfamiliar, the write-up is unlike anything they've done before, and uncertainties are the first thing to unravel. This support is designed to help pupils understand what's being asked of them, improve the clarity of their explanations and strengthen the overall quality of their own work.",
    includesHeading: "What support can include",
    includes: [
      "Discussing suitable project ideas or possible areas of investigation",
      "Understanding the requirements of the project",
      "Reviewing the underlying chemistry",
      "Discussing experimental method and practical considerations",
      "Understanding uncertainty, how to calculate and present it appropriately",
      "Interpreting and presenting results clearly",
      "Feedback on structure, clarity and scientific explanation",
      "Identifying areas of the report that could be strengthened",
    ],
    howItWorksHeading: "How it works",
    howItWorks: [
      "Project support is arranged as individual 1:1 sessions. The number needed depends entirely on the stage of the project and the type of help required: some pupils book one session on uncertainties, others check in across several months.",
      "Before a session, pupils share the specific area they'd like help with: underlying chemistry, method, results, uncertainties or the written report. That makes the hour focused rather than exploratory. During the session we discuss the project together, identify what needs clarifying and work through whatever chemistry, calculations or explanation they're finding difficult.",
    ],
    integrity: {
      heading: "The work stays the pupil's own.",
      body: "I give guidance, explanation and feedback. I don't write, complete or ghostwrite project work. My job is to help a pupil produce their best work, not to produce it for them.",
    },
    whatToInclude: {
      heading: "What to include when you enquire",
      body: "The pupil's project stage, the area they'd like support with, and any relevant deadlines.",
    },
    cta: { label: "Enquire about project support", href: routes.contact },
  },

  pricing: {
    heading: "Straightforward pricing.",
    highlight: "pricing",
    /**
     * Pulls the three things a reader wants settled before they look at a
     * number — format, length, and that nothing is prepaid — up out of
     * `practical`, which sits below the cards rather than above them.
     */
    subtitle:
      "Online 1:1, usually an hour, paid after each lesson. No packages and nothing upfront, just the support that fits where the pupil is now.",
    /**
     * All three cards carry an identical key set, `null` included. The object is
     * `as const`, so a key present on only one card makes `card.badge` a type
     * error on the union — the same reason `primary` is spelled out as
     * `true | false` rather than omitted where it's false.
     *
     * `meta` used to sit here: a three-fact run-on ("Online 1:1 · Usually 1
     * hour · National 5, Higher…"). In the current top-to-bottom card order it
     * would land between the description and the price and push the prices out
     * of alignment across the three cards. Its facts survive — format and
     * length in `subtitle` and `practical`, levels in card 1's `description`,
     * "booked as needed" and "subject to availability" in the `includes` lists.
     */
    cards: [
      {
        name: "Weekly Chemistry tutoring",
        /**
         * Split from `period` so the card can set the number at display size
         * and the suffix small and muted. Keep this a bare `business.*`
         * reference — no template string, no hardcoded "£".
         */
        price: business.priceWeekly,
        period: "/ hour",
        description:
          "Regular weekly lessons across National 5, Higher, Advanced Higher and BGE Science.",
        badge: "Most pupils start here",
        primary: true,
        cta: { label: "Enquire about lessons", href: routes.contact },
        /**
         * Compressions of `focus.items`, reframed as inclusions — what the hour
         * buys — rather than activities. The verbatim activity list already
         * renders as a tick-list in `WhatWeWorkOn` two sections above this one,
         * so a straight reprint here would read as a rendering fault.
         */
        includes: [
          "A full hour of 1:1 teaching each week",
          "Key concepts rebuilt, not just revised",
          "Qualifications Scotland-style questions worked through together",
          "Answer structure, terminology and calculations",
        ],
      },
      {
        name: "Advanced Higher project support",
        price: business.priceProjectSupport,
        period: "/ hour",
        description:
          "Focused sessions on the Advanced Higher project, booked whenever they're needed.",
        badge: null,
        primary: false,
        // Deliberately the same label as `projectSupport.cta` — it's what the
        // reader expects at the decision point, not a copy-paste slip.
        cta: { label: "Enquire about project support", href: routes.contact },
        /**
         * Four lines, not the eight in `projectSupport.includes` — that array
         * renders verbatim further up this same page. Items 2 and 3 compress
         * six of those eight; item 4 carries `projectSupport.integrity`, which
         * isn't in that array at all. A summary, not a second printing.
         */
        includes: [
          "Sessions booked one at a time, as needed",
          "Choosing and shaping an area of investigation",
          "Uncertainties, results and the underlying chemistry",
          "Guidance and feedback, with the work staying the pupil's own",
        ],
      },
      {
        name: "Revision and exam preparation",
        price: "By arrangement",
        period: null,
        description: "Short-term support in the run-up to prelims and final exams.",
        badge: null,
        primary: false,
        cta: { label: "Ask about availability", href: routes.contact },
        /**
         * The least existing source material of the three, so the list stays
         * modest and states the constraint outright rather than talking around
         * it. Drawn from `services[2]` and the "ad hoc revision sessions" FAQ.
         */
        includes: [
          "Shorter, focused sessions closer to prelims and exams",
          "Aimed at the topics costing the most marks",
          "Exam technique when it counts most",
          "Subject to availability, worth asking early",
        ],
      },
    ],
    practicalHeading: "The practical details",
    practical: [
      { term: "Lesson length", detail: "Lessons are usually one hour." },
      { term: "Format", detail: "All lessons are online and one-to-one." },
      {
        term: "Payment",
        detail: "Usually made after each lesson or session. Monthly invoicing can be arranged if you'd prefer.",
      },
      {
        term: "Cancellations",
        detail: "I ask for 24 hours' notice where possible. Life happens, though, and I'll always try to be reasonable.",
      },
    ],
  },

  /**
   * Grouped per doc §2.3: "Thirteen ungrouped items is a wall." All closed by
   * default, unlike the homepage's five, which open the first item.
   *
   * Two groups, not the doc's three. The `Pricing & payment` group is gone: cost,
   * payment and cancellations are all stated in `pricing` above, and this
   * accordion renders directly beneath that section — "How long are lessons?"
   * answered with "Lessons are usually one hour long." sat one screen under
   * `practical`'s "Lessons are usually one hour." An FAQ earns its place by
   * answering something the page hasn't, not by restating the row above it.
   * There is no FAQPage JSON-LD anywhere on this site, so nothing was keeping
   * those items alive for search.
   */
  faqGroups: [
    {
      group: "Lessons",
      items: [
        {
          question: "Which levels do you tutor?",
          answer:
            "National 5 Chemistry, Higher Chemistry and Advanced Higher Chemistry. BGE Science support may also be available depending on the pupil's needs and my current availability.",
        },
        {
          question: "Do you tutor online only?",
          answer:
            "Yes. All lessons are delivered online on a 1:1 basis, which means pupils can access specialist Scottish Chemistry support wherever they're based.",
        },
        {
          question: "Do you offer ad hoc revision sessions?",
          answer:
            "Regular weekly tutoring is the main service offered throughout the academic year. Short-term revision sessions may be available closer to prelim and exam time, depending on availability.",
        },
        {
          question: "Do you offer Advanced Higher Chemistry project support?",
          answer: `Yes, at ${business.priceProjectSupport} per hour. It can include understanding the project requirements, reviewing the underlying chemistry, discussing experimental method, working through uncertainty calculations, interpreting results and improving the clarity of the written report.`,
        },
        {
          question: "Do you provide notes and resources?",
          answer:
            "Yes. I create tailored notes and resources during lessons: explanations, diagrams, worked examples, key definitions and focused practice questions. These are saved as PDFs and uploaded to the pupil's Google Drive folder so they can revisit them when revising.",
        },
        {
          question: "Do you set homework?",
          answer:
            "I can set targeted practice questions between sessions. Whether I do depends on the pupil's workload, their goals, and whether extra practice would genuinely help consolidate what we covered.",
        },
        {
          question: "Do you offer support with assignments?",
          answer:
            "Yes. I provide guidance and feedback on Chemistry assignments, helping pupils understand the requirements, improve the clarity of their explanations, reflect on feedback and identify areas of their own work that could be strengthened.",
        },
      ],
    },
    {
      group: "Getting started",
      items: [
        // First in the group deliberately: it is the due-diligence question a
        // parent asks before any of the others matter, and it is the one item
        // here that is about the tutor rather than the timetable. Wording is the
        // client's own, verbatim from their feedback — a safeguarding claim is
        // not somewhere to paraphrase.
        {
          question: "Do you hold a current PVG membership?",
          answer: "Yes, I have an enhanced PVG membership.",
        },
        {
          question: "Are you currently accepting new pupils?",
          // Opened with a sentence about taking enquiries for the year; that job
          // belongs to the CTA, which is the very next thing on the page. What's
          // left is the part the CTA doesn't say: availability isn't uniform, so ask.
          answer:
            "Availability varies depending on the pupil's level, preferred lesson time and my current timetable, and after-school slots go first. It's always worth asking what's open.",
        },
        {
          question: "How do I enquire about lessons?",
          // Second sentence dropped: `cta.body` below repeats it verbatim, and
          // the CTA is the better place for it — it carries the button.
          answer: "Get in touch using the enquiry form or email address on the Contact page.",
        },
      ],
    },
  ],

  cta: {
    heading: "Ready to get started?",
    body: "Include the pupil's current level, what they'd like support with and any preferred lesson times, and I'll get back to you.",
    primaryCta: { label: "Enquire now", href: routes.contact },
  },
} as const;

/**
 * The Pricing page. Everything a parent wants settled about cost, on one page
 * that the header links to directly.
 *
 * It overlaps `tutoringPage.pricing` deliberately, and only where it's the
 * same object: the plan cards and practical terms are rendered from that
 * block by the same `Pricing` component, not copied here, so the two pages
 * can't drift. What this block adds is what the tutoring page doesn't carry:
 * the rate for each level, what the hour includes, and pricing-specific FAQs.
 *
 * Every figure reads from `business.*`, and every sentence restates something
 * already on the site (no packages, nothing upfront, payment terms, revision
 * by arrangement, the Google Drive notes). Nothing here may make a new promise
 * on the client's behalf: in particular, nothing says what is or isn't
 * "included in the price", because the client has never said.
 */
export const pricingPage = {
  hero: {
    eyebrow: "Pricing · Online 1:1",
    subtitle:
      "One hourly rate for National 5, Higher and Advanced Higher, paid after each lesson. No packages and nothing upfront.",
    primaryCta: { label: "Enquire about lessons", href: routes.contact },
    secondaryCta: { label: "See rates by level", href: "#rates" },
    microLine: "Online 1:1 · Usually 1 hour · Paid after each lesson",
  },

  rates: {
    eyebrow: "Lesson rates",
    intro:
      "Every level is taught online, one-to-one, usually for an hour at a time. The rate is the same whichever course the pupil is taking.",
    /**
     * `price` is the figure, `period` the muted suffix, split exactly as the
     * `Pricing` cards split them. A row with `period: null` isn't quoting a
     * number, so it's set smaller. Identical key sets on every row for the
     * same `as const` reason given on `tutoringPage.pricing.cards`.
     */
    rows: [
      {
        name: "National 5 Chemistry",
        detail: "Secure foundations, confident calculations and reading questions properly.",
        price: business.priceWeekly,
        period: "/ hour",
        link: null,
      },
      {
        name: "Higher Chemistry",
        detail: "Applying knowledge to unfamiliar contexts and structuring written answers.",
        price: business.priceWeekly,
        period: "/ hour",
        link: null,
      },
      {
        name: "Advanced Higher Chemistry",
        detail: "Support with the taught course throughout the year.",
        price: business.priceWeekly,
        period: "/ hour",
        link: null,
      },
      {
        name: "Advanced Higher project support",
        detail: "Focused sessions on the project, booked whenever they're needed.",
        price: business.priceProjectSupport,
        period: "/ hour",
        link: { label: "How project support works →", href: `${routes.tutoring}#project-support` },
      },
      {
        name: "Revision and exam preparation",
        detail: "Short-term support in the run-up to prelims and final exams.",
        price: "By arrangement",
        period: null,
        link: null,
      },
    ],
    notes: [
      "Rates shown apply to new enquiries.",
      "BGE Science support may also be available, depending on my timetable. Just ask when you get in touch.",
    ],
  },

  /** Props for the reused `Pricing` section, so it introduces itself as the booking options here. */
  options: {
    id: "options",
    eyebrow: "Ways to book",
    subtitle:
      "Regular weekly tutoring is the main service through the academic year. Project support is booked whenever it's needed, and revision sessions depend on availability.",
  },

  /**
   * What a lesson involves, every line restated from elsewhere on the site.
   * Deliberately not framed as "what the price includes": the client has never
   * said anything about extra charges, so the page doesn't either.
   */
  included: {
    eyebrow: "Every lesson",
    intro: "The balance shifts depending on the pupil's course, their confidence and what's coming up in their calendar.",
    items: [
      "A full hour of 1:1 teaching online",
      "Tailored notes, diagrams and worked examples, saved as PDFs to the pupil's Google Drive",
      "Qualifications Scotland-style questions worked through together",
      "Targeted practice between sessions, where it genuinely helps",
      "Taught by an experienced Chemistry teacher and Qualifications Scotland marker with enhanced PVG membership",
    ],
  },

  /**
   * Payment and cancellations are deliberately absent: the practical-details
   * panel in the `Pricing` section above already states both, and an FAQ
   * earns its place by answering something the page hasn't (see the note on
   * `tutoringPage.faqGroups`).
   */
  faqs: [
    {
      question: "Is the price the same for every level?",
      answer: `Yes. National 5, Higher and Advanced Higher lessons are all ${business.priceWeekly} per hour. Advanced Higher project support is ${business.priceProjectSupport} per hour.`,
    },
    {
      question: "Do I need to buy a block of lessons?",
      answer:
        "No. There are no packages and nothing to pay upfront. Payment is usually made after each lesson, and monthly invoicing can be arranged if you'd prefer.",
    },
    {
      question: "How much does revision support cost?",
      answer:
        "Revision and exam preparation is by arrangement. Short-term sessions may be available closer to prelims and exams, depending on availability, so it's worth asking early.",
    },
  ],

  cta: {
    heading: "Ready to get started?",
    body: "Tell me the pupil's level, what they'd like help with and any preferred lesson times, and I'll come back to you with an honest answer on availability.",
    primaryCta: { label: "Enquire now", href: routes.contact },
    secondaryCta: { label: "How lessons work", href: `${routes.tutoring}#how-lessons-work` },
  },
} as const;

export const cta = {
  heading: "Thinking about Chemistry tutoring?",
  body: "Places are limited by the number of hours in a week, and popular after-school slots go first. If you'd like to talk about lessons, get in touch and tell me the pupil's level, what they're finding difficult and when they'd ideally like lessons, and I'll come back to you.",
  primaryCta: { label: "Ask about availability", href: routes.contact },
} as const;
