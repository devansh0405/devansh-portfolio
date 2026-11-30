'use client'

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import { ArrowDown, ArrowLeft, ArrowRight, Check, Download, ExternalLink, FileText, X } from 'lucide-react'

const pdfUrl = '/moodle-ux-ui-case-study.pdf'
const liveUrl = 'https://moodle-lilac.vercel.app/'

const journey = [
  { stage: 'Receive assignment', action: 'Sees announcement or alert', touchpoint: 'Email / WhatsApp / announcement', p1: 'Easy', p2: 'Okay', pain: 'Deadline cue is easy to miss', response: 'Priority banner + WhatsApp reminders' },
  { stage: 'Open Moodle', action: 'Logs in to Moodle', touchpoint: 'Moodle login, dashboard', p1: 'Easy', p2: 'Easy', pain: '—', response: 'Dashboard as landing page' },
  { stage: 'Find correct course', action: 'Scans course list', touchpoint: 'Course list', p1: 'Okay', p2: 'Easy', pain: 'Finding the right course', response: 'Course cards with status + filters' },
  { stage: 'Find assignment details', action: 'Opens course, looks for the assignment', touchpoint: 'Course / assignment page', p1: 'Difficult', p2: 'Okay', pain: 'Details hard to find', response: 'Deadlines hub + course tabs' },
  { stage: 'Upload file', action: 'Chooses file and uploads', touchpoint: 'Submission page', p1: 'Easy', p2: 'Easy', pain: 'Size-limit errors (team insight)', response: 'Smart upload with limits shown' },
  { stage: 'Submit', action: 'Clicks submit', touchpoint: 'Submission page', p1: 'Easy', p2: 'Easy', pain: 'Did it go through?', response: 'Honor declaration + timestamp receipt' },
  { stage: 'Wait for marks / feedback', action: 'Waits, checks back', touchpoint: 'Gradebook, feedback', p1: 'Difficult', p2: 'Difficult', pain: 'Delayed feedback', response: 'Status timeline + grades page' },
]

const screens = [
  { title: 'Dashboard', page: 24, image: '/projects/moodle-figma-dashboard.jpg', purpose: 'Urgency first: the landing screen puts the next action, upcoming work, calendar and notices in view.' },
  { title: 'My Courses', page: 25, image: '/projects/moodle-figma-courses.jpg', purpose: 'A scannable course catalogue with due chips, filters, progress and quick actions.' },
  { title: 'Course page', page: 26, image: '/projects/moodle-figma-course-page.jpg', purpose: 'Tabs separate experiments, lecture notes, announcements and marks.' },
  { title: 'Deadlines hub', page: 27, image: '/projects/moodle-figma-deadlines.jpg', purpose: 'One place for active work, reminder status, filters and past submissions.' },
  { title: 'Submission', page: 28, image: '/projects/moodle-figma-submission.jpg', purpose: 'Instructions, limits, declaration, receipt and progress are gathered into one flow.' },
  { title: 'Grades & performance', page: 29, image: '/projects/moodle-figma-grades.jpg', purpose: 'A Figma-only screen: course scores, grade breakdown and analytics.' },
  { title: 'Profile & devices', page: 30, image: '/projects/moodle-figma-profile.jpg', purpose: 'A Figma-only screen for academic identity, credentials and session details.' },
]

function Evidence({ children, type = 'documented' }: { children: React.ReactNode; type?: 'documented' | 'inferred' | 'proposed' | 'illustrative' | 'implemented' }) {
  return <span className={`evidence evidence-${type}`}>{children}</span>
}

function PdfPageCard({ title, page, image, purpose, onOpen }: { title: string; page: number; image: string; purpose: string; onOpen: (page: number, title: string, image: string) => void }) {
  return <article className="pdf-screen-card">
    <button className="pdf-screen-preview" onClick={() => onOpen(page, title, image)} aria-label={`Enlarge ${title} Figma screen from PDF page ${page}`}>
      <img src={image} alt={`${title} high-fidelity Figma screen from PDF page ${page}`} loading="lazy" />
      <span className="preview-zoom">Enlarge screen <ExternalLink size={13} /></span>
    </button>
    <div className="pdf-screen-caption"><div><span>FIGMA · PAGE {page}</span><h3>{title}</h3></div><p>{purpose}</p></div>
  </article>
}

