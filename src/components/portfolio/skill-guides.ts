/** Short, general-knowledge explainers. One page per entry at /skills/<slug>, image at /public/skills/<slug>.webp. */
export interface SkillGuide {
  slug: string;
  /** Page title. */
  name: string;
  /** One line under the title. */
  tagline: string;
  /** "What is it?" */
  what: string;
  /** Everyday comparison. */
  analogy: string;
  /** "What is it for?" */
  uses: string[];
  /** A concrete situation. */
  example: string;
  /** Name of a 9:16 video in public/videos (.mp4, with a .webp poster). */
  video?: string;
}

/** Keys are the exact labels used in data.ts (skillGroups and marqueeSkills). */
const guides: Record<string, SkillGuide> = {
  // Tech stack
  "TypeScript": {
    slug: "typescript", name: "TypeScript", tagline: "JavaScript that catches mistakes before you run it.",
    what: "TypeScript is a programming language made by Microsoft. It is JavaScript plus types: labels that say what kind of data each value holds. Before the code runs, it is checked and turned into plain JavaScript.",
    analogy: "Like spell-check for code: the mistake is underlined while you are still typing.",
    uses: ["Building websites and web apps", "Finding bugs before users do", "Keeping large codebases easy to change"],
    example: "A price should be a number. If someone passes the text “ten” instead, TypeScript reports the error right away.",
  },
  "Next.js": {
    slug: "nextjs", name: "Next.js", tagline: "A toolkit for building complete, fast websites.",
    what: "Next.js is a framework built on React, the popular library for making user interfaces. React gives you the building blocks; Next.js adds pages, routing, server features and speed improvements.",
    analogy: "React is the bricks. Next.js is the house plan with plumbing and wiring included.",
    uses: ["Company sites, blogs and online shops", "Web apps with logins and dashboards", "Pages that load fast and are easy for Google to read"],
    example: "The page you are reading now was built with Next.js.",
  },
  "PHP": {
    slug: "php", name: "PHP", tagline: "The language behind a large part of the web.",
    what: "PHP is a programming language that runs on the server. It takes a visitor's request, fetches the data it needs, and sends back a finished web page.",
    analogy: "Like a kitchen: you order from the menu, the cooking happens out of sight, and a ready plate arrives.",
    uses: ["Websites built with WordPress", "Forms, logins and online shops", "Business apps with frameworks such as Laravel"],
    example: "You open a WordPress blog. PHP collects the article from the database and builds the page for you.",
  },
  "SQL": {
    slug: "sql", name: "SQL", tagline: "The language for asking a database questions.",
    what: "SQL stands for Structured Query Language. It is used to read, add, change and delete data stored in tables. Most relational databases understand it, with small differences between them.",
    analogy: "Like asking a librarian: you say what you want, not which shelf to walk to.",
    uses: ["Finding specific records quickly", "Adding and updating data", "Making reports, totals and averages"],
    example: "SELECT name FROM customers WHERE city = 'Surabaya' lists every customer in Surabaya.",
    video: "what-is-sql-motion",
  },
  "PostgreSQL": {
    slug: "postgresql", name: "PostgreSQL", tagline: "A free, dependable place to keep data.",
    what: "PostgreSQL, or Postgres, is an open-source database system. It stores data in related tables and is managed with SQL. SQL is the language; PostgreSQL is the program that understands it.",
    analogy: "Like a filing room with a strict clerk: everything has its place, and half-finished paperwork is refused.",
    uses: ["Storing users, orders and payments", "Keeping data correct when many people use it at once", "Handling maps, JSON and other special data"],
    example: "Two cashiers sell the last item at the same moment. With the right rules set, the database lets only one sale through.",
  },
  "Google Cloud Run": {
    slug: "google-cloud-run", name: "Google Cloud Run", tagline: "Run an app without looking after a server.",
    what: "Cloud Run is a Google Cloud service that runs apps packed in containers. Google handles the machines, adds copies when traffic grows, and can scale down to zero when nobody is visiting.",
    analogy: "Like a taxi instead of owning a car: it comes when needed, and you pay for the ride.",
    uses: ["Hosting websites and APIs", "Handling sudden spikes in visitors", "Paying mainly for what is used"],
    example: "A promo goes viral. Cloud Run starts more copies of the app, then removes them when things calm down.",
  },
  "Docker": {
    slug: "docker", name: "Docker", tagline: "Pack an app once, run it almost anywhere.",
    what: "Docker packs an app together with everything it needs, such as libraries and settings, into a container. The container behaves the same on a laptop, an office server or the cloud.",
    analogy: "Like a shipping container: the ship, train or truck does not care what is inside.",
    uses: ["Ending “but it works on my computer”", "Setting up new servers quickly", "Running several apps side by side without conflicts"],
    example: "A new teammate runs one command and gets the app, database and settings ready to use.",
  },
  "CI/CD": {
    slug: "ci-cd", name: "CI/CD", tagline: "Test and release software automatically.",
    what: "CI (Continuous Integration) builds and tests every code change. CD (Continuous Delivery or Deployment) then prepares it for release, or publishes it straight away.",
    analogy: "Like a factory line with quality control: only products that pass the check leave the building.",
    uses: ["Catching broken code early", "Releasing small updates often", "Removing slow, error-prone manual steps"],
    example: "Code is pushed to GitHub, the site is rebuilt, and the new version goes live. If the build fails, the old version stays up.",
  },
  "Git": {
    slug: "git", name: "Git", tagline: "A time machine for code.",
    what: "Git is a version control system. It records every saved change: what changed, when, and by whom. Git is the tool; GitHub is a website that stores Git projects online.",
    analogy: "Like save points in a game: try something risky, and go back if it fails.",
    uses: ["Going back to an earlier version", "Working on one project with many people", "Trying ideas on a separate branch"],
    example: "A new feature breaks the site. With Git, the last working version can be restored in minutes.",
  },
  "REST APIs": {
    slug: "rest-apis", name: "REST APIs", tagline: "How apps talk to each other over the web.",
    what: "An API lets one program ask another for data or actions. REST is a common style for doing this over the web, with clear addresses and simple actions such as GET (read), POST (add) and DELETE (remove).",
    analogy: "Like a waiter: you give your order, the waiter goes to the kitchen and returns with your food.",
    uses: ["Connecting a mobile app to its server", "Using other services, such as maps or payments", "Sharing data between systems"],
    example: "A weather app asks for /weather?city=surabaya and receives the temperature as data.",
  },

  // IT infrastructure
  "Network Administration": {
    slug: "network-administration", name: "Network Administration", tagline: "Keeping every device connected.",
    what: "Network administration is the work of setting up, watching and repairing a computer network: cables, Wi-Fi, switches, routers and IP addresses.",
    analogy: "Like managing city roads: build them, keep traffic flowing and fix the potholes.",
    uses: ["Connecting computers, printers and servers", "Finding the cause of slow or lost connections", "Deciding which devices may join"],
    example: "One floor of an office loses internet. The administrator traces it to a faulty switch and replaces it.",
  },
  "Server Management": {
    slug: "server-management", name: "Server Management", tagline: "Looking after the computers that serve everyone else.",
    what: "A server is a computer that provides files, websites or apps to other computers. Managing it means installing updates, watching its health, controlling access and keeping backups.",
    analogy: "Like caring for a building's generator: nobody notices it until it stops.",
    uses: ["Keeping apps and websites online", "Preventing full disks and overload", "Closing security holes with updates"],
    example: "An alert says a disk is 90% full. It is cleaned up before the app goes down.",
  },
  "Domain Configuration": {
    slug: "domain-configuration", name: "Domain Configuration", tagline: "Connecting names to the right computers.",
    what: "“Domain” has two meanings in IT. On the internet it is a name such as example.com, pointed at a server through DNS. In an office it is a Windows domain: a group of computers managed from one place.",
    analogy: "Like a contact list: you remember the name, and the phone knows the number.",
    uses: ["Making a website open by its name", "Sending email to the right server", "Joining office PCs to the company network"],
    example: "A new office laptop joins the domain, so the employee can sign in with their company account.",
  },
  "Active Directory": {
    slug: "active-directory", name: "Active Directory", tagline: "One central list of a company's users and computers.",
    what: "Active Directory is Microsoft's directory service for Windows networks. It stores user accounts, computers and groups, checks who is signing in, and applies company rules to every device.",
    analogy: "Like a receptionist with the staff list: checks your ID and knows which rooms you may enter.",
    uses: ["One account for many office computers", "Giving access by team or role", "Applying settings to all PCs at once"],
    example: "An employee leaves. Disabling one account stops new sign-ins with it across the company network.",
  },
  "IT Infrastructure Management": {
    slug: "it-infrastructure-management", name: "IT Infrastructure Management", tagline: "Making all the technology work as one.",
    what: "IT infrastructure is everything a company's technology stands on: devices, networks, servers, storage and cloud services. Managing it means planning, running, securing and renewing all of it.",
    analogy: "Like managing a building: power, water, lifts and security all have to work together.",
    uses: ["Preventing downtime", "Planning upgrades and budgets", "Knowing what equipment exists and where it is"],
    example: "Records show 40 laptops are reaching the end of their life, so replacements are planned before they fail.",
  },
  "AWS EC2": {
    slug: "aws-ec2", name: "AWS EC2", tagline: "Rent a computer in Amazon's cloud.",
    what: "EC2 (Elastic Compute Cloud) is an Amazon Web Services product that rents out virtual servers. You choose the size, operating system and location, then start or stop the server when you need to.",
    analogy: "Like renting a room: pick the size, move in today, and leave when you are done.",
    uses: ["Hosting websites and apps", "Running programs 24 hours a day", "Testing without buying hardware"],
    example: "A small shop's app starts on a small server and moves to a larger one as customers grow.",
  },
  "GCP Virtual Machine": {
    slug: "gcp-virtual-machine", name: "GCP Virtual Machine", tagline: "A full computer, running inside Google's cloud.",
    what: "A virtual machine is a computer made of software, running on a much larger physical one. On Google Cloud Platform (GCP), this service is called Compute Engine.",
    analogy: "Like apartments in one tower: shared building, separate homes and separate keys.",
    uses: ["Running apps that need full control of the system", "Hosting databases and background jobs", "Choosing exactly how much CPU and memory to use"],
    example: "A bot that must run day and night lives on a virtual machine, not on someone's laptop.",
  },

  // IT service management
  "ITIL Framework": {
    slug: "itil-framework", name: "ITIL Framework", tagline: "A shared playbook for running IT services well.",
    what: "ITIL is a widely used set of good practices for IT service management. It describes how to plan, deliver, support and improve IT services, so that they bring real value to the business.",
    analogy: "Like a recipe book for IT teams: proven methods, adjusted to your own kitchen.",
    uses: ["Giving teams the same terms and steps", "Handling requests and problems consistently", "Improving services over time"],
    example: "Staff no longer message a random technician. Every request goes through one service desk and is tracked.",
  },
  "Incident Management": {
    slug: "incident-management", name: "Incident Management", tagline: "Getting things working again, fast.",
    what: "An incident is an unplanned interruption or drop in quality of a service. Incident management is the process of recording it, setting its priority, restoring service and telling the people affected.",
    analogy: "Like an emergency room: the most urgent case goes first, and stabilising comes before research.",
    uses: ["Reducing downtime", "Handling the most serious cases first", "Keeping a record to learn from"],
    example: "An ATM goes offline. A ticket is opened, a technician is sent, service returns and the cause is noted.",
  },
  "Change Management": {
    slug: "change-management", name: "Change Management", tagline: "Changing systems without breaking them.",
    what: "In IT, change management is the process of reviewing, approving, scheduling and recording changes to systems. It lowers the risk that an update causes new problems.",
    analogy: "Like renovating a shop: plan it, do it after closing time, and know how to undo it.",
    uses: ["Checking risks before an update", "Choosing the safest time", "Having a way back if it goes wrong"],
    example: "A server update is approved for Sunday at 1 a.m., with a backup ready in case it fails.",
  },
  "IT Governance": {
    slug: "it-governance", name: "IT Governance", tagline: "Making sure IT serves the business.",
    what: "IT governance is the set of rules, roles and decisions that guide how an organisation uses technology. It answers who decides, who is responsible, and whether the money and risk are worth it.",
    analogy: "Like traffic rules: they don't drive the car, but they keep everyone moving safely.",
    uses: ["Matching IT spending to business goals", "Managing risk and legal duties", "Making responsibilities clear"],
    example: "Before buying new software, a company checks its cost, its security and who will own it.",
  },
  "SLA Management": {
    slug: "sla-management", name: "SLA Management", tagline: "Turning “as soon as possible” into a clear promise.",
    what: "An SLA (Service Level Agreement) states the level of service a customer can expect, such as uptime or response time. Managing it means measuring the results and acting when targets are at risk.",
    analogy: "Like a pizza delivery promise: 30 minutes, measured every time.",
    uses: ["Setting clear expectations", "Measuring service with numbers", "Spotting weak points early"],
    example: "A 99% monthly uptime target allows about 7 hours of downtime in a 30-day month.",
  },
  "SOP Development": {
    slug: "sop-development", name: "SOP Development", tagline: "Writing down the right way to do a job.",
    what: "An SOP (Standard Operating Procedure) is a step-by-step guide for a routine task. Developing one means watching how the work is done, choosing the best way, writing it clearly and keeping it current.",
    analogy: "Like furniture assembly instructions: anyone can follow them and get the same result.",
    uses: ["Getting the same result every time", "Training new people faster", "Reducing mistakes and accidents"],
    example: "A laptop setup checklist means every new employee receives a device with the same apps and protection.",
  },

  // Data security
  "Backup & Recovery": {
    slug: "backup-recovery", name: "Backup & Recovery", tagline: "A second copy, for the day the first one is gone.",
    what: "Backup means keeping copies of data in another place. Recovery means bringing it back after a mistake, a broken disk or an attack. A backup is only proven once a restore has been tested.",
    analogy: "Like a spare house key: useless if you keep it inside the locked house.",
    uses: ["Bringing back deleted files", "Continuing after hardware failure", "Recovering from ransomware"],
    example: "The 3-2-1 rule: three copies, on two kinds of storage, with one kept somewhere else.",
  },
  "Information Security": {
    slug: "information-security", name: "Information Security", tagline: "Keeping information private, correct and available.",
    what: "Information security protects data in any form, digital or on paper. It rests on three goals: confidentiality (only the right people see it), integrity (it is not altered) and availability (it is there when needed).",
    analogy: "Like a bank vault: locked, counted, and open to its owner on time.",
    uses: ["Protecting customer and company data", "Preventing leaks and fraud", "Meeting legal requirements"],
    example: "A lost laptop has an encrypted disk, so whoever finds it cannot read the files without the key.",
  },
  "Network Security": {
    slug: "network-security", name: "Network Security", tagline: "Guarding the roads that data travels on.",
    what: "Network security protects a network and the data moving through it. It combines tools such as firewalls, VPNs and monitoring with rules about who and what may connect.",
    analogy: "Like security at an office gate: known guests pass, strangers are stopped.",
    uses: ["Blocking unwanted connections", "Protecting data while it is being sent", "Noticing unusual activity"],
    example: "Guest Wi-Fi is kept separate, so visitors can go online without reaching the office servers.",
  },
  "Access Control": {
    slug: "access-control", name: "Access Control", tagline: "The right people, the right doors.",
    what: "Access control decides who can see or do what. It has two steps: authentication (proving who you are) and authorisation (checking what you are allowed to do).",
    analogy: "Like a hotel key card: it opens your room and the gym, but not other rooms.",
    uses: ["Limiting access to sensitive data", "Reducing damage if an account is stolen", "Knowing who did what"],
    example: "A cashier can record sales, but only the manager can change prices.",
  },

  // ML & AI
  "Python": {
    slug: "python", name: "Python", tagline: "A programming language that reads almost like English.",
    what: "Python is a general-purpose programming language known for clear, short code. It has a huge collection of ready-made libraries, which makes it a favourite for data and AI work.",
    analogy: "Like a Swiss army knife: one handle, with a tool for nearly every job.",
    uses: ["Data analysis and machine learning", "Automating repetitive tasks", "Building web servers and APIs"],
    example: "A ten-line script renames hundreds of files in seconds.",
  },
  "XGBoost": {
    slug: "xgboost", name: "XGBoost", tagline: "Many small decision trees, one strong prediction.",
    what: "XGBoost is a machine learning library. It builds small decision trees one after another, and each new tree corrects the errors of those before it. It works especially well on data arranged in tables.",
    analogy: "Like a team reviewing an exam: each person fixes what the last one missed.",
    uses: ["Detecting fraud", "Predicting sales or prices", "Scoring risk"],
    example: "Given past transactions, it estimates how likely a new one is to be fraud.",
  },
  "scikit-learn": {
    slug: "scikit-learn", name: "scikit-learn", tagline: "The classic starter kit for machine learning.",
    what: "scikit-learn is a free Python library with ready-to-use machine learning methods. It covers preparing data, training models and checking how good they are, all in a similar style.",
    analogy: "Like a well-organised toolbox: every tool has the same handle.",
    uses: ["Sorting items into categories", "Predicting numbers", "Grouping similar things"],
    example: "Train it on labelled emails, and it learns to separate spam from normal messages.",
  },
  "ML Pipeline": {
    slug: "ml-pipeline", name: "ML Pipeline", tagline: "From raw data to prediction, step by step.",
    what: "An ML (machine learning) pipeline is the chain of steps that turns raw data into a working model: collect, clean, train, test, deploy and monitor. Automating it makes results repeatable.",
    analogy: "Like a water treatment plant: raw water goes in, each station cleans it further, and safe water comes out.",
    uses: ["Repeating training with fresh data", "Avoiding manual mistakes", "Keeping models accurate over time"],
    example: "Every week, new sales data is cleaned, the model is retrained, and it is used only if it scores better.",
  },
  "FastAPI": {
    slug: "fastapi", name: "FastAPI", tagline: "Build web APIs in Python, quickly.",
    what: "FastAPI is a Python framework for creating APIs, the doors through which apps exchange data. It checks incoming data automatically and generates an interactive documentation page.",
    analogy: "Like a service counter with a smart form: wrong entries are returned before they reach the staff.",
    uses: ["Making a machine learning model usable by apps", "Backends for web and mobile apps", "Real-time features with WebSocket"],
    example: "An app sends a photo to a FastAPI server, which runs an AI model and returns the answer.",
  },
  "RAG Pipelines": {
    slug: "rag-pipelines", name: "RAG Pipelines", tagline: "Let AI look things up before it answers.",
    what: "RAG stands for Retrieval-Augmented Generation. The system first searches your documents for relevant parts, then gives them to an AI model to write the answer. This reduces made-up answers, but does not remove them entirely.",
    analogy: "Like an open-book exam: find the right page first, then answer.",
    uses: ["Chatbots that know company documents", "Answers that can show their source", "Using new information without retraining the AI"],
    example: "A technician asks about an error code. The assistant finds the manual page and explains the fix.",
  },
  "LLM APIs (Claude, Gemini, ChatGPT)": {
    slug: "llm-apis", name: "LLM APIs", tagline: "Add an AI brain to your own app.",
    what: "An LLM (Large Language Model) is AI trained on huge amounts of text to understand and write language. Through an API, your app can send it a request and use the reply. Claude is made by Anthropic, Gemini by Google and ChatGPT by OpenAI.",
    analogy: "Like electricity from the grid: you use the power without building the power station.",
    uses: ["Chat assistants and customer support", "Summarising and translating text", "Turning messy text into neat data"],
    example: "A shop app sends 200 reviews to an LLM and gets back the five most common complaints.",
  },

  // AI-assisted development
  "Advanced Prompt Engineering": {
    slug: "prompt-engineering", name: "Prompt Engineering", tagline: "Asking AI clearly, so it answers well.",
    what: "A prompt is the instruction given to an AI. Prompt engineering is the skill of designing it: giving context, examples, limits and the format you want, then testing and improving it.",
    analogy: "Like briefing a new colleague: the clearer the brief, the better the work.",
    uses: ["Getting accurate, consistent answers", "Guiding AI through complex tasks", "Making AI output fit into an app"],
    example: "“Write about coffee” is vague. “Write 3 short captions for a coffee shop, friendly tone” works far better.",
  },
  "Rapid Prototyping": {
    slug: "rapid-prototyping", name: "Rapid Prototyping", tagline: "Build a rough version first, learn early.",
    what: "Rapid prototyping means making a simple working version of an idea in a short time. People try it, you learn what is wrong, and you improve it before spending serious time and money.",
    analogy: "Like a test drive: you find out before you buy.",
    uses: ["Testing ideas cheaply", "Getting feedback from real users", "Showing instead of only explaining"],
    example: "A cashier app begins as one clickable screen. Shop staff try it, and half of the buttons turn out to be unnecessary.",
  },
  "Logic Formulation": {
    slug: "logic-formulation", name: "Logic Formulation", tagline: "Turning a real problem into clear steps.",
    what: "Logic formulation is working out the exact rules and order of steps before writing code: what goes in, which conditions apply and what should come out. Computers do only what they are told, so the logic has to be complete.",
    analogy: "Like giving directions to someone who has never seen the city: no step can be skipped.",
    uses: ["Planning features before coding", "Handling unusual cases", "Giving precise instructions to AI tools"],
    example: "If the total is over 100,000 and the customer is a member, give 10% off. Otherwise, charge the full price.",
  },
  "System Architecture": {
    slug: "system-architecture", name: "System Architecture", tagline: "The blueprint behind an application.",
    what: "System architecture describes the main parts of a system, what each part does and how they connect. Good architecture makes an app easier to grow, repair and secure.",
    analogy: "Like a house blueprint: moving a wall on paper is far cheaper than after it is built.",
    uses: ["Deciding how the parts work together", "Preparing for more users", "Limiting damage when one part fails"],
    example: "A shop app is split into the screen customers see, the server that handles orders and the database that stores them.",
  },
  "Cursor": {
    slug: "cursor", name: "Cursor", tagline: "A code editor with AI built in.",
    what: "Cursor is a code editor based on Visual Studio Code. Its AI can read your project, suggest the next lines, answer questions and make changes across several files.",
    analogy: "Like writing with a co-author who has already read the whole book.",
    uses: ["Writing code faster", "Understanding unfamiliar projects", "Editing many files with one request"],
    example: "Type “add a search box to this page”, review the suggested changes, then accept or reject them.",
  },
  "Antigravity 2.0": {
    slug: "antigravity", name: "Google Antigravity", tagline: "A workspace where AI agents do the coding tasks.",
    what: "Antigravity is Google's development tool built around AI agents. You describe a goal; agents plan the work, write code and test it, while you guide them and review the result.",
    analogy: "Like being a site manager: you set the goals and inspect the work instead of laying each brick.",
    uses: ["Handing whole tasks to AI agents", "Running several tasks at the same time", "Reviewing plans and results before using them"],
    example: "One agent fixes a bug while another writes tests. You check both when they are ready.",
  },
  "GitHub Copilot": {
    slug: "github-copilot", name: "GitHub Copilot", tagline: "An AI pair programmer inside your editor.",
    what: "GitHub Copilot is an AI coding assistant from GitHub. It suggests code while you type, answers questions in a chat and can take on larger coding tasks. Its suggestions can be wrong, so they still need review.",
    analogy: "Like autocomplete on your phone, but for whole blocks of code.",
    uses: ["Finishing repetitive code", "Explaining code in plain language", "Drafting tests and documentation"],
    example: "Write a comment such as “check if an email is valid”, and Copilot proposes the function.",
  },
};

/** Shorter labels in the moving ticker that share a page with a longer one. */
const aliases: Record<string, string> = {
  "ITIL": "ITIL Framework",
  "Prompt Engineering": "Advanced Prompt Engineering",
};

export const allGuides = Object.values(guides);

export function guideForLabel(label: string): SkillGuide {
  const guide = guides[aliases[label] ?? label];
  if (!guide) throw new Error(`No skill guide for "${label}". Add one in skill-guides.ts.`);
  return guide;
}

export const skillHref = (label: string) => `/skills/${guideForLabel(label).slug}/`;
