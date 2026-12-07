/* ---------- content. Edit here to update the page. ----------
   Add hidden: true to any entry to take it off the page without deleting it.
   [Brackets] show as placeholders. */
const ROOM_URL = 'room/#door';
const ROOM_READY = true;   // true: About me opens the best-experience dialog, then the room; false takes the room offline and About me says "Coming soon!" again
const EMAIL = 'vido.6123@gmail.com';
const GITHUB = 'https://github.com/havido';
const LINKEDIN = 'https://www.linkedin.com/in/vi-h-do/';
const RESUME_URL = 'ViDo_Resume.pdf';   // the PDF sits next to this page; set to null to show Resume as "coming soon"
const STATUS = 'Open to New Grad SWE opportunities';
const INTRO = [   // one line each; the "Next, I’ll be interning at…" line is added from the incoming WORK entries
  'I’m a Software Engineer studying Computer Science at the University of British Columbia, graduating in December 2027.',
  'I have experience in building resilient distributed systems and scalable backend infrastructure through my internships at Wealthsimple, Mastercard, and Mercury.',
];
const OPEN_TO = 'I’m open to Entry Level SWE opportunities!';
const ABOUT = 'I like hiking, climbing, biking (all things nature), music, and trying out new hobbies. Wanna see more?';
const WORK = [   // newest first; year drives the odometer
  { org: 'NVIDIA', logo: 'nvidia', role: 'Software Engineer Intern', team: 'DGXC Storage', when: 'Summer 2027', year: 2027, where: 'Santa Clara, CA, United States', incoming: true,
    text: 'Coming soon!' },
  { org: 'HubSpot', logo: 'hubspot', role: 'Software Engineer Intern', team: 'Plan Forecast Measure', when: 'Spring 2027', year: 2027, where: 'Cambridge, MA, United States', incoming: true,
    text: 'Coming soon!' },
  { org: 'Wealthsimple', logo: 'wealthsimple', role: 'Software Engineer Intern', team: 'Platform Experience', when: 'Sept – Dec 2026', year: 2026, where: 'Toronto, ON, Canada',
    text: 'Contributes to building the service scorecards, reliability guardrails, and incident-response tooling that keep Wealthsimple’s production services dependable at scale. Partners with product groups to investigate incidents and turn postmortems into shared, fleet-wide safeguards.',
    stack: ['Ruby', 'JVM', 'Prism (WebAssembly)', 'Gradle', 'Maven', 'LLMs'] },
  { org: 'Mastercard', logo: 'mastercard', role: 'Software Engineer Intern', team: 'Event Framework', when: 'May – Aug 2026', year: 2026, where: 'Vancouver, BC, Canada',
    text: 'Worked on building the foundational SDKs, runtimes, and reactive messaging platforms powering Mastercard’s core payment networks. Focused on resilient, low-latency event-driven infrastructure engineered to handle large-scale distributed failures.',
    stack: ['Java', 'Kafka 4 (KRaft)', 'Protobuf', 'NATS JetStream', 'Jenkins', 'Ansible'] },
  { org: 'Mercury', logo: 'mercury', role: 'Software Engineer Intern', team: 'Engineering Excellence', when: 'Jan – May 2026', year: 2026, where: 'Remote, Canada',
    text: 'Designed hands-on technical curricula, internal onboarding workflows, and developer resources for Mercury’s engineering organization. Focused on scaling engineering craft and helping new hires ramp up on core technologies like Haskell, Postgres, and Nix.',
    stack: ['Haskell', 'Slack'] },
  { org: 'Sanofi', logo: 'sanofi', role: 'Data Analyst Intern', team: 'Smart Factory', when: 'Sept – Dec 2025', year: 2025, where: 'Toronto, ON, Canada',
    text: 'Worked on continuous improvement, process engineering, and capital project execution within Portfolio Management at Sanofi’s Toronto vaccine manufacturing site. Leveraged data analysis and operational tooling to support site strategy and major initiatives.',
    stack: ['Snowflake', 'SQL', 'Power BI', 'DAX'] },
  { org: 'University of British Columbia', logo: 'ubc', role: 'Undergraduate Teaching Assistant', team: 'Computer Science', when: 'Jul 2024 – Apr 2025', year: 2024, where: 'Vancouver, BC, Canada',
    text: 'Led labs and office hours for UBC’s Models of Computation course (CPSC 121), teaching formal proofs, boolean logic, finite state machines, and digital circuits. Sped up grading by over 50% for 500+ students a term with pytest autograders on PrairieLearn.',
    stack: ['Python', 'pytest', 'PrairieLearn'] },
];
const OTHERS = [   // newest first: leadership and clubs; keep text under 10 words
  { org: 'UBC BizTech', role: 'Senior Developer', when: 'Apr – Aug 2026', where: 'Vancouver, BC, Canada',
    text: 'Helped build full-stack club software and event infrastructure.' },
  { org: 'UBC Computer Science Student Society', role: 'Internal Officer & Volunteering Officer', when: 'Sept 2024 – Apr 2026', where: 'Vancouver, BC, Canada',
    text: 'Ran lounge operations, student support, and internal events.' },
  { org: 'UBC Arts Undergraduate Society', role: 'Web Developer', when: 'Jul – Dec 2025', where: 'Vancouver, BC, Canada',
    text: 'Maintained the club’s Wix website.' },
  { org: 'UBC Vietnamese Student Association', role: 'Event Coordinator', when: 'Aug 2023 – Jan 2024', where: 'Vancouver, BC, Canada',
    text: 'Organized Icebreaker, Halloween, and Tết for 100+ attendees.' },
  { org: 'Multiple restaurants including Subway', role: 'Server, Front of House & Sandwich Artist', when: 'Nov 2021 – Aug 2023',
    text: 'Sometimes I made food, sometimes I mixed cocktails, sometimes I served food.' },
  { org: 'A boba shop', role: 'Boba Barista', when: 'Mar 2022 – Jun 2023',
    text: 'Made boba and took customers’ orders.' },
  { org: 'UBCO Mental Health Awareness and Advocacy Club', role: 'Undergraduate Student Representative', when: 'Oct 2022 – Apr 2023', where: 'Kelowna, BC, Canada',
    text: 'Raised mental health awareness across the student body.' },
  { org: 'Many English learning centres', role: 'English Teacher & Teaching Assistant', when: 'Mar – Aug 2022',
    text: 'Taught English to Vietnamese learners, including kids.' },
  { org: 'Norwood Morialta High School', role: 'International Committee Leader', when: 'Jan – Nov 2021', where: 'Adelaide, SA, Australia',
    text: 'Supported international students and organized cultural events.' },
  { org: 'Gia Định High School', role: 'Club Festival Committee Lead', when: 'Jul – Sep 2019',
    text: 'Led a club festival of 20+ clubs for 2,000+ students.' },
  { org: 'Hoa Phượng Đỏ Summer Volunteer Campaign', role: 'Event Coordinator Volunteer', when: 'May – Aug 2019',
    text: 'Organized educational science fairs for students in elementary schools across Ho Chi Minh City.' },
  { org: 'Gia Định High School Prom Committee', role: 'Financial Assistant', when: 'Mar – Aug 2019',
    text: 'Managed finances for a prom of nearly 400 guests.' },
  { org: 'Gia Định High School English Club', role: 'Event Coordinator', when: 'Jan – Apr 2019',
    text: 'Organized events promoting English learning across the school.' },
];
const PROJECTS = [
  { name: 'Stocker', event: 'cmd-f 2026', award: 'UBC CS Hub Award', url: 'https://devpost.com/software/stocker-haku9v',
    text: 'Built a distributed real-time AI stock sentiment platform using Next.js, Supabase, Upstash Redis, FinBERT, and a GCP worker.',
    stack: 'Next.js · Supabase · Upstash Redis · FinBERT · GCP' },
  { name: 'VibeSense', event: 'nwHacks 2026', award: 'Best Use of Presage', url: 'https://devpost.com/software/vibesense',
    text: 'Engineered a real-time application translating live facial expressions into dynamic, responsive audio patterns.' },
  { name: 'ReMakeIt!', event: 'UBC CIC x AWS GenAI Hackathon 2024', award: '2nd Place', url: 'https://github.com/snehamungre/GenHack',
    text: 'Built a serverless AWS app that analyzes uploaded item photos with Claude 3 Haiku on Bedrock and generates customized suggestions.',
    stack: 'Python · Bedrock · EC2 · S3 · Lambda' },
  { name: 'PCB – Protect the Canadian Bird', event: 'Hack the North 2026', url: 'https://devpost.com/software/pcb-protect-the-canadian-bird',
    text: 'Created a hardware-software 3D printed circuit board puzzle combining custom KiCad PCB design with a Vercel-deployed web application.',
    stack: 'KiCad · 3D printing · Vercel' },
  { name: 'LipSync', event: 'TELUS Hackathon 2026',
    text: 'Prototyped an edge-AI visual speech recognition interface pairing MediaPipe Face Mesh tracking with local LLMs.',
    stack: 'MediaPipe Face Mesh · Local LLMs' },
  { name: 'Birthday game for boyfriend', event: 'Personal project',
    text: 'Made a pixel graphics style game as a birthday gift for my boyfriend. It’s a private gift, so I won’t release it, but snippets and cuts will be revealed in a future blog!' },
  { name: 'Virtual Cookbook', event: 'Sept – Dec 2023', url: 'https://github.com/havido/Cookbook-Application',
    text: 'Developed a fully tested Java Swing cookbook app with 7 user stories, 100% unit test coverage, and JSON-based persistence.',
    stack: 'Java · JUnit · Java Swing' },
  { name: "Vi's Room", event: 'This site', hidden: true,   // hidden for now; remove hidden to show it again
    text: 'A first-person 3D room behind the About button, painted in real time with a custom oil-paint shader.',
    stack: 'Three.js · GLSL · Web Audio', url: ROOM_URL },
];
/* ---------- helpers ---------- */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const fmt = s => esc(s).replace(/\[([^\]]+)\]/g, '<span class="ph">[$1]</span>');
const css = name => getComputedStyle(document.documentElement).getPropertyValue(name).trim();
const clockFmt = new Intl.DateTimeFormat('en-US', { hour: 'numeric', minute: '2-digit', timeZone: 'America/Toronto', timeZoneName: 'short' });   // e.g. 3:42 PM EST (EDT in summer)
const tickClock = () => $$('[data-clock]').forEach(el => { el.textContent = clockFmt.format(new Date()); });
const lock = on => { document.documentElement.style.overflow = on ? 'hidden' : ''; };