function Lightbox({ page, title, image, onClose }: { page: number | null; title: string; image: string; onClose: () => void }) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (page !== null && dialog && !dialog.open) dialog.showModal()
    if (page === null && dialog?.open) dialog.close()
  }, [page])
  return <dialog ref={dialogRef} className="case-lightbox" onClose={onClose} onClick={(event) => { if (event.target === dialogRef.current) dialogRef.current?.close() }}>
    <div className="lightbox-bar"><strong>{title} · Case study page {page}</strong><button onClick={() => dialogRef.current?.close()} aria-label="Close enlarged screenshot"><X size={20} /></button></div>
    {page !== null && <img src={image} alt={`${title}, enlarged source visual from case study PDF page ${page}`} />}
  </dialog>
}

function SectionLabel({ number, eyebrow, title, intro }: { number: string; eyebrow: string; title: string; intro?: string }) {
  return <div className="case-section-heading"><span className="case-section-number">{number}</span><div><p className="case-eyebrow">{eyebrow}</p><h2>{title}</h2>{intro && <p className="case-section-intro">{intro}</p>}</div></div>
}

function CaseNavigation() {
  return <header className="case-nav"><Link href="/#projects" className="case-back"><ArrowLeft size={16} /> Portfolio</Link><a href={liveUrl} target="_blank" rel="noopener noreferrer" className="case-live">Open live prototype <ExternalLink size={14} /></a></header>
}

