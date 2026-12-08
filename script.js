const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

const menuToggle = $('#menu-toggle');
const mainNav = $('#main-nav');
menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
});
$$('#main-nav a').forEach((link) => link.addEventListener('click', () => {
  mainNav.classList.remove('open');
  menuToggle?.setAttribute('aria-expanded', 'false');
}));

const clock = $('#local-clock');
function updateClock() {
  if (!clock) return;
  clock.textContent = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Karachi', hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false }).format(new Date()) + ' PKT';
}
updateClock();
setInterval(updateClock, 1000);
$('#year').textContent = String(new Date().getFullYear());

const revealTargets = $$('.section, .project-card, .stack-card, .cert-card, .timeline-item');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
    if (entry.isIntersecting) { entry.target.classList.add('is-visible'); observer.unobserve(entry.target); }
  }), { threshold: 0.08 });
  revealTargets.forEach((target) => observer.observe(target));
}

const typed = $('#terminal-typing');
const phrases = ['craft --future', 'build --with-purpose', 'sudo make ideas-real'];
let phraseIndex = 0;
if (typed && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  setInterval(() => { phraseIndex = (phraseIndex + 1) % phrases.length; typed.textContent = phrases[phraseIndex]; }, 2600);
}

const contactForm = $('#contact-form');
contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!contactForm.reportValidity()) return;
  const formData = new FormData(contactForm);
  const name = String(formData.get('name') || '').trim();
  const email = String(formData.get('email') || '').trim();
  const message = String(formData.get('message') || '').trim();
  const subject = encodeURIComponent('Portfolio enquiry from ' + name);
  const body = encodeURIComponent('Name: ' + name + '\nEmail: ' + email + '\n\n' + message);
  $('#form-note').textContent = 'Opening your email application with the message prepared…';
  window.location.href = 'mailto:contact.syedtayyab@gmail.com?subject=' + subject + '&body=' + body;
});

const commandForm = $('#command-form');
const commandInput = $('#command-input');
const terminalOutput = $('#terminal-output');
const commands = {
  help: 'Available commands: help, whoami, about, skills, projects, certs, contact, github, clear, date',
  whoami: 'Syed Tayyab — MR. NULL. Web developer, Shopify specialist and AI automation learner based in Lahore, Pakistan.',
  about: 'I build responsive websites, Shopify storefronts and personal software projects. Currently exploring Python, n8n, LLM apps and agentic workflows.',
  skills: 'Web: HTML, CSS, JavaScript, React. Commerce: Shopify, Liquid. Automation: Python (intermediate), n8n, LLM tools. Workflow: Git, GitHub, VS Code, Vercel.',
  projects: 'Featured projects: ZEX, TypeNova and Wallet Guard AI. Scroll to /projects or visit github.com/mrnullexe.',
  certs: 'Six certificate records are listed in /certificates. Select any credential card to open its certificate image.',
  contact: 'Email: contact.syedtayyab@gmail.com | WhatsApp: wa.link/2kcu9o',
  github: 'Opening GitHub profile: github.com/mrnullexe'
};
function printLine(text, className = '') {
  const line = document.createElement('p');
  if (className) line.className = className;
  line.textContent = text;
  terminalOutput.append(line);
  terminalOutput.scrollTop = terminalOutput.scrollHeight;
}
commandForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const command = commandInput.value.trim().toLowerCase();
  if (!command) return;
  printLine('visitor@null:~$ ' + command, 'command-echo');
  commandInput.value = '';
  if (command === 'clear') { terminalOutput.replaceChildren(); return; }
  if (command === 'date') printLine(new Date().toString());
  else if (commands[command]) {
    printLine(commands[command]);
    if (command === 'github') window.open('https://github.com/mrnullexe', '_blank', 'noopener,noreferrer');
  } else printLine('Command not found: ' + command + '. Type help to see available commands.', 'command-error');
});