/* ---------- company logos: inline SVG marks (Simple Icons / SVG Logos, CC0; Wealthsimple, Mercury and Sanofi
   from their own sites; UBC’s crest from Wikimedia Commons). Dark parts use currentColor so they read in both themes. ---------- */
const LOGOS = {
  nvidia: '<svg viewBox="-0.48 3.58 24.96 16.83" width="51.9" height="35.0"><path d="M8.948 8.798v-1.43a6.7 6.7 0 0 1 .424-.018c3.922-.124 6.493 3.374 6.493 3.374s-2.774 3.851-5.75 3.851c-.398 0-.787-.062-1.158-.185v-4.346c1.528.185 1.837.857 2.747 2.385l2.04-1.714s-1.492-1.952-4-1.952a6.016 6.016 0 0 0-.796.035m0-4.735v2.138l.424-.027c5.45-.185 9.01 4.47 9.01 4.47s-4.08 4.964-8.33 4.964c-.37 0-.733-.035-1.095-.097v1.325c.3.035.61.062.91.062 3.957 0 6.82-2.023 9.593-4.408.459.371 2.34 1.263 2.73 1.652-2.633 2.208-8.772 3.984-12.253 3.984-.335 0-.653-.018-.971-.053v1.864H24V4.063zm0 10.326v1.131c-3.657-.654-4.673-4.46-4.673-4.46s1.758-1.944 4.673-2.262v1.237H8.94c-1.528-.186-2.73 1.245-2.73 1.245s.68 2.412 2.739 3.11M2.456 10.9s2.164-3.197 6.5-3.533V6.201C4.153 6.59 0 10.653 0 10.653s2.35 6.802 8.948 7.42v-1.237c-4.84-.6-6.492-5.936-6.492-5.936z" fill="#76b900"/></svg>',
  hubspot: '<svg viewBox="0.07 -0.48 23.86 24.96" width="33.5" height="35.0"><path d="M18.164 7.93V5.084a2.198 2.198 0 001.267-1.978v-.067A2.2 2.2 0 0017.238.845h-.067a2.2 2.2 0 00-2.193 2.193v.067a2.196 2.196 0 001.252 1.973l.013.006v2.852a6.22 6.22 0 00-2.969 1.31l.012-.01-7.828-6.095A2.497 2.497 0 104.3 4.656l-.012.006 7.697 5.991a6.176 6.176 0 00-1.038 3.446c0 1.343.425 2.588 1.147 3.607l-.013-.02-2.342 2.343a1.968 1.968 0 00-.58-.095h-.002a2.033 2.033 0 102.033 2.033 1.978 1.978 0 00-.1-.595l.005.014 2.317-2.317a6.247 6.247 0 104.782-11.134l-.036-.005zm-.964 9.378a3.206 3.206 0 113.215-3.207v.002a3.206 3.206 0 01-3.207 3.207z" fill="#ff7a59"/></svg>',
  wealthsimple: '<svg viewBox="-10.00 -10.00 520.00 319.81" width="55.0" height="33.9"><path d="M393.78,0h106.22v13.45c-12.14,5.73-23.86,14.88-32.5,26.34-8.1,9.84-22.09,35.34-29.81,53.05-1.85,4.06-94.47,206.97-94.47,206.97h-8.56l-76.62-180.59-90.44,180.59h-9.92L57.32,74.82c-8.04-18.86-16.98-32.68-26.37-42.14C21.48,23.29,11.19,16.98,0,13V0h155.05v13c-10.55,3.11-14.14,9.59-14.35,19.23-.06,4.88,2.48,11.5,3.98,16.6,0,0,58.29,140.78,58.29,140.78l45.67-89.69-20.58-49.28c-6.31-15.25-12.54-24.64-18.86-28.7-6.24-3.61-14.35-7.14-24.19-8.94V0h159.93v13c-18.5,1.94-23.26,19.03-19.23,37.18.9,4.96,2.25,9.39,4.51,13.45,0,0,49.28,119.67,49.28,119.67,17.77-40.07,61.8-120.26,38.54-156.4-4.51-6.31-12.55-10.82-24.26-13.9V0Z" fill="currentColor"/></svg>',
  mastercard: '<svg viewBox="-5.12 -5.12 265.98 168.29" width="55.0" height="34.8"><path d="M93.298 16.903h69.15v124.251h-69.15z" fill="#ff5f00"/><path d="M97.689 79.029c0-25.245 11.854-47.637 30.074-62.126C114.373 6.366 97.47 0 79.03 0C35.343 0 0 35.343 0 79.029s35.343 79.029 79.029 79.029c18.44 0 35.343-6.366 48.734-16.904c-18.22-14.269-30.074-36.88-30.074-62.125" fill="#eb001b"/><path d="M255.746 79.029c0 43.685-35.343 79.029-79.029 79.029c-18.44 0-35.343-6.366-48.734-16.904c18.44-14.488 30.075-36.88 30.075-62.125s-11.855-47.637-30.075-62.126C141.373 6.366 158.277 0 176.717 0c43.686 0 79.03 35.563 79.03 79.029" fill="#f79e1b"/></svg>',
  mercury: '<svg viewBox="-10.00 -10.00 520.00 520.00" width="35.0" height="35.0"><path d="M 252.783 0.024 C 251.925 0 251.066 0 250.208 0 C 249.349 0 248.492 0 247.634 0.024 C 111.485 1.381 1.357 111.402 0 247.423 C 0.555 225.867 8.45 205.146 22.378 188.686 C 44.159 107.902 107.981 44.141 188.843 22.38 C 208.158 17.176 228.06 14.464 248.064 14.309 C 248.779 14.285 249.494 14.285 250.208 14.285 C 250.921 14.285 251.639 14.285 252.353 14.309 C 285.265 15.166 313.339 35.713 325.206 64.571 C 327.551 70.27 329.231 76.222 330.21 82.307 C 330.891 86.582 331.234 90.905 331.235 95.235 C 331.259 112.946 325.437 130.17 314.674 144.235 C 318.758 146.717 322.689 149.445 326.445 152.4 C 338.863 135.932 345.565 115.861 345.535 95.235 C 345.535 93.734 345.492 92.233 345.428 90.733 C 371.707 106.547 393.695 128.578 409.461 154.886 C 407.873 154.818 406.285 154.77 404.696 154.77 C 384.058 154.738 363.969 161.433 347.476 173.841 C 343.639 176.716 340.029 179.884 336.681 183.316 C 327.41 192.712 320.209 203.946 315.542 216.294 L 315.542 216.317 C 311.441 227.075 309.349 238.494 309.371 250.006 C 309.371 282.473 283.247 308.933 250.887 309.519 L 250.231 309.517 C 217.369 309.517 190.653 282.826 190.653 249.996 C 190.674 261.507 188.582 272.927 184.482 283.684 L 184.482 283.709 C 191.568 297.432 202.755 308.609 216.486 315.683 L 216.51 315.683 C 226.943 321.038 238.504 323.821 250.231 323.802 C 270.43 323.777 289.905 331.331 304.805 344.968 C 308.413 348.266 311.722 351.875 314.696 355.753 C 325.461 369.818 331.283 387.041 331.259 404.751 C 331.257 409.008 330.926 413.258 330.269 417.465 C 330.11 417.54 329.953 417.616 329.793 417.691 C 315.932 424.301 301.301 429.155 286.237 432.137 C 307.318 404.418 290.487 364.273 255.94 359.876 C 254.047 359.635 252.141 359.514 250.232 359.514 C 231.08 359.531 212.26 354.514 195.657 344.966 C 183.15 337.727 172.173 328.119 163.341 316.682 C 159.993 320.114 156.383 323.283 152.546 326.156 C 158.775 334.165 165.981 341.364 173.995 347.585 C 177.751 350.542 181.682 353.27 185.767 355.753 C 205.192 367.57 227.495 373.813 250.232 373.8 C 274.059 373.8 288.95 399.593 277.037 420.227 C 271.508 429.803 261.291 435.703 250.232 435.703 C 251.888 435.703 253.537 435.682 255.182 435.639 C 253.392 435.691 251.595 435.715 249.791 435.715 C 225.966 435.782 211.001 410.031 222.858 389.363 C 228.39 379.718 238.672 373.781 249.791 373.812 C 239.916 373.819 230.074 372.643 220.477 370.312 C 193.955 392.876 201.805 435.691 234.607 447.377 C 239.481 449.115 244.617 450.002 249.791 450.002 C 275.497 450.035 300.966 445.086 324.789 435.43 C 330.81 433.01 336.704 430.284 342.448 427.265 C 378.645 408.293 408.212 378.754 427.219 342.576 C 421.399 343.973 415.463 344.826 409.487 345.123 C 393.721 371.432 371.73 393.463 345.452 409.279 C 345.516 407.771 345.557 406.261 345.557 404.754 C 345.588 384.128 338.885 364.057 326.468 347.588 L 326.312 347.379 C 334.209 341.211 341.315 334.091 347.468 326.183 C 363.958 338.585 384.041 345.275 404.673 345.243 C 406.27 345.243 407.866 345.194 409.462 345.124 C 415.439 344.826 421.375 343.973 427.193 342.576 C 468.956 332.395 498.757 295.546 499.975 252.578 C 500 251.723 500 250.866 500 250.01 L 500 250.003 C 500 249.148 500 248.291 499.975 247.435 C 498.623 111.865 389.221 2.123 253.696 0.052 Z M 336.681 316.695 C 330.931 324.158 324.248 330.853 316.797 336.617 C 307.426 327.441 296.25 320.311 283.978 315.682 L 283.954 315.682 L 283.727 315.596 C 297.373 308.515 308.488 297.379 315.543 283.719 L 315.543 283.695 C 320.901 273.275 323.689 261.723 323.67 250.004 C 323.647 229.818 331.209 210.359 344.855 195.483 C 348.157 191.879 351.77 188.572 355.652 185.602 C 369.737 174.845 386.975 169.03 404.698 169.055 C 409.023 169.056 413.341 169.398 417.613 170.075 L 417.615 170.078 C 424.302 184.073 429.193 198.857 432.171 214.079 C 404.471 192.927 364.26 209.692 359.791 244.257 C 359.546 246.163 359.42 248.083 359.418 250.004 C 359.433 269.143 354.412 287.946 344.857 304.528 C 342.404 308.76 339.673 312.824 336.681 316.695 Z M 404.696 219.054 C 421.277 219.046 434.922 232.1 435.65 248.665 C 435.653 249.112 435.655 249.559 435.655 250.006 C 435.634 273.856 409.802 288.739 389.158 276.796 C 379.932 271.459 374.097 261.753 373.711 251.101 C 373.713 250.738 373.716 250.371 373.716 250.006 C 373.724 232.903 387.594 219.046 404.696 219.054 Z M 355.651 314.409 C 362.3 303.539 367.212 291.697 370.207 279.312 C 392.821 305.841 435.674 297.941 447.342 265.092 C 449.062 260.248 449.945 255.146 449.953 250.006 C 449.985 224.321 445.032 198.875 435.369 175.077 C 432.944 169.062 430.216 163.174 427.194 157.436 C 408.278 121.431 378.901 91.999 342.932 73.015 L 342.866 72.735 C 338.089 53.145 327.212 35.58 311.803 22.573 C 392.347 44.507 455.876 108.137 477.598 188.698 C 482.807 207.993 485.521 227.877 485.676 247.862 C 485.701 248.577 485.701 249.292 485.701 250.006 C 485.701 250.72 485.701 251.433 485.676 252.148 C 484.818 285.028 464.251 313.074 435.369 324.933 C 429.662 327.275 423.704 328.952 417.614 329.932 C 413.333 330.611 409.007 330.953 404.673 330.956 C 386.957 330.981 369.726 325.17 355.643 314.421 Z M 315.518 216.315 L 315.518 216.291 C 308.432 202.566 297.245 191.39 283.514 184.316 L 283.49 184.316 C 273.057 178.961 261.496 176.177 249.769 176.197 C 229.57 176.222 210.095 168.669 195.194 155.031 C 191.586 151.733 188.277 148.123 185.303 144.246 C 174.539 130.181 168.717 112.958 168.741 95.246 C 168.742 90.99 169.074 86.739 169.731 82.534 L 170.206 82.308 C 184.067 75.697 198.699 70.844 213.762 67.861 C 192.681 95.581 209.514 135.727 244.062 140.124 C 245.954 140.364 247.86 140.485 249.767 140.485 C 268.919 140.468 287.739 145.484 304.342 155.032 C 316.849 162.271 327.826 171.878 336.658 183.316 C 340.006 179.884 343.615 176.716 347.453 173.841 C 341.224 165.833 334.018 158.634 326.004 152.413 C 322.247 149.456 318.317 146.729 314.232 144.246 C 294.807 132.429 272.504 126.186 249.767 126.199 C 225.94 126.266 210.977 100.515 222.832 79.847 C 228.365 70.201 238.647 64.264 249.767 64.296 C 248.101 64.296 246.441 64.318 244.784 64.361 C 246.586 64.309 248.394 64.283 250.208 64.283 C 274.034 64.217 288.997 89.969 277.142 110.636 C 271.609 120.282 261.328 126.218 250.208 126.187 C 260.084 126.181 269.924 127.356 279.522 129.687 C 306.045 107.124 298.196 64.31 265.395 52.621 C 260.52 50.885 255.383 49.997 250.208 49.998 C 224.502 49.964 199.034 54.913 175.211 64.569 C 169.19 66.99 163.295 69.716 157.551 72.735 C 121.355 91.707 91.788 121.246 72.782 157.424 C 78.601 156.027 84.537 155.174 90.513 154.877 C 106.279 128.568 128.27 106.536 154.55 90.72 C 154.483 92.229 154.441 93.738 154.441 95.246 C 154.41 115.872 161.114 135.943 173.531 152.412 L 173.688 152.62 C 165.791 158.789 158.685 165.908 152.532 173.817 C 136.041 161.415 115.959 154.726 95.327 154.758 C 93.73 154.758 92.134 154.806 90.536 154.877 C 84.56 155.174 78.624 156.027 72.806 157.424 C 31.044 167.606 1.244 204.454 0.025 247.423 C 0 248.279 0 249.137 0 249.993 C 0 250.849 0 251.707 0.025 252.565 C 1.379 388.136 110.782 497.879 246.31 499.947 L 247.217 499.975 C 248.075 500 248.934 500 249.793 500 C 250.651 500 251.508 500 252.366 499.975 C 388.515 498.618 498.642 388.598 500 252.575 C 499.445 274.132 491.55 294.853 477.621 311.313 C 455.841 392.098 392.018 455.857 311.157 477.619 C 291.842 482.823 271.94 485.535 251.936 485.691 C 251.222 485.714 250.506 485.714 249.793 485.714 C 249.078 485.714 248.361 485.714 247.647 485.691 C 214.736 484.834 186.661 464.286 174.794 435.429 C 172.448 429.729 170.769 423.777 169.789 417.692 C 169.109 413.416 168.766 409.093 168.765 404.764 C 168.74 387.054 174.563 369.83 185.326 355.765 C 181.242 353.282 177.311 350.555 173.554 347.598 C 161.137 364.066 154.434 384.138 154.465 404.764 C 154.465 406.263 154.507 407.765 154.572 409.265 C 128.294 393.45 106.305 371.421 90.539 345.114 C 92.127 345.182 93.715 345.229 95.304 345.229 C 115.944 345.262 136.031 338.567 152.524 326.158 C 156.362 323.283 159.971 320.115 163.319 316.683 C 172.59 307.286 179.791 296.053 184.458 283.705 L 184.458 283.682 C 188.559 272.924 190.651 261.505 190.63 249.993 C 190.63 217.526 216.753 191.066 249.113 190.48 L 249.769 190.481 C 282.632 190.481 309.347 217.173 309.347 250.003 C 309.326 238.492 311.418 227.073 315.518 216.315 Z M 157.067 426.985 C 121.099 408.001 91.722 378.568 72.806 342.563 C 69.784 336.825 67.056 330.937 64.632 324.921 C 54.968 301.124 50.015 275.677 50.047 249.993 C 50.074 215.144 87.817 193.392 117.984 210.841 C 122.453 213.425 126.447 216.756 129.793 220.687 C 132.788 208.302 137.699 196.46 144.349 185.59 L 144.356 185.577 C 130.273 174.829 113.043 169.018 95.327 169.044 C 90.993 169.046 86.667 169.388 82.386 170.067 C 76.296 171.047 70.338 172.724 64.631 175.066 C 35.749 186.925 15.181 214.971 14.324 247.851 C 14.299 248.565 14.299 249.279 14.299 249.993 C 14.299 250.708 14.299 251.423 14.324 252.137 C 14.479 272.123 17.193 292.007 22.402 311.303 C 44.125 391.862 107.653 455.493 188.198 477.426 C 172.789 464.419 161.911 446.854 157.135 427.264 Z M 82.387 329.923 C 86.66 330.601 90.978 330.942 95.304 330.944 C 113.026 330.967 130.263 325.153 144.349 314.396 C 148.23 311.425 151.843 308.119 155.144 304.515 C 168.792 289.639 176.353 270.18 176.331 249.993 C 176.312 238.275 179.099 226.723 184.458 216.302 L 184.458 216.278 C 191.512 202.619 202.628 191.483 216.273 184.403 L 216.047 184.317 L 216.022 184.317 C 203.751 179.686 192.576 172.557 183.204 163.381 C 171.869 172.169 162.342 183.065 155.145 195.47 C 145.59 212.051 140.568 230.856 140.585 249.993 C 140.57 284.832 102.849 306.59 72.685 289.159 C 70.999 288.184 69.377 287.102 67.829 285.918 C 70.807 301.14 75.699 315.924 82.386 329.92 Z M 64.351 251.334 C 65.409 275.16 91.863 288.907 111.968 276.077 C 120.877 270.392 126.273 260.559 126.284 249.993 C 126.284 249.628 126.285 249.262 126.289 248.899 C 125.425 225.064 99.084 211.104 78.874 223.768 C 69.843 229.428 64.355 239.334 64.346 249.993 C 64.346 250.442 64.347 250.888 64.351 251.334 Z" fill="currentColor" fill-rule="evenodd"/></svg>',
  sanofi: '<svg viewBox="48.83 41.60 147.35 166.41" width="31.0" height="35.0"><path d="M192.95594,178.17316c.08878,5.89061-.73623,11.75938-2.44567,17.39718-1.52637,4.57912-3.3534,6.10549-7.93252,6.10549h-27.46894c-2.24805,.2678-4.28755-1.33753-4.55533-3.58559-.02715-.22797-.03511-.45781-.02379-.6871-.04854-.62677,.05665-1.25593,.30643-1.83281,1.24971-3.63201,1.86957-7.45088,1.8328-11.29169,0-44.88348-98.2892-19.83707-98.2892-84.54607,0-32.95579,26.24322-54.92632,67.14309-54.92632,22.10728-.18008,43.88049,5.39921,63.17683,16.18881,2.29265,1.1627,3.71716,3.53538,3.66561,6.10549-.01931,1.80309-.43585,3.57976-1.21995,5.20354l-9.46467,20.14351c-1.19755,2.62551-3.82693,4.30144-6.71257,4.27847-1.61111,.02893-3.19789-.39582-4.57912-1.22572-13.92909-8.44268-29.7856-13.18352-46.06295-13.77205-16.18881,0-25.63614,5.9147-25.63614,15.25795,0,28.58481,98.28921,11.90456,98.28921,81.18689" fill="currentColor"/><path d="M72.8581,162.60877c-10.72859-.74668-20.03114,7.34527-20.77782,18.07385-.06914,.99349-.06197,1.9908,.02145,2.98318-.69784,10.95907,7.62053,20.40884,18.57959,21.1067,1.02967,.06555,2.06289,.05088,3.09029-.04391,10.83809,.63582,20.13953-7.63476,20.77535-18.47285,.05061-.86281,.04428-1.728-.01898-2.58996,.79025-10.86635-7.37803-20.31589-18.24438-21.10615-1.1411-.08298-2.28725-.06654-3.4255,.04914" fill="#7a00e6"/></svg>',
  ubc: '<svg viewBox="-29.54 -15.69 140.58 140.58" width="35.0" height="35.0"><rect x="-29.54" y="-15.69" width="140.58" height="140.58" rx="30.93" fill="#002145"/><g fill="#fff"><g transform="matrix(1.5176446,0,0,-1.5176446,-34.383284,143.35005)"><g><g><g transform="translate(49.5034,67.1828)"><path d="m 0,0 2.639,-19.144 8.673,14.493 -3.68,-15.941 9.35,8.946 -4.869,-11.81 7.78,5.806 C 16.271,-27.505 13.116,-33.03 0,-37.52 c -13.116,4.49 -16.271,10.015 -19.892,19.87 l 7.779,-5.806 -4.869,11.81 9.35,-8.946 -3.68,15.941 8.673,-14.493 z"/></g><g transform="translate(35.7637,73.5969)"><path d="m 0,0 c -3.974,0 -6.347,2.127 -6.347,5.7 v 8.554 h 3.295 V 5.835 c 0,-2.076 1.091,-3.218 3.077,-3.218 2.038,0 3.118,1.094 3.118,3.159 v 8.478 H 6.459 V 5.757 C 6.459,2.205 3.984,0 0,0"/></g><g transform="translate(49.627,73.8337)"><path d="m 0,0 h -4.601 v 14.017 h 4.669 c 3.414,0 5.295,-1.325 5.295,-3.723 C 5.363,9.033 4.705,8.062 3.449,7.467 5.133,6.873 5.988,5.76 5.988,4.153 5.988,1.473 3.863,0 0,0 M -1.418,2.341 H 0 c 1.282,0 2.805,0.327 2.805,1.89 0,1.61 -1.549,1.953 -2.852,1.953 h -1.371 z m 0,6.045 h 1.197 c 1.604,0 2.491,0.602 2.491,1.692 0,1.073 -0.773,1.596 -2.36,1.596 h -1.328 z"/></g><g transform="translate(64.8438,73.5969)"><path d="m 0,0 c -4.537,0 -7.467,2.833 -7.467,7.227 0,4.341 3.037,7.261 7.556,7.261 1.676,0 3.087,-0.33 4.311,-1.009 l 0.108,-0.06 -0.492,-2.855 -0.217,0.145 c -1.203,0.808 -2.348,1.181 -3.598,1.181 -2.695,0 -4.306,-1.738 -4.306,-4.646 0,-2.854 1.666,-4.627 4.351,-4.627 1.272,0 2.524,0.382 3.826,1.166 L 4.287,3.912 4.751,1.25 4.648,1.189 C 3.311,0.424 1.66,0 0,0"/></g><g transform="translate(49.5034,26.6931)"><path d="m 0,0 c -15.484,4.387 -22.875,14.61 -22.875,29.184 v 34.498 h 45.75 V 29.184 C 22.875,14.61 15.484,4.387 0,0 M -24.75,65.557 V 28.949 C -24.75,13.564 -16.379,2.426 0,-1.943 16.379,2.426 24.75,13.564 24.75,28.949 v 36.608 z"/></g><g transform="translate(49.5044,68.8693)"><path d="M 0,0 C 3.451,0 3.918,-1.4 6.697,-1.383 9.467,-1.4 9.941,0 13.393,0 c 3.45,0 3.925,-1.4 6.697,-1.383 V 1.831 C 17.318,1.812 16.843,3.195 13.393,3.195 9.941,3.195 9.467,1.812 6.697,1.831 3.918,1.812 3.451,3.195 0,3.195 c -3.451,0 -3.918,-1.383 -6.697,-1.364 -2.77,-0.019 -3.245,1.364 -6.696,1.364 -3.451,0 -3.927,-1.383 -6.697,-1.364 V -1.383 C -17.32,-1.4 -16.844,0 -13.393,0 -9.942,0 -9.467,-1.4 -6.697,-1.383 -3.918,-1.4 -3.451,0 0,0"/></g><g transform="translate(51.6909,63.0612)"><path d="m 0,0 c 1.665,-0.398 2.457,-1.159 4.511,-1.146 2.769,-0.017 3.244,1.383 6.695,1.383 3.451,0 3.926,-1.4 6.697,-1.383 V 2.068 C 15.132,2.049 14.657,3.432 11.206,3.432 7.755,3.432 7.28,2.049 4.511,2.068 2.279,2.053 1.537,2.941 -0.454,3.292 z"/></g><g transform="translate(42.8071,61.9152)"><path d="M 0,0 C 2.053,-0.013 2.845,0.747 4.509,1.146 L 4.963,4.437 C 2.973,4.086 2.23,3.199 0,3.214 -2.77,3.195 -3.245,4.578 -6.695,4.578 c -3.452,0 -3.928,-1.383 -6.698,-1.364 V 0 c 2.77,-0.017 3.246,1.383 6.698,1.383 3.45,0 3.925,-1.4 6.695,-1.383"/></g><g transform="translate(52.4912,57.256)"><path d="M 0,0 C 0.941,-0.324 1.665,-0.719 2.783,-0.859 L 4.712,2.364 C 4.411,2.323 4.082,2.3 3.71,2.302 1.801,2.29 0.983,2.938 -0.461,3.345 z"/></g><g transform="translate(61.3262,57.612)"><path d="m 0,0 c 0.451,0.071 0.964,0.115 1.571,0.115 3.45,0 3.926,-1.4 6.697,-1.383 V 1.946 C 5.497,1.928 5.021,3.311 1.571,3.311 1.279,3.311 1.01,3.3 0.758,3.282 z"/></g><g transform="translate(37.6812,57.612)"><path d="m 0,0 -0.758,3.282 c -0.252,0.018 -0.52,0.029 -0.811,0.029 -3.452,0 -3.928,-1.383 -6.698,-1.365 v -3.214 c 2.77,-0.017 3.246,1.383 6.698,1.383 C -0.964,0.115 -0.451,0.071 0,0"/></g><g transform="translate(43.7329,56.3967)"><path d="M 0,0 C 1.118,0.14 1.842,0.535 2.783,0.859 L 3.244,4.204 C 1.801,3.797 0.983,3.149 -0.926,3.162 -1.298,3.159 -1.627,3.183 -1.929,3.224 z"/></g></g></g></g></g></svg>',
};