export function MoodleCaseStudy() {
  const [lightbox, setLightbox] = useState<{ page: number; title: string; image: string } | null>(null)
  const openPage = (page: number, title: string, image: string) => setLightbox({ page, title, image })

  return <main className="case-study">
    <CaseNavigation />
    <section className="case-hero">
      <div className="case-hero-copy">
        <p className="case-eyebrow">UX/UI CASE STUDY <span>·</span> GROUP 3 <span>·</span> ACADEMIC PROJECT</p>
        <h1>Moodle LMS<br /><em>UX/UI Redesign</em></h1>
        <p className="case-hero-summary">From a cultural-probe study of students&apos; everyday Moodle experience to a high-fidelity design system and a deployed frontend.</p>
        <div className="case-hero-chips"><span>UI/UX Design</span><span>UX Research</span><span>Product Design</span></div>
        <div className="case-hero-meta"><div><span>MY ROLE</span><strong>UI/UX Design and Research Contributor</strong></div><div><span>PROJECT TYPE</span><strong>Academic Group Project · Group 3</strong></div></div>
        <div className="case-hero-actions"><a className="case-button case-button-primary" href={liveUrl} target="_blank" rel="noopener noreferrer">View Live Project <ExternalLink size={16} /></a><a className="case-button case-button-light" href={pdfUrl} target="_blank" rel="noopener noreferrer">Open Case Study PDF <FileText size={16} /></a><a className="case-download" href={pdfUrl} download="Moodle_UX_UI_Final_Case_Study.pdf"><Download size={15} /> Download PDF</a></div>
      </div>
      <div className="case-hero-art"><div className="case-art-note"><span>STUDENT EXPERIENCE</span><strong>Less hunting.<br />More learning.</strong><span className="case-art-line" /></div><div className="case-art-image"><img src="/projects/moodle-dashboard.png" alt="Actual dashboard screenshot from the deployed SPIT Moodle Autonomy 2.0 prototype" /></div><p className="case-image-caption">Live prototype · dashboard capture</p></div>
    </section>

    <div className="case-proof-strip"><div><strong>7</strong><span>Figma screens</span></div><div><strong>3</strong><span>Cultural-probe activities</span></div><div><strong>7</strong><span>Journey stages</span></div><div><strong>2</strong><span>Recorded digital responses</span></div></div>

    <section id="overview" className="case-section overview-section"><div className="case-container"><SectionLabel number="01" eyebrow="PROJECT OVERVIEW" title="Designing around the next academic action" intro="Moodle is where students receive deadlines, find course material and submit work. This redesign reorganises the student-facing experience around what needs attention next." />
      <div className="overview-grid"><article><span>BACKGROUND</span><p>Students use Moodle several times a week, often under deadline pressure. The team&apos;s first assignment, “My Moodle Diary”, captured emotions, journeys and wishes.</p></article><article><span>TARGET AUDIENCE</span><p>College students in the B.Tech, Sardar Patel Institute of Technology context, using Moodle for course materials, assignments, announcements, deadlines and grades.</p></article><article><span>SCOPE</span><p>Student-facing frontend: dashboard, courses, course page, deadlines hub, submission, grades and profile. Instructor and admin views are out of scope.</p></article><article><span>FINAL PRODUCT</span><p>Seven high-fidelity Figma screens, a design system with tokens, and a frontend-only deployed prototype with light and dark themes.</p></article></div>
      <div className="team-note"><span>GROUP 3 · DOCUMENTED TEAM</span><p>Devansh Sarda · Shreyash Singh · Preetish Kulkarni · Omkar Jadhav · Raushan Kumar Singh · Aniruddh Saraf · Dwayne Fernandes</p><small>Individual team roles and calendar dates were not recorded in the source files.</small></div>
    </div></section>

    <section id="problem" className="case-section problem-section"><div className="case-container"><SectionLabel number="02" eyebrow="PROBLEM DEFINITION" title="Useful, but often stressful to navigate" intro="The study found recurring friction around finding work, understanding deadlines and knowing what happens after submission." />
      <div className="problem-grid"><article><span className="problem-number">01</span><h3>Finding assignment details</h3><p>Students described searching for the right course and assignment page. Participant 1 rated finding details Difficult; Participant 2 rated it Okay.</p><Evidence>DOCUMENTED · ACTIVITY 2 + LETTERS</Evidence></article><article><span className="problem-number">02</span><h3>File upload limitations</h3><p>The team report identifies errors above 2 MB. Both recorded participants rated the act of uploading Easy, so the evidence points to size restrictions rather than everyday upload difficulty.</p><Evidence>DOCUMENTED · TEAM INSIGHT, QUALIFIED BY PROBE RATINGS</Evidence></article><article><span className="problem-number">03</span><h3>Unclear deadline reminders</h3><p>One participant named deadlines as stressful; the recorded suggestions asked for clear deadlines and better reminders.</p><Evidence>DOCUMENTED · PARTICIPANT RESPONSES</Evidence></article></div>
      <blockquote className="research-quote"><p>“Moodle is useful, but sometimes finding assignments and details is confusing.”</p><cite>Probe participant 1 · Activity 2 <Evidence>DOCUMENTED</Evidence></cite></blockquote>
      <div className="question-panel"><span>DESIGN CHALLENGE</span><p>How might we help students see what is due, find the right place in seconds and submit with confidence—so Moodle feels calm instead of stressful?</p><small>Project goals: surface the most urgent deadline on the first screen · reach a course or assignment in two clicks or fewer · make submission forgiving · build a reusable design system.</small></div>
    </div></section>

    <section id="research" className="case-section research-section"><div className="case-container"><SectionLabel number="03" eyebrow="RESEARCH PROCESS" title="A diary study, not just a survey" intro="The cultural-probe kit invited students to notice, map and write about real moments with Moodle." />
      <div className="research-intro-grid"><div className="research-question"><span>RESEARCH QUESTION · DOCUMENTED</span><p>How do students experience Moodle in their everyday academic life, and what emotions, frustrations and expectations shape their interaction with it?</p></div><div><h3>Collect → transcribe → code → cluster → theme</h3><p>Letters were coded by tone (positive, negative, mixed) and by theme. The report records two completed digital probe responses and one photographed fieldwork participant.</p></div></div>
      <div className="activity-grid"><article><span>ACTIVITY 01 · EMOTIONS</span><h3>If Moodle Had Feelings</h3><p>Pick one of ten emotions, explain why, draw Moodle as a character, and describe it in one word.</p><small>What it reveals: emotional context that can be difficult to express directly.</small></article><article><span>ACTIVITY 02 · EXPERIENCES</span><h3>My Moodle Journey</h3><p>Rate seven assignment stages—receive, open, find course, find details, upload, submit, wait for feedback—as Easy, Okay or Difficult.</p><small>What it reveals: moments of effort across a real academic task.</small></article><article><span>ACTIVITY 03 · EXPECTATIONS</span><h3>Dear Moodle...</h3><p>Write a letter, then list what is liked, frustrating, suggested and hoped for.</p><small>What it reveals: students&apos; own words, expectations and tone.</small></article></div>
      <div className="fieldwork-block"><div><span>FIELDWORK VISUAL · SOURCE PDF, PAGE 7</span><h3>Participants used Moodle as usual, then reflected on what happened.</h3><p>The original case study includes fieldwork photographs and the recorded responses. Open the PDF page to see those source images and response crops.</p><button className="inline-open" onClick={() => openPage(7, 'Fieldwork and recorded responses', '/projects/moodle-fieldwork-page-07.jpg')}>Enlarge source page <ArrowRight size={15} /></button></div><button className="fieldwork-preview" onClick={() => openPage(7, 'Fieldwork and recorded responses', '/projects/moodle-fieldwork-page-07.jpg')} aria-label="Enlarge original fieldwork photographs from PDF page 7"><iframe src={`${pdfUrl}#page=7&toolbar=0&navpanes=0&view=FitH`} title="Original fieldwork photographs and response images from the PDF" loading="lazy" tabIndex={-1} /><span>Original report page 7 · open</span></button></div>
      <div className="limitations-note"><strong>LIMITATIONS, STATED UP FRONT</strong><p>Very small sample; self-reported and retrospective data; completion depth varies; drawings and metaphors need interpretation. Findings are directional. Neither recorded response mentions mobile use, accessibility needs or group work.</p></div>
    </div></section>

    <section id="insights" className="case-section insights-section"><div className="case-container"><SectionLabel number="04" eyebrow="RESEARCH INSIGHTS" title="Evidence, then opportunity" intro="Findings are kept distinct from interpretation and proposed design responses." />
      <div className="insight-list">{[
        ['01', 'File upload limits cause frustration', 'Team insight slide identifies errors above 2 MB; both logged respondents rated uploading Easy.', 'Show the upload limit before file selection and make errors actionable.'],
        ['02', 'Students need clear deadline reminders', 'Participant 2 named deadlines as frustrating; Participant 1 asked for clear deadlines and better reminders.', 'Bring the next urgent deadline forward and pair it with a clear next step.'],
        ['03', 'Finding assignments takes time', 'Finding assignment details was rated Difficult by P1 and Okay by P2; navigation and search were recurring themes.', 'Put assignments on the dashboard and make course structure scannable.'],
        ['04', 'Waiting for feedback is the hardest stage', 'Both participants rated waiting for marks or feedback Difficult; P2 mentioned delayed feedback.', 'Make submission status visible and surface feedback beside the work.'],
        ['05', 'Notifications need signal, not volume', 'P2 liked notifications but also named too many notifications; P1 asked for better notifications.', 'Prioritise important alerts and give notices clear labels.'],
        ['06', 'Useful, but emotionally taxing', 'P1 was Frustrated and P2 Stressed; both letters also ended positively about Moodle.', 'Keep familiar structure while making the interface calmer and clearer.'],
      ].map(([number, title, evidence, opportunity]) => <article key={number} className="insight-row"><span className="insight-no">{number}</span><div><Evidence>DOCUMENTED</Evidence><h3>{title}</h3><p>{evidence}</p></div><div className="opportunity"><span>DESIGN OPPORTUNITY</span><p>{opportunity}</p></div></article>)}</div>
      <div className="ratings"><div className="ratings-title"><span>ACTIVITY 2 · DOCUMENTED</span><h3>Where did the journey feel difficult?</h3><p>Difficulty score = Easy 0, Okay 1, Difficult 2, summed across two participants (maximum 4).</p></div>{journey.map((item, index) => { const scores = { Easy: 0, Okay: 1, Difficult: 2 }; const score = scores[item.p1 as keyof typeof scores] + scores[item.p2 as keyof typeof scores]; return <div className="rating-line" key={item.stage}><span>{String(index + 1).padStart(2, '0')}</span><strong>{item.stage}</strong><span>{item.p1} / {item.p2}</span><div className="rating-track"><i style={{ width: `${Math.max(8, score / 4 * 100)}%` }} /></div><b>{score}/4</b></div> })}</div>
    </div></section>

    <section id="personas" className="case-section personas-section"><div className="case-container"><SectionLabel number="05" eyebrow="PERSONAS & EMPATHY" title="Three lenses on the student experience" intro="Composite personas extend the small probe dataset with plausible context; they are illustrative, not real participants." />
      <div className="persona-grid">{[
        { initials: 'AM', name: 'Aarav Mehta', role: '21 · Final-year Computer Engineering · Div A · lives on campus', archetype: 'The Deadline Juggler', quote: '“I just want to know what is due next, and that my file went through.”', goals: 'Never miss a lab or ISE deadline; keep marks and feedback in sight; spend time on work, not on finding it.', frictions: 'Several submissions land in one week; cannot see the most urgent task at a glance; waits for feedback without status.' },
        { initials: 'SI', name: 'Sneha Iyer', role: '19 · Second-year Information Technology · enrolled in 6 courses', archetype: 'The Lost Navigator', quote: '“Moodle is useful, but I keep searching for where things are.”', goals: 'Find the right course and assignment fast; understand instructions the first time; feel confident after submitting.', frictions: 'Unsure which course page holds an assignment; long pages and unclear hierarchy; technical issues without explanation.' },
        { initials: 'RS', name: 'Rohan Shetty', role: '22 · Final-year student · commutes from the suburbs by train', archetype: 'The Last-minute Mobile Submitter', quote: '“If it fails five minutes before the deadline, I panic.”', goals: 'Submit from a phone when time is short; upload scanned PDFs; get proof the submission was received.', frictions: 'File-size limits reject big scans; small touch targets and dense pages; no receipt creates doubt.' },
      ].map((persona) => <article className="persona-card" key={persona.initials}><div className="persona-top"><span>{persona.initials}</span><Evidence type="illustrative">ILLUSTRATIVE</Evidence></div><h3>{persona.name}</h3><p className="persona-role">{persona.role}</p><p className="persona-archetype">{persona.archetype}</p><blockquote>{persona.quote}</blockquote><div className="persona-detail"><span>GOALS</span><p>{persona.goals}</p></div><div className="persona-detail"><span>FRICTIONS</span><p>{persona.frictions}</p></div></article>)}</div>
      <div className="empathy-board"><div className="empathy-title"><Evidence>DOCUMENTED QUOTES · INFERRED THOUGHTS</Evidence><h3>Empathy map · deadline day</h3><p>Composite of the two recorded responses, extended with reasonable assumptions.</p></div><div className="empathy-quadrants"><article><span>SAYS · DOCUMENTED</span><p>“Sometimes navigation is confusing, but overall you are useful.”</p><p>“Sometimes deadlines and notifications feel stressful.”</p></article><article><span>THINKS · INFERRED</span><p>“Where was that assignment again?”</p><p>“Did my file actually upload?”</p><p>“Which deadline is first?”</p></article><article><span>DOES · DOCUMENTED + INFERRED</span><p>Opens Moodle, hunts for the right course, scans for the due date, submits and checks back for marks.</p></article><article><span>FEELS · DOCUMENTED</span><p>Frustrated finding assignments and details.</p><p>Stressed by deadlines and multiple assignments.</p><p>Relief when submission is easy; uncertain while waiting for feedback.</p></article></div><div className="empathy-foot"><div><span>PAINS</span><p>Hard-to-find details · weak deadline cues · upload restrictions · delayed feedback · too many undifferentiated notifications.</p></div><div><span>GAINS</span><p>Everything in one place · easy online submission · clear deadlines · better search · faster feedback · a simple interface.</p></div></div></div>
    </div></section>

    <section id="journey" className="case-section journey-section"><div className="case-container"><SectionLabel number="06" eyebrow="USER JOURNEY MAP" title="One assignment, seven stages" intro="Stage ratings are transcribed from the My Moodle Journey activity. The design response is shown beside the pain point that shaped it." />
      <div className="journey-legend"><span><i className="legend-easy" /> Easy</span><span><i className="legend-okay" /> Okay</span><span><i className="legend-hard" /> Difficult</span></div>
      <div className="journey-grid">{journey.map((step, index) => <article className="journey-card" key={step.stage}><div className="journey-card-top"><span>0{index + 1}</span><span>{step.p1} · {step.p2}</span></div><h3>{step.stage}</h3><p>{step.action}</p><div className="journey-cell"><span>TOUCHPOINT</span><p>{step.touchpoint}</p></div><div className="journey-cell"><span>PAIN POINT</span><p>{step.pain}</p></div><div className="journey-response"><span>DESIGN RESPONSE</span><p>{step.response}</p></div></article>)}</div>
      <p className="evidence-footnote"><Evidence>DOCUMENTED RATINGS</Evidence> · The team insight on 2 MB file errors is separately qualified: both participants said uploading itself was Easy.</p>
    </div></section>

    <section id="structure" className="case-section structure-section"><div className="case-container"><SectionLabel number="07" eyebrow="INFORMATION ARCHITECTURE" title="A shallow path to the next task" intro="The redesigned hierarchy is based on the Figma frames and the deployed navigation. The report describes three levels to reach any task." />
      <div className="ia-root">SPIT Moodle · Autonomy 2.0 <span>Global search · notifications · WhatsApp sync · theme toggle · skip-to-content</span></div>
      <div className="ia-grid">{[
        ['Dashboard', 'Welcome + semester stats', 'Priority deadline strip', 'Upcoming submissions + quizzes', 'Quick materials · calendar · notices · file vault'],
        ['My Courses', 'Enrolment + course stats', 'Filter chips + sort', 'Course cards', 'Downloads · office hours · attendance'],
        ['Course page', 'Lab experiments + submissions', 'Lecture notes + slides', 'Announcements · marks + competencies', 'Faculty · utilities'],
        ['Upcoming Deadlines & Tasks', 'Stats + auto-reminders', 'Status + subject filters', 'Active deliverable cards', 'Past submissions + feedback'],
        ['Submission page', 'Instructions + criteria', 'File submission area', 'Honor declaration + receipt', 'Status timeline + rubric'],
        ['Grades & Performance', 'Projected SGPA + CGPA', 'Credits + course grade list', 'Score splits + analytics', 'FIGMA ONLY · not found in deployed navigation'],
        ['Profile', 'Academic standing', 'Modules + credentials', 'Contact + mobile app pair', 'FIGMA ONLY · not found in deployed navigation'],
      ].map((node) => <article className="ia-node" key={node[0]}><h3>{node[0]}</h3><ul>{node.slice(1).map((item) => <li key={item}>{item}</li>)}</ul></article>)}</div>
      <div className="flows-grid"><article><span>USER FLOW 01 · FIND & SUBMIT</span><div className="flow-steps"><b>Dashboard</b><i>→</i><b>Assignment visible?</b><i>→</i><b>Upload / Submit</b><i>→</i><b>Receipt</b></div><p>Alternate route: My Courses → course tab → assignment. Error path: file over limit → show limit and retry.</p></article><article><span>USER FLOW 02 · DEADLINES & FEEDBACK</span><div className="flow-steps"><b>Priority banner</b><i>→</i><b>Open task</b><i>→</i><b>Graded?</b><i>→</i><b>View feedback</b></div><p>Calendar markers, the deadlines hub and department notices provide other entry points.</p></article><article><span>USER FLOW 03 · FIND MATERIALS</span><div className="flow-steps"><b>Dashboard quick access</b><i>→</i><b>Course or material</b><i>→</i><b>1-click download</b></div><p>Filter and sort courses when the student does not already know where to look.</p></article></div>
    </div></section>

    <section id="design" className="case-section design-section"><div className="case-container"><SectionLabel number="08" eyebrow="IDEATION & DESIGN DECISIONS" title="Every interface decision traces back" intro="Research themes were translated into calmer hierarchy, visible status and fewer steps." />
      <div className="decision-grid">{[
        ['Deadlines are unclear', 'Priority strip under the welcome header, exact countdown and one primary action.'],
        ['Finding assignments takes time', 'Upcoming list on the dashboard; course cards, filters and structured tabs.'],
        ['Upload limits cause stress', 'Drop zone shows limits and accepted formats before choosing a file.'],
        ['Feedback wait is hardest', 'Status timeline and feedback surfaced beside submissions and grades.'],
        ['Notifications overwhelm', 'Notice rail uses source labels and timestamps; calendar has a clear legend.'],
      ].map(([insight, solution], index) => <article key={insight}><span>0{index + 1}</span><div><small>INSIGHT</small><h3>{insight}</h3></div><ArrowRight size={19} /><div><small>DESIGN RESPONSE</small><p>{solution}</p></div></article>)}</div>
      <div className="principles"><span>DESIGN PRINCIPLES</span><div>{['Urgency first', 'Recognition over recall', 'Visible status', 'Error prevention', 'Calm hierarchy', 'One primary action'].map((item) => <span key={item}><Check size={14} />{item}</span>)}</div></div>
      <div className="evolution"><span>DESIGN EVOLUTION · DOCUMENTED</span><div><article><b>01</b><h3>Research artefact</h3><p>My Moodle Diary probe website and printed concept supported the cultural-probe study.</p></article><article><b>02</b><h3>Figma high-fidelity redesign</h3><p>Seven 1280 px frames used a calmer product direction, a blue authority colour, white cards and semantic status colours.</p></article><article><b>03</b><h3>Deployed frontend prototype</h3><p>Five routes implemented in the frontend, with light and dark themes and a ⌘K search entry.</p></article></div><small>No low-fidelity wireframes or earlier iterations were included in the source materials, so none are recreated here.</small></div>
    </div></section>

    <section id="screens" className="case-section screens-section"><div className="case-container"><SectionLabel number="09" eyebrow="FINAL UI SCREENS" title="Seven screens, one system" intro="Figma pages below are rendered directly from the supplied PDF. Click any page to open it larger. The dashboard image above is an actual capture of the live prototype." />
      <div className="screens-grid">{screens.map((screen) => <PdfPageCard key={screen.page} {...screen} onOpen={openPage} />)}</div>
      <div className="gallery-note"><strong>FIGMA VS DEPLOYED</strong><p>Dashboard, My Courses, Course page, Deadlines hub and Submission are shown in the deployed frontend. Grades and Profile appear in Figma but were not found in deployed navigation. Upload, compression, reminders and receipt are UI demonstrations with sample data, not backend workflows.</p></div>
    </div></section>

    <section id="system" className="case-section system-section"><div className="case-container"><SectionLabel number="10" eyebrow="UI KIT & DESIGN SYSTEM" title="A measured, reusable visual language" intro="Token values were read from the Figma fills and usage. Contrast failures in the original system are called out rather than hidden." />
      <div className="palette-grid"><div className="color-swatch primary-swatch"><span>PRIMARY</span><strong>#0051D5</strong><small>Buttons · links</small></div><div className="color-swatch surface-swatch"><span>APP SURFACE</span><strong>#F8F9FF</strong><small>Page background</small></div><div className="color-swatch card-swatch"><span>CARD</span><strong>#FFFFFF</strong><small>Content surface</small></div><div className="color-swatch tint-swatch"><span>PRIMARY TINT</span><strong>#E5EEFF</strong><small>Chips · tiles</small></div><div className="color-swatch success-swatch"><span>SUCCESS</span><strong>#10B981</strong><small>Graded · on-time</small></div><div className="color-swatch warning-swatch"><span>WARNING</span><strong>#F59E0B</strong><small>Draft · pending</small></div><div className="color-swatch danger-swatch"><span>DANGER</span><strong>#EF4444</strong><small>Urgent · overdue</small></div></div>
      <div className="type-space-grid"><article className="type-specimen"><span>TYPE · EXTRACTED FROM FIGMA</span><h3>Plus Jakarta Sans <small>Headings · numbers</small></h3><p>Inter <small>Interface · body copy</small></p><div className="type-scale"><b>36 / 44 <small>Stat</small></b><b>28 / 36 <small>Display</small></b><b>22 / 30 <small>Title</small></b><b>14 / 22 <small>Body</small></b></div></article><article className="spacing-specimen"><span>SPACING & SHAPE TOKENS</span><div className="space-list">{[['2', 2], ['4', 4], ['8', 8], ['12', 12], ['16', 16], ['24', 24], ['32', 32], ['48', 48], ['64', 64]].map(([label, size]) => <div key={label}><b>{label}px</b><i style={{ width: `${Number(size) * 2}px` }} /></div>)}</div><div className="radius-list"><span>4 px</span><span>8 px</span><span>12 px</span><span>16 px</span><span>9999 px</span></div></article></div>
      <div className="component-specimens"><article><span>BUTTONS</span><div><b>Submit Now <ArrowRight size={14} /></b><i>Upload</i><u>Download</u></div></article><article><span>STATUS CHIPS</span><div><i className="chip-warning">Due in 18 Hours</i><i className="chip-blue">Draft Saved</i><i className="chip-green">Graded: 28 / 30</i></div></article><article><span>CARDS & UPLOAD</span><div className="mini-task"><b>ISE2 DWM PRACTICAL</b><small>Not Submitted · Due in 18 hrs</small><i>Upload</i></div></article></div>
      <div className="contrast-callout"><strong>ACCESSIBILITY FINDING · DOCUMENTED</strong><p>Measured contrast in the source tokens flagged muted text (4.46:1), success text on success surface (2.41:1), warning text on warning surface (2.07:1), danger text on danger surface (3.44:1), and disabled text (1.70:1) as failing WCAG AA for normal text. The report proposes darker semantic text shades while retaining brighter icon and fill colours.</p></div>
    </div></section>

    <section id="reflection" className="case-section reflection-section"><div className="case-container"><SectionLabel number="11" eyebrow="REFLECTION & NEXT STEPS" title="What the process taught us" intro="The probe shaped the interface—and made the limits of a small study visible." />
      <div className="reflection-grid"><article><span>WHAT THE TEAM LEARNED</span><p>Cultural probes surface emotion that direct questions can miss. Even two honest responses can point toward clear hotspots. A design system is easier to defend than a set of disconnected screens.</p></article><article><span>CHALLENGES & LIMITATIONS</span><p>Very small probe sample; no usability test of the redesign; no preserved early wireframes; the deployed prototype is frontend-only and uses sample data.</p></article><article><span>FUTURE OPPORTUNITIES · PROPOSED</span><p>Usability-test with students; fix contrast and focus states; add mobile layouts and notification preferences; ship Grades and Profile routes; unify sample data and upload limits.</p></article><article><span>MEASURES TO TRACK · PROPOSED, NOT MEASURED</span><p>Time to find the next deadline · clicks to open an assignment · upload failure rate · self-rated stress at the feedback stage.</p></article></div>
      <div className="closing-quote"><p>“Understanding the everyday experience was the first step toward designing a better one.”</p><span>GROUP 3 · MOODLE LMS UX/UI REDESIGN</span></div>
    </div></section>

    <section className="case-final-cta"><div className="case-container"><span>THE PROTOTYPE</span><h2>See the redesigned student experience.</h2><p>Open the frontend prototype or read the complete 43-page case study.</p><div><a className="case-button case-button-primary" href={liveUrl} target="_blank" rel="noopener noreferrer">View Live Moodle Project <ExternalLink size={16} /></a><a className="case-button case-button-light" href={pdfUrl} download="Moodle_UX_UI_Final_Case_Study.pdf"><Download size={16} /> Download Complete Case Study PDF</a><a className="case-download" href={pdfUrl} target="_blank" rel="noopener noreferrer">Open PDF in a new tab <ArrowRight size={15} /></a></div></div></section>
    <footer className="case-footer"><Link href="/#projects"><ArrowLeft size={14} /> Back to portfolio</Link><span>DEVANSH SARDA · GROUP 3</span><a href={liveUrl} target="_blank" rel="noopener noreferrer">Moodle prototype <ExternalLink size={13} /></a></footer>
    <Lightbox page={lightbox?.page ?? null} title={lightbox?.title ?? ''} image={lightbox?.image ?? ''} onClose={() => setLightbox(null)} />
  </main>
}
