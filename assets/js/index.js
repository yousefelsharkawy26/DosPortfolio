// ─── ASCII Art ───────────────────────────────────────────────────────────────
const ASCII = `
  ██████╗ ███████╗██╗   ██╗    ██████╗  ██████╗ ██████╗ ████████╗███████╗ ██████╗ ██╗     ██╗ ██████╗ 
  ██╔══██╗██╔════╝██║   ██║    ██╔══██╗██╔═══██╗██╔══██╗╚══██╔══╝██╔════╝██╔═══██╗██║     ██║██╔═══██╗
  ██║  ██║█████╗  ██║   ██║    ██████╔╝██║   ██║██████╔╝   ██║   █████╗  ██║   ██║██║     ██║██║   ██║
  ██║  ██║██╔══╝  ╚██╗ ██╔╝    ██╔═══╝ ██║   ██║██╔══██╗   ██║   ██╔══╝  ██║   ██║██║     ██║██║   ██║
  ██████╔╝███████╗ ╚████╔╝     ██║     ╚██████╔╝██║  ██║   ██║   ██║     ╚██████╔╝███████╗██║╚██████╔╝
  ╚═════╝ ╚══════╝  ╚═══╝      ╚═╝      ╚═════╝ ╚═╝  ╚═╝   ╚═╝   ╚═╝      ╚═════╝ ╚══════╝╚═╝ ╚═════╝ `.trimStart();

// ─── Sequence Definition ─────────────────────────────────────────────────────
const SEQUENCE = [
  {
    cmd: 'whoami',
    delay: 900,
    output: () => [
      { type: 'divider', text: '════════════════════════════════════════════════════════════' },
      { type: 'head',    text: '  IDENTITY FILE :: [CLASSIFIED — LEVEL 5 CLEARANCE]' },
      { type: 'divider', text: '════════════════════════════════════════════════════════════' },
      { type: 'spacer' },
      { type: 'normal',  text: '  NAME       : Yousef Elsharkawy Abd-Elfatah' },
      { type: 'normal',  text: '  ROLE       : Full Stack Developer' },
      { type: 'normal',  text: '  LOCATION   : Dakahlia, Mansoura, Egypt' },
      { type: 'normal',  text: '  STATUS     : ' + wrapHi('AVAILABLE FOR HIRE') },
      { type: 'spacer' },
      { type: 'normal',  text: '  MISSION    : Building scalable, performant web applications' },
      { type: 'normal',  text: '               that solve real problems for real humans.' },
      { type: 'spacer' },
      { type: 'normal',  text: '  PROFILE    : I live at the intersection of clean code and' },
      { type: 'normal',  text: '               delightful UX. 6+ years shipping products from' },
      { type: 'normal',  text: '               concept to production — solo and in teams.' },
      { type: 'normal',  text: '               Obsessed with performance, accessibility, and' },
      { type: 'normal',  text: '               the craft of writing maintainable systems.' },
      { type: 'spacer' },
      { type: 'dim',     text: '  [whoami completed successfully]' },
    ]
  },
  {
    cmd: 'dir C:\\Skills',
    delay: 700,
    output: () => [
      { type: 'divider', text: '════════════════════════════════════════════════════════════' },
      { type: 'head',    text: '  Directory of C:\\Skills' },
      { type: 'divider', text: '════════════════════════════════════════════════════════════' },
      { type: 'spacer' },
      { type: 'dim',     text: '  Volume in drive C is ALEX-DEV' },
      { type: 'dim',     text: '  Volume Serial Number is 1337-C0DE' },
      { type: 'spacer' },
      { type: 'head',    text: '  [Frontend]' },
      { type: 'normal',  text: '    HTML5           CSS3 / SASS       JavaScript (ES2023+)' },
      { type: 'normal',  text: '    TypeScript       React 18          Next.js 14' },
      { type: 'normal',  text: '    Tailwind CSS     Framer Motion     Webpack / Vite' },
      { type: 'spacer' },
      { type: 'head',    text: '  [Backend]' },
      { type: 'normal',  text: '    Node.js          Express.js        NestJS' },
      { type: 'normal',  text: '    Python 3          Django / FastAPI  PHP 8' },
      { type: 'normal',  text: '    REST APIs         GraphQL           WebSockets' },
      { type: 'spacer' },
      { type: 'head',    text: '  [Database]' },
      { type: 'normal',  text: '    PostgreSQL        MySQL             SQLite' },
      { type: 'normal',  text: '    MongoDB           Redis             Prisma ORM' },
      { type: 'spacer' },
      { type: 'head',    text: '  [Tools & Platforms]' },
      { type: 'normal',  text: '    Git / GitHub      Docker            Linux / Bash' },
      { type: 'normal',  text: '    AWS (EC2/S3/Lambda) Vercel          Nginx' },
      { type: 'normal',  text: '    Jest / Vitest      CI/CD Pipelines  Figma' },
      { type: 'spacer' },
      { type: 'dim',     text: '     12 skill categor(ies)   0 byte(s) free' },
      { type: 'dim',     text: '  [dir completed successfully]' },
    ]
  },
  {
    cmd: 'run projects.exe',
    delay: 800,
    output: () => [
      { type: 'divider', text: '════════════════════════════════════════════════════════════' },
      { type: 'head',    text: '  PROJECTS.EXE — Executing portfolio manifest...' },
      { type: 'divider', text: '════════════════════════════════════════════════════════════' },
      { type: 'spacer' },
      { type: 'table' },
      { type: 'spacer' },
      { type: 'dim',     text: '  [projects.exe exited with code 0 — all projects nominal]' },
    ]
  },
  {
    cmd: 'contact --info',
    delay: 600,
    output: () => [
      { type: 'divider', text: '════════════════════════════════════════════════════════════' },
      { type: 'head',    text: '  CONTACT PROTOCOL INITIALISED' },
      { type: 'divider', text: '════════════════════════════════════════════════════════════' },
      { type: 'spacer' },
      { type: 'normal',  text: '  EMAIL      : anayousef1112@gmail.com' },
      { type: 'normal',  text: '  GITHUB     : <a href="https://github.com/yousefelsharkawy26" target="_blank">https://github.com/yousefelsharkawy26</a>' },
      { type: 'normal',  text: '  LINKEDIN   : <a href="https://www.linkedin.com/in/yousefelsharkawy984" target="_blank">linkedin.com/in/yousefelsharkawy984</a>' },
      { type: 'normal',  text: '  TWITTER/X  : <a href="https://x.com/YousefElshar" target="_blank">x.com/YousefElshar</a>' },
      { type: 'spacer' },
      { type: 'normal',  text: '  TIMEZONE   : UTC+02:00 — available globally' },
      { type: 'normal',  text: '  RESPONSE   : typically within 24h' },
      { type: 'spacer' },
      { type: 'dim',     text: '  [contact --info returned 0 errors]' },
    ]
  }
];