/* ---------- render ---------- */
$('#p-name').innerHTML = [...'Vi Do'].map((c, i) => c === ' ' ? `<span class="sp" style="--i:${i}" aria-hidden="true"> </span>` : `<span style="--i:${i}" aria-hidden="true">${c}</span>`).join('');
const visible = x => !x.hidden;
const work = WORK.filter(visible), others = OTHERS.filter(visible), projects = PROJECTS.filter(visible);
const line = (...parts) => parts.filter(Boolean).join(' · ');
const andList = a => a.length < 2 ? a.join('') : `${a.slice(0, -1).join(', ')} and ${a[a.length - 1]}`;
const incoming = work.filter(e => e.incoming);
const nextYears = [...new Set(incoming.map(e => e.year))].join(' and ');
$('#p-lede').innerHTML = [...INTRO, ...(incoming.length ? [`Next, I’ll be interning at ${esc(andList(incoming.map(e => e.org)))} in ${nextYears}.`] : [])]
  .map(t => `<span class="p-line">${t}</span>`).join('') + `<span class="p-open">${esc(OPEN_TO)}</span>`;
$('#p-status-text').textContent = STATUS;
$('#p-odo').innerHTML = [0, 1, 2, 3].map(c => `<span class="p-col"><span class="p-strip" style="--c:${c}">${[...'0123456789'].map(d => `<span>${d}</span>`).join('')}</span></span>`).join('');
$('#p-entries').innerHTML = work.map(e => `
  <article class="card p-entry" data-year="${e.year}" data-label="${esc(e.when + ' · ' + e.org)}">
    <p class="p-meta">${esc(line(e.when, e.where))}${e.incoming ? '<span class="p-badge">Incoming</span>' : ''}</p>
    <div class="p-co"><h3>${fmt(e.org)}</h3>${LOGOS[e.logo] ? `<span class="p-logo" aria-hidden="true">${LOGOS[e.logo]}</span>` : ''}</div><p class="p-org">${fmt(line(e.role, e.team))}</p>
    <p class="p-sum">${fmt(e.text)}</p>
    ${e.stack ? `<p class="p-tags">${e.stack.map(fmt).join(' · ')}</p>` : ''}
  </article>`).join('');
function renderOthers() {
  const el = $('#p-others');
  el.hidden = !others.length;
  const years = others.flatMap(o => (o.when || '').match(/\d{4}/g) || []).map(Number);
  const sum = years.length ? `<p class="inv-sum">${Math.min(...years)} – ${Math.max(...years)}</p>` : '';
  el.innerHTML = `<div class="card inv"><div><h2 class="inv-title">Other involvements</h2>${sum}</div><ol class="inv-trail">${others.map(o =>
    `<li><i class="inv-dot" aria-hidden="true"></i><p class="inv-when">${esc(o.when || '')}</p><h3>${fmt(o.org)}</h3><p class="inv-role">${fmt(o.role)}</p>${o.text ? `<p class="inv-text">${fmt(o.text)}</p>` : ''}</li>`).join('')}</ol></div>`;
}
renderOthers();
// Phones have no hover, so there the marker lights up for the role passing the middle of the screen as you scroll.
const TRAIL = (() => {
  const mq = matchMedia('(max-width: 760px), (hover: none)');
  let on = null;
  const set = li => { if (li === on) return; if (on) on.classList.remove('on'); on = li; if (li) li.classList.add('on'); };
  function pick() {
    const list = $('.inv-trail');
    if (!list || !mq.matches) return set(null);
    const line = innerHeight * .45, box = list.getBoundingClientRect();
    if (box.top > line || box.bottom < line - 40) return set(null);   // the trail isn't at the middle of the screen
    let next = null;
    for (const li of list.children) { if (li.getBoundingClientRect().top <= line) next = li; else break; }
    set(next);
  }
  addEventListener('scroll', pick, { passive: true });
  addEventListener('resize', pick);
  mq.addEventListener('change', pick);
  pick();
  return { pick };
})();
$('#p-rows').innerHTML = projects.map(p => {
  const label = p.event || p.award ? `<p class="p-tags">${esc(p.event || '')}${p.event && p.award ? ' · ' : ''}${p.award ? `<b>${esc(p.award)}</b>` : ''}</p>` : '';
  const inner = `<div><h3>${fmt(p.name)}</h3>${label}</div><div><p>${fmt(p.text)}</p>${p.stack ? `<p class="p-tags">${fmt(p.stack)}</p>` : ''}</div><span class="p-arrow" aria-hidden="true">${p.url ? '↗' : ''}</span>`;
  return p.url ? `<a class="p-row" href="${esc(p.url)}" target="_blank" rel="noopener">${inner}</a>` : `<div class="p-row">${inner}</div>`;
}).join('');
$('#p-about-text').textContent = ABOUT;
$('#foot').innerHTML = `<span>© 2026 Vi Do · Best viewed on a laptop</span><span class="foot-links"><a href="${GITHUB}" target="_blank" rel="noopener">GitHub</a>${LINKEDIN ? `<a href="${esc(LINKEDIN)}" target="_blank" rel="noopener">LinkedIn</a>` : '<span class="ph">LinkedIn</span>'}${RESUME_URL ? `<a href="${esc(RESUME_URL)}" target="_blank" rel="noopener">Résumé</a>` : '<span class="ph">Résumé</span>'}<span>${fmt(EMAIL)}</span></span><span class="foot-credit">The map behind this page is the real Vancouver North Shore. Elevation: Mapzen Terrain Tiles. Summit names: © <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a> contributors.</span>`;
tickClock(); setInterval(tickClock, 15000);