// Projects data for table
const PROJECTS = [
  {
    name: 'NeuralCart',
    desc: 'AI-powered e-commerce platform with real-time recommendations and sub-50ms API response times.',
    tech: 'Next.js · Node · PostgreSQL · Redis · AWS'
  },
  {
    name: 'DevOpsBoard',
    desc: 'A self-hosted CI/CD dashboard with Slack alerts, GitHub integration, and deployment heatmaps.',
    tech: 'React · Python/FastAPI · Docker · WebSocket'
  },
  {
    name: 'ChainVault',
    desc: 'Decentralised file storage with end-to-end encryption, IPFS pinning, and wallet-based auth.',
    tech: 'TypeScript · Solidity · IPFS · Ethers.js'
  }
];

// ─── Helpers ──────────────────────────────────────────────────────────────────
function wrapHi(t) { return `<span class="output-hi">${t}</span>`; }

function makeTableHTML() {
  let h = `<table class="tbl">
    <tr>
      <th>PROJECT</th>
      <th>DESCRIPTION</th>
      <th>TECH STACK</th>
    </tr>`;
  PROJECTS.forEach(p => {
    h += `<tr>
      <td style="color:var(--amber);white-space:nowrap">${p.name}</td>
      <td>${p.desc}</td>
      <td class="td-tech">${p.tech}</td>
    </tr>`;
  });
  return h + '</table>';
}

// ─── Typing Engine ────────────────────────────────────────────────────────────
const output  = document.getElementById('output');
const terminal = document.getElementById('terminal');
const cursor  = document.getElementById('cursor');

let isAnimating = false;

function scrollBottom() {
  terminal.scrollTop = terminal.scrollHeight;
}

// Type text char-by-char into an element
function typeInto(el, text, speed, resolve) {
  let i = 0;
  function next() {
    if (i < text.length) {
      el.textContent += text[i++];
      scrollBottom();
      setTimeout(next, speed + (Math.random() * speed * 0.5));
    } else {
      resolve();
    }
  }
  next();
}

// Render one line item
function renderLine(item) {
  return new Promise(resolve => {
    if (item.type === 'spacer') {
      const sp = document.createElement('span');
      sp.className = 'spacer';
      output.insertBefore(sp, cursor);
      return resolve();
    }
    if (item.type === 'table') {
      const wrapper = document.createElement('div');
      wrapper.style.padding = '0 0 4px 0';
      wrapper.innerHTML = makeTableHTML();
      output.insertBefore(wrapper, cursor);
      scrollBottom();
      return resolve();
    }

    const span = document.createElement('span');
    span.className = 'line';
    if (item.type === 'dim')     span.classList.add('output-dim');
    if (item.type === 'head')    span.classList.add('output-head');
    if (item.type === 'divider') span.classList.add('divider');
    if (item.type === 'normal')  span.classList.add('output');

    // If contains HTML (links) render immediately
    if (/<[a-z][\s\S]*>/i.test(item.text)) {
      span.innerHTML = item.text;
      output.insertBefore(span, cursor);
      scrollBottom();
      return resolve();
    }

    output.insertBefore(span, cursor);
    // Fast-print output (no need to type char-by-char for multi-line blocks)
    span.textContent = item.text;
    scrollBottom();
    resolve();
  });
}