/* ---------- time machine: older versions of this site, newest first ---------- */
// /2025/ is a frozen static build of the 2025 Jekyll site (tools/freeze_2025.py rebuilds it).
// Add older versions to this list as they come; with more than one, the pill opens a list.
const VERSIONS = [
  { year: 2025, name: 'v1', built: 'Jekyll', url: '/2025/' },
];
const TM = (() => {
  const dock = $('#tm'), slot = $('#tm-slot');
  if (!VERSIONS.length) { dock.remove(); return {}; }
  const now = new Date().getFullYear(), first = VERSIONS[0], many = VERSIONS.length > 1;
  const go = v => `href="${esc(v.url)}" target="_blank" rel="noopener"`;
  const cols = [...String(now)].map(() => `<span class="tm-col"><span class="tm-strip">${[...'0123456789'].map(d => `<span>${d}</span>`).join('')}</span></span>`).join('');
  const face = `<span class="tm-mono">Time machine</span><span class="tm-odo" aria-hidden="true">${cols}</span><span class="tm-ccw"><svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M3.6 12a8.4 8.4 0 1 0 2.46-5.94"/><path d="M3.4 3.6v4.6h4.6"/></svg></span>`;
  slot.innerHTML = many
    ? `<div class="tm-wrap"><button type="button" class="tm-c tm-glass" aria-expanded="false" aria-controls="tm-pop" aria-label="Time machine: older versions of this site">${face}</button>
        <div class="tm-pop tm-glass" id="tm-pop" hidden><p class="tm-pop-k tm-mono">Older versions</p>
          ${VERSIONS.map(v => `<a class="tm-row" data-year="${v.year}" ${go(v)}><span class="tm-mono">${v.year}</span><span>${esc(v.name)} · ${esc(v.built)}</span><span aria-hidden="true">↗</span></a>`).join('')}</div></div>`
    : `<div class="tm-wrap"><a class="tm-c tm-glass" ${go(first)} aria-label="Time travel to the ${first.year} version of this site">${face}</a></div>`;
  const pill = $('.tm-c', slot), pop = $('#tm-pop'), strips = $$('.tm-strip', slot);
  const show = y => [...String(y)].forEach((d, i) => strips[i] && strips[i].style.setProperty('--d', d));   // roll the year
  const isOpen = () => !!pop && !pop.hidden;
  function setOpen(o) {
    if (!pop || o === isOpen()) return;
    pop.hidden = !o; pill.setAttribute('aria-expanded', String(o));
    show(o ? first.year : now);
  }
  show(now);
  ['mouseenter', 'focus'].forEach(ev => pill.addEventListener(ev, () => { if (!isOpen()) show(first.year); }));
  ['mouseleave', 'blur'].forEach(ev => pill.addEventListener(ev, () => { if (!isOpen()) show(now); }));
  if (many) {
    pill.addEventListener('click', () => setOpen(!isOpen()));
    $$('.tm-row', pop).forEach(r => ['mouseenter', 'focus'].forEach(ev => r.addEventListener(ev, () => show(r.dataset.year))));
    document.addEventListener('click', e => { if (!e.target.closest('#tm-slot')) setOpen(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') setOpen(false); });
  }
  function place() { dock.style.bottom = `${Math.round(innerHeight - $('.eg-in').getBoundingClientRect().top + 10)}px`; }   // just above the bar
  function check() {
    const on = scrollY + innerHeight >= document.documentElement.scrollHeight - 40;
    if (on === dock.classList.contains('on')) return;
    if (on) { place(); setTimeout(place, 0); } else setOpen(false);   // and again once the bar has shown its hint
    dock.classList.toggle('on', on); dock.inert = !on; dock.setAttribute('aria-hidden', String(!on));
  }
  addEventListener('scroll', check, { passive: true });
  addEventListener('resize', () => { if (dock.classList.contains('on')) place(); check(); });
  if (window.ResizeObserver) new ResizeObserver(() => { if (dock.classList.contains('on')) place(); }).observe($('.eg-in'));   // the bar grows when its hint wraps
  check();
  return { check, show, setOpen };
})();

/* ---------- nav: the pill follows the hovered link, else the section in view; a menu below 1040px ---------- */
$$('[data-resume]').forEach(a => {
  if (RESUME_URL) { a.href = RESUME_URL; a.target = '_blank'; a.rel = 'noopener'; }
  else { a.setAttribute('aria-disabled', 'true'); a.title = 'Résumé link coming soon'; }
});
const NAV = (() => {
  const links = $('#p-links'), hl = $('#p-hl'), items = $$('.p-link', links), spied = items.filter(a => a.dataset.spy);
  let hover = null, active = null, x = 0;
  function place(el) {
    items.forEach(a => a.classList.toggle('on', a === el));
    if (!el) { hl.style.opacity = '0'; hl.style.transform = `translateX(${x}px) scale(.86)`; return; }   // shrink and fade away
    x = el.offsetLeft;
    if (hl.style.opacity !== '1') {                    // hidden: grow and fade in where the link is, instead of sliding in from the left
      hl.style.transition = 'none';
      hl.style.width = `${el.offsetWidth}px`;
      hl.style.transform = `translateX(${x}px) scale(.86)`;
      void hl.offsetWidth;
      hl.style.transition = '';
    }
    hl.style.width = `${el.offsetWidth}px`;
    hl.style.transform = `translateX(${x}px)`;
    hl.style.opacity = '1';
  }
  items.forEach(a => a.addEventListener('pointerenter', () => { hover = a; place(a); }));
  links.addEventListener('pointerleave', () => { hover = null; place(active); });
  function spy() {
    const y = $('.p-bar-in').getBoundingClientRect().bottom + 60;
    // A link stays on from the top of its section until the next linked section starts, so the pill slides straight
    // from one link to the next with no gap between cards, and Work Experience also covers Other involvements.
    const top = a => document.getElementById(a.dataset.spy).getBoundingClientRect().top;
    const atEnd = innerHeight + scrollY >= document.documentElement.scrollHeight - 2;   // Off the clock never reaches the line, so at the very end the last visible section wins
    const next = [...spied].reverse().find(a => top(a) <= (atEnd ? innerHeight - 1 : y)) || null;
    if (next !== active) { active = next; if (!hover) place(active); }
  }
  addEventListener('scroll', spy, { passive: true });
  addEventListener('resize', () => place(hover || active));
  if (document.fonts) document.fonts.ready.then(() => place(hover || active));
  spy();
  return { spy };
})();
const menuBtn = $('#menu-btn'), menu = $('#p-menu');
function setMenu(open) {
  menuBtn.setAttribute('aria-expanded', String(open));
  menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  menu.hidden = !open;
  menu.classList.toggle('open', open);
}
menuBtn.addEventListener('click', () => setMenu(menuBtn.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('click', e => {
  if (menu.hidden) return;
  if (e.target.closest('#p-menu a:not([aria-disabled])') || !e.target.closest('#p-menu, #menu-btn')) setMenu(false);
});
addEventListener('resize', () => { if (innerWidth > 1040 && !menu.hidden) setMenu(false); });

/* ---------- email, GitHub, LinkedIn ---------- */
const ICON = {
  mail: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" aria-hidden="true"><rect x="2.8" y="5" width="18.4" height="14" rx="2.4"/><path d="m3.5 6.5 8.5 6.5 8.5-6.5"/></svg>',
  github: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>',
  linkedin: '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>',
};
const CAP_IDLE = 'Email · GitHub · LinkedIn';
const SOCIAL = [
  { key: 'mail', label: `Copy email address ${EMAIL}`, cap: `Copy ${EMAIL}`, html: `<button class="p-ico" type="button" data-s="mail">${ICON.mail}</button>` },
  { key: 'github', label: 'GitHub (opens in a new tab)', cap: 'github.com/havido ↗', html: `<a class="p-ico" data-s="github" href="${GITHUB}" target="_blank" rel="noopener">${ICON.github}</a>` },
  { key: 'linkedin', label: LINKEDIN ? 'LinkedIn (opens in a new tab)' : 'LinkedIn: link not added yet', cap: LINKEDIN ? LINKEDIN.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, '') + ' ↗' : 'linkedin.com/in/[your handle]',
    html: LINKEDIN ? `<a class="p-ico" data-s="linkedin" href="${esc(LINKEDIN)}" target="_blank" rel="noopener">${ICON.linkedin}</a>` : `<a class="p-ico" data-s="linkedin" role="link" aria-disabled="true" tabindex="0">${ICON.linkedin}</a>` },
];
$('#p-icons').innerHTML = SOCIAL.map(s => s.html).join('');
SOCIAL.forEach(s => $(`[data-s="${s.key}"]`).setAttribute('aria-label', s.label));

// the caption decodes into each handle, terminal style
const cap = $('#p-cap');
const NOISE = 'abcdefghijklmnopqrstuvwxyz0123456789./_';
let capRaf = 0;
function setCap(text) {
  cancelAnimationFrame(capRaf);
  if (reduce) { cap.textContent = text; return; }
  const t0 = performance.now(), from = cap.textContent, n = Math.max(from.length, text.length);
  const step = now => {
    const k = (now - t0) / 380;
    let out = '';
    for (let i = 0; i < n; i++) {
      const at = i / n * .7;
      if (k >= at + .3) out += text[i] || '';
      else if (k >= at) out += text[i] === ' ' ? ' ' : NOISE[(Math.random() * NOISE.length) | 0];
      else out += from[i] || '';
    }
    cap.textContent = out;
    if (k < 1) capRaf = requestAnimationFrame(step); else cap.textContent = text;
  };
  capRaf = requestAnimationFrame(step);
}
cap.textContent = CAP_IDLE;
$$('.p-ico').forEach(el => {
  const s = SOCIAL.find(x => x.key === el.dataset.s);
  const on = () => setCap(s.cap), off = () => setCap(CAP_IDLE);
  el.addEventListener('pointerenter', on); el.addEventListener('focus', on);
  el.addEventListener('pointerleave', off); el.addEventListener('blur', off);
});
$('[data-s="mail"]').addEventListener('click', () => {
  const done = msg => { setCap(msg); setTimeout(() => setCap(CAP_IDLE), 2200); };
  (navigator.clipboard ? navigator.clipboard.writeText(EMAIL) : Promise.reject())
    .then(() => done(`Copied ${EMAIL}`))
    .catch(() => done(`${EMAIL} (select and copy)`));
});

/* ---------- odometer year: shows the first experience card visible on screen ---------- */
const P = {
  strips: $$('#p-odo .p-strip'), label: $('#p-year-label'), entries: $$('.p-entry'),
  year: $('#p-year'), bar: $('.p-bar-in'), narrow: matchMedia('(max-width: 760px)'), cur: null,
  setActive(el) {
    if (!el || el === this.cur) return;
    this.cur = el;
    this.entries.forEach(e => e.classList.toggle('on', e === el));
    [...String(el.dataset.year)].forEach((d, i) => this.strips[i].style.setProperty('--d', d));
    this.label.textContent = el.dataset.label;
  },
  // The screen starts below whatever is pinned at the top: the nav, and on phones the year strip too.
  // A card counts once at least 24px of it shows below that line.
  pick() {
    const top = (this.narrow.matches ? this.year : this.bar).getBoundingClientRect().bottom + 24;
    this.setActive(this.entries.find(e => e.getBoundingClientRect().bottom > top) || this.entries[this.entries.length - 1]);
  },
};
// scroll events already arrive at most once per frame, so pick() runs right away
addEventListener('scroll', () => P.pick(), { passive: true });
addEventListener('resize', () => P.pick());
if (document.fonts) document.fonts.ready.then(() => P.pick());   // web fonts change card heights
P.pick();
$('#p-name').classList.add('play');

/* ---------- the topo map: the real North Shore mountains, in contour lines that turn --hot under the cursor ----------
   The contours are drawn twice: a base layer in --pat and a hot layer in --hot.
   A soft mask follows the pointer (plus a fading trail and click ripples); inside the mask
   the touch canvas paints --bg over the base, then the hot layer on top. */
const BG = (() => {
  const baseC = $('#bg-base'), touchC = $('#bg-touch');
  const hotC = document.createElement('canvas'), maskC = document.createElement('canvas');
  const bx = baseC.getContext('2d'), tx = touchC.getContext('2d'), hx = hotC.getContext('2d'), mx = maskC.getContext('2d');
  const MS = .5;                         // mask resolution, in mask px per CSS px
  let W = 0, H = 0, dpr = 1, col = {};

  // The real North Shore: elevation in meters on a 384×240 grid, from West Vancouver and Cypress to Seymour and
  // Indian Arm, Burrard Inlet to the Lions. Source: Mapzen Terrain Tiles. Sea floor is clamped to -10 m, so the 0 m
  // contour is the coastline. Stored in assets/north-shore.png, 8-bit grayscale (about 7 m per step), rebuilt by
  // tools/fetch_dem.py; smoothed on load.
  const DEM = { W: -123.30, E: -122.86, S: 49.29, N: 49.47, gw: 384, gh: 240, emin: -10, emax: 1800,
    png: 'assets/north-shore.png' };
  const KX = Math.cos(49.38 * Math.PI / 180);   // a degree of longitude is this much shorter than a degree of latitude here
  let heights = null, map = { s: 1, ox: 0, oy: 0 };
  const ready = new Promise(res => {
    const img = new Image();
    img.onload = () => {
      const c = document.createElement('canvas'); c.width = DEM.gw; c.height = DEM.gh;
      const g = c.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0);
      const px = g.getImageData(0, 0, DEM.gw, DEM.gh).data, raw = new Float32Array(DEM.gw * DEM.gh);
      for (let i = 0; i < raw.length; i++) raw[i] = DEM.emin + px[i * 4] / 255 * (DEM.emax - DEM.emin);
      heights = new Float32Array(raw.length);                  // 3×3 blur hides the 7 m steps
      for (let y = 0; y < DEM.gh; y++) for (let x = 0; x < DEM.gw; x++) {
        let sum = 0, n = 0;
        for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
          const xx = x + dx, yy = y + dy;
          if (xx >= 0 && yy >= 0 && xx < DEM.gw && yy < DEM.gh) { sum += raw[yy * DEM.gw + xx]; n++; }
        }
        heights[y * DEM.gw + x] = sum / n;
      }
      res();
    };
    img.src = DEM.png;
  });
  // the map covers the canvas like a background-size: cover photo, centered on Grouse Mountain
  function fit() {
    const mw = (DEM.E - DEM.W) * KX, mh = DEM.N - DEM.S, sc = Math.max(W / mw, H / mh);
    map = { s: sc, ox: (W - mw * sc) / 2, oy: (H - mh * sc) / 2 };
  }
  function field(x, y) {                                       // elevation (m) under a canvas point
    const gx = clamp((x - map.ox) / (map.s * KX) / (DEM.E - DEM.W) * DEM.gw - .5, 0, DEM.gw - 1.001);
    const gy = clamp((y - map.oy) / map.s / (DEM.N - DEM.S) * DEM.gh - .5, 0, DEM.gh - 1.001);
    const ix = gx | 0, iy = gy | 0, fx = gx - ix, fy = gy - iy, i = iy * DEM.gw + ix, h = heights;
    return (h[i] * (1 - fx) + h[i + 1] * fx) * (1 - fy) + (h[i + DEM.gw] * (1 - fx) + h[i + DEM.gw + 1] * fx) * fy;
  }
  const locate = (x, y) => ({ lon: DEM.W + (x - map.ox) / (map.s * KX), lat: DEM.N - (y - map.oy) / map.s, ele: field(x, y) });
  const project = (lon, lat) => ({ x: map.ox + (lon - DEM.W) * KX * map.s, y: map.oy + (DEM.N - lat) * map.s });
  const STEP = 80;                                             // contour interval in meters; every 5th (400 m) is an index contour

  // marching squares; every 5th contour is an index contour, drawn heavier as on a real topo map
  function contours() {
    const g = 8, nx = Math.ceil(W / g) + 2, ny = Math.ceil(H / g) + 2, v = new Float32Array(nx * ny);
    for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) v[j * nx + i] = field(i * g, j * g);
    const minor = new Path2D(), index = new Path2D();
    for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
      const a = v[j * nx + i], b = v[j * nx + i + 1], c = v[(j + 1) * nx + i + 1], d = v[(j + 1) * nx + i];
      const lo = Math.min(a, b, c, d), hi = Math.max(a, b, c, d), x0 = i * g, y0 = j * g;
      for (let k = Math.ceil(lo / STEP); k * STEP <= hi; k++) {
        const L = k * STEP, pts = [];
        const edge = (p, q, px, py, qx, qy) => { if ((p < L) !== (q < L)) { const t = (L - p) / (q - p); pts.push(px + (qx - px) * t, py + (qy - py) * t); } };
        edge(a, b, x0, y0, x0 + g, y0); edge(b, c, x0 + g, y0, x0 + g, y0 + g);
        edge(c, d, x0 + g, y0 + g, x0, y0 + g); edge(d, a, x0, y0 + g, x0, y0);
        const path = k % 5 === 0 ? index : minor;
        for (let s = 0; s + 3 < pts.length; s += 4) { path.moveTo(pts[s], pts[s + 1]); path.lineTo(pts[s + 2], pts[s + 3]); }
      }
    }
    return { minor, index };
  }
  function stroke(ctx, paths, hot) {
    ctx.lineCap = 'round'; ctx.strokeStyle = '#000';
    ctx.lineWidth = hot ? 1.6 : 1; ctx.stroke(paths.minor);
    ctx.lineWidth = hot ? 2.6 : 1.7; ctx.stroke(paths.index);
  }
  function tint(ctx, color) { ctx.save(); ctx.setTransform(1, 0, 0, 1, 0, 0); ctx.globalCompositeOperation = 'source-in'; ctx.fillStyle = color; ctx.fillRect(0, 0, ctx.canvas.width, ctx.canvas.height); ctx.restore(); }
  function readColors() { col = { bg: css('--bg'), pat: css('--pat'), hot: css('--hot'), a: parseFloat(css('--pat-a')) || .17 }; }

  function build() {
    if (!heights) return;
    dpr = Math.min(devicePixelRatio || 1, 1.5);
    W = innerWidth; H = Math.max(innerHeight, Math.round((screen.height || 0) * .9), 600);
    for (const c of [baseC, touchC, hotC]) { c.width = Math.ceil(W * dpr); c.height = Math.ceil(H * dpr); }
    for (const c of [baseC, touchC]) { c.style.width = `${W}px`; c.style.height = `${H}px`; }
    maskC.width = Math.ceil(W * MS); maskC.height = Math.ceil(H * MS);
    fit();
    const paths = contours();
    for (const [ctx, hot] of [[bx, false], [hx, true]]) { ctx.setTransform(dpr, 0, 0, dpr, 0, 0); stroke(ctx, paths, hot); }
    readColors(); tint(bx, col.pat); tint(hx, col.hot); baseC.style.opacity = String(col.a);
    prevBox = null; paint(performance.now());
  }

  /* --- the touch: a soft cursor spot, a fading trail, ripples on click --- */
  const brush = document.createElement('canvas'), ring = document.createElement('canvas');
  brush.width = brush.height = ring.width = ring.height = 128;
  { const c = brush.getContext('2d'), gr = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, '#fff'); gr.addColorStop(.45, 'rgba(255,255,255,.92)'); gr.addColorStop(.75, 'rgba(255,255,255,.35)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = gr; c.fillRect(0, 0, 128, 128); }
  { const c = ring.getContext('2d'), gr = c.createRadialGradient(64, 64, 0, 64, 64, 64);
    gr.addColorStop(0, 'rgba(255,255,255,0)'); gr.addColorStop(.62, 'rgba(255,255,255,0)'); gr.addColorStop(.82, '#fff'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    c.fillStyle = gr; c.fillRect(0, 0, 128, 128); }
  const R = matchMedia('(pointer: coarse)').matches ? 90 : 120;
  const cur = { x: 0, y: 0, tx: 0, ty: 0, a: 0, on: false, seen: false };
  let trail = [], last = null, raf = 0, prevBox = null, lastT = 0, sweep = null;

  function addTrail(x, y, now) {
    if (last) {
      const d = Math.hypot(x - last.x, y - last.y), n = Math.min(24, Math.floor(d / 9));
      for (let i = 1; i <= n; i++) trail.push({ x: last.x + (x - last.x) * i / n, y: last.y + (y - last.y) * i / n, t: now, life: reduce ? 500 : 1100, r: R * (.85 + Math.random() * .3) });
    }
    last = { x, y };
    if (trail.length > 260) trail.splice(0, trail.length - 260);
  }
  function ripple(x, y, now) { if (!reduce) trail.push({ x, y, t: now, life: 1000, ring: true }); }
  function kick() { if (!raf) raf = requestAnimationFrame(frame); }

  function paint(now) {
    // 1. the mask
    mx.setTransform(1, 0, 0, 1, 0, 0); mx.globalAlpha = 1; mx.clearRect(0, 0, maskC.width, maskC.height);
    let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
    const stamp = (img, x, y, r, a) => {
      if (a < .004) return;
      mx.globalAlpha = Math.min(1, a); mx.drawImage(img, (x - r) * MS, (y - r) * MS, 2 * r * MS, 2 * r * MS);
      x0 = Math.min(x0, x - r); y0 = Math.min(y0, y - r); x1 = Math.max(x1, x + r); y1 = Math.max(y1, y + r);
    };
    for (const p of trail) {
      const k = clamp((now - p.t) / p.life);
      if (p.ring) { const e = 1 - Math.pow(1 - k, 3); stamp(ring, p.x, p.y, 30 + e * 260, .9 * Math.pow(1 - k, 1.4)); }
      else stamp(brush, p.x, p.y, p.r, .34 * (1 - k) * (1 - k));
    }
    stamp(brush, cur.x, cur.y, R, cur.a);
    // 2. composite inside the touched box only
    const box = x0 < x1 ? { x: Math.max(0, Math.floor(x0)), y: Math.max(0, Math.floor(y0)), r: Math.min(W, Math.ceil(x1)), b: Math.min(H, Math.ceil(y1)) } : null;
    for (const c of [prevBox, box]) if (c) tx.clearRect(c.x * dpr, c.y * dpr, (c.r - c.x) * dpr, (c.b - c.y) * dpr);
    if (box && box.r > box.x && box.b > box.y) {
      tx.save();
      tx.beginPath(); tx.rect(box.x * dpr, box.y * dpr, (box.r - box.x) * dpr, (box.b - box.y) * dpr); tx.clip();
      tx.globalCompositeOperation = 'copy'; tx.drawImage(hotC, 0, 0);
      tx.globalCompositeOperation = 'destination-over'; tx.fillStyle = col.bg; tx.fillRect(0, 0, touchC.width, touchC.height);
      tx.globalCompositeOperation = 'destination-in'; tx.drawImage(maskC, 0, 0, touchC.width, touchC.height);
      tx.restore();
    }
    prevBox = box;
  }
  function frame(now) {
    raf = 0;
    const dt = Math.min(64, now - (lastT || now)); lastT = now;
    if (sweep) {
      const k = (now - sweep.t0) / sweep.dur;
      if (k >= 1 || cur.seen) { sweep = null; last = null; }
      else { const e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2; addTrail(sweep.x0 + (sweep.x1 - sweep.x0) * e, sweep.y + Math.sin(e * Math.PI * 1.6) * sweep.amp, now); }
    }
    trail = trail.filter(p => now - p.t < p.life);
    const f = 1 - Math.exp(-dt / 55);
    cur.x += (cur.tx - cur.x) * f; cur.y += (cur.ty - cur.y) * f;
    const target = cur.on ? 1 : 0;
    cur.a += (target - cur.a) * (1 - Math.exp(-dt / (cur.on ? 90 : 260)));
    if (Math.abs(target - cur.a) < .01) cur.a = target;
    paint(now);
    const moving = Math.hypot(cur.tx - cur.x, cur.ty - cur.y) > .4 && cur.a > 0;
    if (trail.length || sweep || moving || cur.a !== target) kick(); else lastT = 0;
  }

  function move(x, y, now) {
    if (!cur.on || cur.a === 0) { cur.x = x; cur.y = y; }
    cur.tx = x; cur.ty = y; cur.on = true; cur.seen = true;
    addTrail(x, y, now); kick();
  }
  addEventListener('pointermove', e => { if (e.pointerType === 'mouse' || e.pointerType === 'pen') move(e.clientX, e.clientY, e.timeStamp || performance.now()); }, { passive: true });
  addEventListener('pointerdown', e => { const now = performance.now(); if (e.pointerType !== 'mouse') move(e.clientX, e.clientY, now); ripple(e.clientX, e.clientY, now); kick(); }, { passive: true });
  addEventListener('touchmove', e => { const t = e.touches[0]; if (t) move(t.clientX, t.clientY, performance.now()); }, { passive: true });
  addEventListener('touchend', () => { cur.on = false; last = null; kick(); }, { passive: true });
  document.documentElement.addEventListener('mouseleave', () => { cur.on = false; last = null; kick(); });
  addEventListener('blur', () => { cur.on = false; last = null; kick(); });

  let rT = 0, lastW = innerWidth;
  addEventListener('resize', () => {
    clearTimeout(rT);
    rT = setTimeout(() => { if (innerWidth !== lastW || innerHeight > H) { lastW = innerWidth; build(); } }, 140);
  });

  return {
    build, ready, locate, project,
    recolor() { readColors(); tint(bx, col.pat); tint(hx, col.hot); baseC.style.opacity = String(col.a); paint(performance.now()); },
    intro() {
      // one slow stroke across the name so the effect is discoverable; skipped once the visitor moves
      if (reduce || cur.seen) return;
      const r = $('#p-name').getBoundingClientRect();
      sweep = { t0: performance.now(), dur: 1700, x0: Math.max(0, r.left - 60), x1: Math.min(W, Math.max(r.right + 260, W * .7)), y: r.top + r.height * .55, amp: r.height * .35 };
      last = null; kick();
    },
  };
})();

/* ---------- easter egg: the map is real. Click a summit to see its name. ----------
   Bar, right: coordinates and elevation of the last click. Next to them: the summit, when the click lands on one.
   Bar, left: once the visitor reaches the bottom of the page, a question hints at the game. */
let PEAKS = [];   // [name, lat, lon, elevation in m], from OpenStreetMap; rebuilt by tools/peaks.py
fetch('assets/peaks.json').then(r => r.json()).then(list => { PEAKS = list; });
const EG = (() => {
  const hint = $('#eg-hint'), peakEl = $('#eg-peak'), nameEl = $('#eg-peak-name'), coordsEl = $('#eg-coords'), pin = $('#eg-pin');
  const touch = matchMedia('(pointer: coarse)'), narrow = matchMedia('(max-width: 640px)');
  const found = new Set();
  let revealed = false, pinned = null, nameRaf = 0;
  const deg = (v, pos, neg) => `${Math.abs(v).toFixed(narrow.matches ? 3 : 4)}° ${v >= 0 ? pos : neg}`;
  const meters = m => `${Math.round(m).toLocaleString('en-US')} m`;
  function setHint() {
    const t = revealed
      ? (found.size ? `${found.size} of ${PEAKS.length} summits found` : 'These lines are the real Vancouver North Shore mountains. Can you find a summit?')
      : (touch.matches || narrow.matches ? 'Best viewed on a laptop' : '');
    hint.textContent = t;
    hint.classList.toggle('on', !!t);
  }
  function decodeName(text) {                                   // the same terminal-style decode as the icon captions
    cancelAnimationFrame(nameRaf);
    if (reduce) { nameEl.textContent = text; return; }
    const t0 = performance.now(), n = text.length;
    const step = now => {
      const k = (now - t0) / 420;
      let out = '';
      for (let i = 0; i < n; i++) {
        const at = i / n * .7;
        out += k >= at + .3 || text[i] === ' ' ? text[i] : k >= at ? NOISE[(Math.random() * NOISE.length) | 0] : '';
      }
      nameEl.textContent = out;
      if (k < 1) nameRaf = requestAnimationFrame(step); else nameEl.textContent = text;
    };
    nameRaf = requestAnimationFrame(step);
  }
  function placePin() {
    if (!pinned) return;
    const p = BG.project(pinned[2], pinned[1]);
    pin.style.transform = `translate(${p.x}px, ${p.y}px)`;
  }
  document.addEventListener('click', e => {
    if (!$('#tips').hidden || e.target.closest('a, button, input, textarea, [role="link"]')) return;
    const x = e.clientX, y = e.clientY, here = BG.locate(x, y);
    coordsEl.textContent = `${deg(here.lat, 'N', 'S')}, ${deg(here.lon, 'E', 'W')} · ${meters(Math.max(0, here.ele))}`;
    let best = null, bd = touch.matches ? 34 : 22;               // a summit counts if the click lands this close (px)
    for (const pk of PEAKS) {
      const p = BG.project(pk[2], pk[1]), d = Math.hypot(p.x - x, p.y - y);
      if (d < bd) { bd = d; best = pk; }
    }
    if (best) {
      found.add(best[0]);
      pinned = best; placePin();
      pin.hidden = false; pin.classList.remove('pop'); void pin.offsetWidth; pin.classList.add('pop');
      peakEl.dataset.name = best[0];
      decodeName(best[0]);
      coordsEl.textContent = `${deg(best[1], 'N', 'S')}, ${deg(best[2], 'E', 'W')} · ${meters(best[3])}`;   // snap to the summit
      peakEl.classList.add('on');
    } else {
      peakEl.classList.remove('on');
      delete peakEl.dataset.name;
    }
    setHint();
  });
  addEventListener('scroll', () => {
    if (!revealed && scrollY + innerHeight >= document.documentElement.scrollHeight - 40) { revealed = true; setHint(); }
  }, { passive: true });
  let rT = 0;
  addEventListener('resize', () => { clearTimeout(rT); rT = setTimeout(placePin, 220); });   // after the map is rebuilt
  coordsEl.textContent = touch.matches ? 'Tap the map' : 'Click the map';
  setHint();
  return { placePin, found };
})();

/* ---------- About me: the tips dialog, then an orange circle into the room (and back out of it) ---------- */
const tips = $('#tips'), wipe = $('#wipe'), go = $('#tips-go');
let tipsSrc = null, prefetched = false;
const hot = () => getComputedStyle(document.documentElement).getPropertyValue('--hot').trim() || '#ff6a13';
const radius = (x, y) => Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
function openTips(src) {
  tipsSrc = src; tips.hidden = false; lock(true);
  if (!prefetched) { prefetched = true; document.head.append(Object.assign(document.createElement('link'), { rel: 'prefetch', href: 'room/index.html' })); }
  if (!reduce) $('#tips-card').animate([{ opacity: 0, transform: 'translateY(16px) scale(.98)' }, { opacity: 1, transform: 'none' }], { duration: 400, easing: 'cubic-bezier(.2,.8,.2,1)' });
  go.focus({ preventScroll: true });
}
function closeTips() {
  if (tips.hidden) return;
  tips.hidden = true; lock(false); tipsSrc?.focus({ preventScroll: true }); tipsSrc = null;
}
function wipeTo(url, from) {
  if (reduce) { location.href = url; return; }
  const r = from.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  wipe.style.background = hot(); wipe.hidden = false;
  wipe.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius(x, y)}px at ${x}px ${y}px)`] },
    { duration: 750, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }).finished.then(() => { location.href = url; });
}
go.addEventListener('click', e => { e.preventDefault(); wipeTo(ROOM_URL, go); });
$('#tips-close').addEventListener('click', closeTips);
tips.addEventListener('click', e => { if (e.target === tips) closeTips(); });
tips.addEventListener('keydown', e => {   // keep Tab inside the dialog
  if (e.key !== 'Tab') return;
  const f = [...tips.querySelectorAll('button, a[href]')], i = f.indexOf(document.activeElement);
  if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); } else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
});
// back from the room: the page starts covered in orange, and the circle shrinks into About me
(function back() {
  let flag = null; try { flag = sessionStorage.getItem('vi-room-back'); sessionStorage.removeItem('vi-room-back'); } catch (e) {}
  if (!flag || reduce) { delete document.documentElement.dataset.back; return; }
  const door = document.querySelector('[data-portal]');
  wipe.style.background = hot(); wipe.hidden = false; delete document.documentElement.dataset.back;
  requestAnimationFrame(() => requestAnimationFrame(() => {
    const r = (location.hash === '#p-about' && door ? door : document.body).getBoundingClientRect();
    const x = r.left + Math.min(r.width, innerWidth) / 2, y = location.hash === '#p-about' && door ? r.top + r.height / 2 : innerHeight / 2;
    wipe.animate({ clipPath: [`circle(${radius(x, y)}px at ${x}px ${y}px)`, `circle(0px at ${x}px ${y}px)`] },
      { duration: 600, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'forwards' }).finished.then(() => { wipe.hidden = true; wipe.getAnimations().forEach(a => a.cancel()); if (door && location.hash === '#p-about') door.focus({ preventScroll: true }); });
  }));
})();
const soonEl = Object.assign(document.createElement('div'), { className: 'soon' });
soonEl.setAttribute('role', 'status');
document.body.appendChild(soonEl);
let soonT = 0;
function soon(el) {
  const r = el.getBoundingClientRect();
  soonEl.textContent = 'Coming soon!';
  soonEl.style.left = `${Math.min(Math.max(r.left + r.width / 2, 80), innerWidth - 80)}px`;
  soonEl.style.top = `${r.top}px`;
  soonEl.classList.remove('on'); void soonEl.offsetWidth; soonEl.classList.add('on');
  clearTimeout(soonT); soonT = setTimeout(() => soonEl.classList.remove('on'), 1800);
}
addEventListener('scroll', () => soonEl.classList.remove('on'), { passive: true });
document.addEventListener('click', e => {
  const b = e.target.closest('[data-portal]') || e.target.closest(`a[href="${ROOM_URL}"]:not(#tips-go)`);
  if (!b) return;
  e.preventDefault(); if (ROOM_READY) openTips(b); else soon(b);
});

/* ---------- theme: a circle wipes out from the button ---------- */
const themeBtn = $('#theme');
const isDark = () => { const t = document.documentElement.dataset.theme; return t ? t === 'dark' : matchMedia('(prefers-color-scheme: dark)').matches; };
function syncTheme() {
  const d = isDark();
  document.documentElement.dataset.dark = d ? '1' : '0';
  themeBtn.setAttribute('aria-label', d ? 'Switch to light mode' : 'Switch to dark mode');
}
themeBtn.addEventListener('click', () => {
  const next = isDark() ? 'light' : 'dark';
  const apply = () => { document.documentElement.dataset.theme = next; syncTheme(); BG.recolor(); };
  if (!document.startViewTransition || reduce) return apply();
  const r = themeBtn.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2;
  const Rr = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
  document.documentElement.classList.add('vt-theme');
  const vt = document.startViewTransition(apply);
  vt.ready.then(() => document.documentElement.animate(
    { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${Rr}px at ${x}px ${y}px)`] },
    { duration: 750, easing: 'cubic-bezier(.65,0,.35,1)', pseudoElement: '::view-transition-new(root)' })).catch(() => {});
  vt.finished.finally(() => document.documentElement.classList.remove('vt-theme'));
});
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', () => { syncTheme(); BG.recolor(); });

/* ---------- shared input ---------- */
document.addEventListener('click', e => {
  const a = e.target.closest('a[data-jump]'); if (!a) return;
  e.preventDefault();
  const t = document.querySelector(a.getAttribute('href'));
  if (t) t.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth' });
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') { closeTips(); setMenu(false); } });

syncTheme();
BG.ready.then(() => { BG.build(); setTimeout(() => BG.intro(), 900); });