async function sleep(ms) {
  return new Promise(r => setTimeout(r, ms));
}

async function runSequence(seq) {
  for (const step of seq) {
    await sleep(600);

    // Print prompt
    const promptLine = document.createElement('span');
    promptLine.className = 'line';
    promptLine.innerHTML = '<span class="prompt">C:\\&gt;&nbsp;</span>';
    const cmdSpan = document.createElement('span');
    cmdSpan.className = 'cmd-text';
    promptLine.appendChild(cmdSpan);
    output.insertBefore(promptLine, cursor);
    scrollBottom();

    // Type command
    await new Promise(resolve => typeInto(cmdSpan, step.cmd, 55, resolve));
    await sleep(step.delay);

    // Print newline
    output.insertBefore(document.createElement('br'), cursor);

    // Print output lines
    const lines = step.output();
    for (const item of lines) {
      await renderLine(item);
      await sleep(18);
    }

    output.insertBefore(document.createElement('br'), cursor);
  }
}

// ─── Boot Sequence ────────────────────────────────────────────────────────────
async function boot() {
  // Render ASCII art fast
  const asciiEl = document.getElementById('ascii-art');
  asciiEl.textContent = ASCII;

  await sleep(600);
  isAnimating = true;
  await runSequence(SEQUENCE);
  isAnimating = false;
  showPrompt();
}

function showPrompt() {
  // Nothing extra needed — input line is always visible
}

// ─── Clock ────────────────────────────────────────────────────────────────────
function updateClock() {
  const now = new Date();
  document.getElementById('clock').textContent =
    now.toTimeString().slice(0,8);
}
setInterval(updateClock, 1000);
updateClock();

// ─── User Input ───────────────────────────────────────────────────────────────
const userinput = document.getElementById('userinput');

userinput.addEventListener('keydown', async e => {
  if (e.key !== 'Enter') return;
  const val = userinput.value.trim().toLowerCase();
  userinput.value = '';
  if (!val) return;
  if (isAnimating) return;

  // Echo the command
  const echoLine = document.createElement('span');
  echoLine.className = 'line';
  echoLine.innerHTML = `<span class="prompt">C:\\&gt;&nbsp;</span><span class="cmd-text">${escHtml(val)}</span>`;
  output.insertBefore(echoLine, cursor);
  output.insertBefore(document.createElement('br'), cursor);
  scrollBottom();

  if (val === 'clear' || val === 'cls') {
    // Remove everything except the cursor
    Array.from(output.childNodes).forEach(n => { if (n !== cursor) n.remove(); });
    return;
  }

  if (val === 'help') {
    const helpLines = [
      { type: 'head',   text: '  Available commands:' },
      { type: 'normal', text: '    whoami           — who is this person?' },
      { type: 'normal', text: '    dir C:\\Skills    — list all technical skills' },
      { type: 'normal', text: '    run projects.exe — show portfolio projects' },
      { type: 'normal', text: '    contact --info   — get in touch' },
      { type: 'normal', text: '    clear            — clear the terminal' },
      { type: 'normal', text: '    help             — show this message' },
      { type: 'spacer' },
    ];
    isAnimating = true;
    for (const l of helpLines) { await renderLine(l); await sleep(15); }
    isAnimating = false;
    return;
  }

  // Map commands
  const cmdMap = {
    'whoami':           [SEQUENCE[0]],
    'dir':              [SEQUENCE[1]],
    'dir c:\\skills':   [SEQUENCE[1]],
    'dir c:/skills':    [SEQUENCE[1]],
    'run projects.exe': [SEQUENCE[2]],
    'run projects':     [SEQUENCE[2]],
    'projects':         [SEQUENCE[2]],
    'contact --info':   [SEQUENCE[3]],
    'contact':          [SEQUENCE[3]],
  };

  const match = cmdMap[val];
  if (match) {
    isAnimating = true;
    await runSequence(match);
    isAnimating = false;
  } else {
    const errLine = document.createElement('span');
    errLine.className = 'line output-dim';
    errLine.textContent = `  Bad command or file name: '${val}'. Type 'help' for commands.`;
    output.insertBefore(errLine, cursor);
    output.insertBefore(document.createElement('br'), cursor);
    scrollBottom();
  }
});

// Escape HTML helper
function escHtml(s) {
  return s.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
}

// Focus input on click anywhere
document.getElementById('terminal').addEventListener('click', () => userinput.focus());

// ─── GO ───────────────────────────────────────────────────────────────────────
boot();
userinput.focus();