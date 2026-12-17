const LEVELS={
  "1": "Level 1 · Foundation & Orientation",
  "2": "Level 2 · Systems, Compliance & Culture",
  "3": "Level 3 · Employee Relations, Recruiting & Recognition",
  "4": "Level 4 · Labor Law & HR Financial Acumen"
};
const CERTS={
  "1": {
    "name": "IRG Certified Shift Leader",
    "role": "Restaurant Manager",
    "theme": "Foundation & Orientation"
  },
  "2": {
    "name": "IRG Certified Business Leader",
    "role": "Assistant General Manager",
    "theme": "Systems, Compliance & Culture"
  },
  "3": {
    "name": "IRG Certified General Manager",
    "role": "General Manager",
    "theme": "Employee Relations, Recruiting & Recognition"
  },
  "4": {
    "name": "IRG Certified Performance Coach",
    "role": "Director of Operations / MUM",
    "theme": "Labor Law & HR Financial Acumen"
  }
};
const MODULES=[
  {
    "id": "8.1",
    "level": 1,
    "type": "course",
    "title": "The Employee Handbook",
    "subtitle": "Who we are & the rules we live by",
    "audience": "All New Managers / Shift Leaders",
    "time": "Training",
    "why": "The handbook training is the foundation. It covers who IRG is — our history, mission, core values, restaurant portfolio, and how we’re structured — and the policies every team member operates under, from dress code and attendance to cell phones, conduct, drugs and alcohol, and more. Every leader should be able to speak to our identity and point anyone to the right policy.",
    "objectives": [
      "Say who IRG is, the mission, and the core values in your own words.",
      "Know and model the handbook’s policy areas (dress code, attendance, cell phones, conduct, and more).",
      "Direct any team member to the right policy, and know when to escalate."
    ],
    "courses": [
      {
        "name": "A Manager’s Guide to the Employee Handbook",
        "url": "https://irghospitality.github.io/manager-handbook/",
        "covers": "Company history, mission, core values, the restaurant portfolio, and organizational structure — plus all handbook policy areas: dress code, attendance, cell phone & technology, drugs & alcohol, smoking, and the code of conduct."
      }
    ],
    "content": [],
    "scenario": null,
    "check": [],
    "field": [],
    "signoff": []
  },
  {
    "id": "8.2",
    "level": 1,
    "type": "course",
    "title": "Respectful Workplace & Harassment Prevention",
    "subtitle": "Required Level 1 training",
    "audience": "All New Managers / Shift Leaders",
    "time": "Training",
    "why": "A respectful, harassment-free workplace is both a legal requirement and a core leadership responsibility. This required Level 1 training covers what harassment and a hostile work environment look like, your obligations as a manager, how to prevent problems before they start, and how to respond correctly when something is raised.",
    "objectives": [
      "Recognize harassment and a hostile work environment, and your duty to act.",
      "Prevent issues before they start and respond correctly when a concern is raised.",
      "Complete the required training (pass at 85% before managing independently; annual renewal)."
    ],
    "courses": [
      {
        "name": "Respectful Workplace & Harassment Prevention",
        "url": "https://irghospitality.github.io/harassment/",
        "covers": "Required Level 1 training. Must pass at 85% before managing independently. Annual renewal."
      }
    ],
    "content": [],
    "scenario": null,
    "check": [],
    "field": [],
    "signoff": []
  },
  {
    "id": "8.3",
    "level": 1,
    "type": "course",
    "title": "Getting Started: Sling & Toast Basics",
    "subtitle": "The everyday basics, one shift at a time",
    "audience": "All New Managers / Shift Leaders",
    "time": "~20 min",
    "why": "Before anyone learns the deeper functions, they need to be comfortable with the two tools they touch constantly: Sling for their schedule and communication, and Toast for their pay. This is the simple, sit-down-together session using Sling’s own getting-started video and Toast’s employee guide. Nothing advanced — just the basics, done right. (The full manager-level deep dive comes later in Level 2.)",
    "objectives": [
      "Accept your Sling invite, find your schedule, and set your availability.",
      "Use Sling to communicate with your team and turn on shift reminders.",
      "Log into Toast Payroll and the MyToast app.",
      "Find your paystubs, set up direct deposit, and view your timesheets in Toast."
    ],
    "courses": [
      {
        "name": "Sling — “So You Got Invited to Join Sling”",
        "url": "https://youtu.be/mm3Ppmh0ILU",
        "covers": "Sling’s short getting-started video: accepting your invite, setting up your account, and finding your way around."
      },
      {
        "name": "Toast Payroll — Employee Resources",
        "url": "https://support.toasttab.com/en/article/Toast-Payroll-Employee-Resources",
        "covers": "Logging in, the MyToast app, finding paystubs and W-2s, setting up direct deposit, and viewing timesheets."
      }
    ],
    "content": [
      {
        "t": "h",
        "x": "Sling — your schedule & your team"
      },
      {
        "t": "ol",
        "x": [
          "Accept your invite: you’ll get an email or text to join Sling. Follow it to set up your account (or download the Sling app and log in).",
          "Find your schedule: your upcoming shifts show on your dashboard. Check it the day before every shift so you’re never surprised.",
          "Set your availability: mark the times you can and can’t work so you’re scheduled around your life.",
          "Read messages & announcements: shift notes from your manager live in Sling — read them before you clock in.",
          "Turn on shift reminders so the app nudges you before a shift and if you forget to clock in."
        ]
      },
      {
        "t": "callout",
        "title": "One habit that prevents most problems",
        "lines": [
          "Check Sling the night before each shift. Most “I didn’t know I was working” problems disappear once this becomes a habit."
        ]
      },
      {
        "t": "h",
        "x": "Toast — your pay & your info"
      },
      {
        "t": "p",
        "x": "Toast Payroll is where your pay lives. You can use it on the web at payroll.toasttab.com or on the MyToast phone app. Here’s the basics from the employee guide."
      },
      {
        "t": "table",
        "head": [
          "What you want to do",
          "How"
        ],
        "rows": [
          [
            "Log in",
            "Go to payroll.toasttab.com, enter your email, then your password. Forgot your password? Choose “Don’t remember your password?” to reset it. Your manager can tell you which email is on file."
          ],
          [
            "Get the app",
            "Download MyToast on your phone and log in with the same email/password — check your schedule, tips, clock times, paystubs, and chat in one place."
          ],
          [
            "Find a paystub",
            "MyToast: the Pay tab. Web: My Profile → Pay History."
          ],
          [
            "Set up / change direct deposit",
            "Web: My Profile → Payment Method → Direct deposit → Add bank account. You’ll verify your identity with a texted code, then link your bank."
          ],
          [
            "View your timesheets",
            "Web: My Profile → Pay History → Timesheets to see the days and hours you’ve worked."
          ],
          [
            "Get your W-2",
            "MyToast Pay tab, or web: My Profile → Taxes & Documents. (W-2s post in January.)"
          ]
        ]
      },
      {
        "t": "callout",
        "title": "If a punch gets missed",
        "lines": [
          "Forgot to clock in or out? Tell a manager before you leave that shift — not the next day. A same-day fix keeps everyone’s pay correct."
        ]
      }
    ],
    "scenario": null,
    "check": [],
    "field": [
      "Accept your Sling invite, find your next shift, and set your availability.",
      "Log into Toast Payroll (or MyToast), locate a paystub, and confirm your direct deposit is set up."
    ],
    "signoff": [
      "Sling & Toast basics reviewed together",
      "Can find schedule + set availability in Sling",
      "Logged into Toast and found a paystub",
      "Direct deposit confirmed",
      "Knows the missed-punch rule"
    ]
  },
  {
    "id": "8.4",
    "level": 1,
    "type": "self",
    "title": "New Hire Orientation",
    "subtitle": "Your role as a welcomer",
    "audience": "All New Managers / Shift Leaders",
    "time": "~25 min",
    "why": "A new team member’s job doesn’t start with a menu — it starts with a decision: “Is this a place I want to be?” That decision is shaped less by paperwork and more by how the shift feels, and the person who sets that feeling is you. During orientation you are the culture ambassador.",
    "objectives": [
      "Explain why orientation is a retention role, not a paperwork role.",
      "Run the New Hire Welcome Checklist from greeting to end-of-shift check-in.",
      "Assign and brief a Shift Buddy effectively.",
      "State the 90-Day Retention Rule and connect Day 1 behavior to the IRG target."
    ],
    "content": [
      {
        "t": "h",
        "x": "The New Hire Welcome Checklist"
      },
      {
        "t": "p",
        "x": "Work through every item, in order, on a new hire’s first shift."
      },
      {
        "t": "table",
        "head": [
          "#",
          "Do This",
          "Why It Works"
        ],
        "rows": [
          [
            "1",
            "Greet every new hire by name before their first shift begins.",
            "Using their name before they clock in signals they were expected."
          ],
          [
            "2",
            "Introduce them to every team member working — by name and role.",
            "Belonging comes from faces, not forms."
          ],
          [
            "3",
            "Walk the building: exits, restrooms, break room, office, time clock, lockers.",
            "Physical orientation lowers stress."
          ],
          [
            "4",
            "Assign a Shift Buddy — a trusted peer to shadow.",
            "A peer catches the small questions that pile up into frustration."
          ],
          [
            "5",
            "Set the tone: “We’re glad you’re here. Here’s what you can expect from us.”",
            "Names a two-way relationship from minute one."
          ],
          [
            "6",
            "End-of-shift check-in, private: “How did today feel? Questions?”",
            "Catches doubts before they harden into a Day-2 no-show."
          ]
        ]
      },
      {
        "t": "callout",
        "title": "The 90-Day Retention Rule",
        "lines": [
          "70% of employees decide within their first week whether they’ll stay long-term.",
          "The quality of the welcome is the single greatest predictor of 90-day retention.",
          "IRG Target: 80%+ of new hires reach their 90-day mark.",
          "Your energy on Day 1 is worth more than any training video or orientation packet."
        ]
      },
      {
        "t": "sub",
        "x": "Picking the right Shift Buddy"
      },
      {
        "t": "ul",
        "x": [
          "Models the standard — the way they work is the way you’d want the new hire to work.",
          "Patient and approachable, not just fast or senior.",
          "Actually scheduled alongside the new hire for most of the shift."
        ]
      }
    ],
    "scenario": {
      "title": "The Rushed Open",
      "text": "It’s a Saturday open and you’re slammed before the doors are unlocked. Devon, a brand-new hire, arrives right as a delivery truck shows early and two openers call out. Your instinct is to point him at the time clock and deal with him later.",
      "prompt": "What two or three things will you NOT skip, even on a chaotic open — and how will you cover the rest of the checklist before the shift ends?",
      "model": "Even on a chaotic open, the things I will not skip are the human ones, because that’s what week-one retention turns on: I greet Devon by name, look him in the eye, and tell him I’m glad he’s here; I introduce him to at least one or two people so he isn’t a stranger; and I assign him a Shift Buddy who’s actually scheduled next to him and models the standard, so he’s never standing around lost. That takes ninety seconds and it’s the single biggest predictor of whether he’s still here in 90 days. What I can defer — the full building walk, the paperwork review, the detailed tour — I hand partly to the Shift Buddy and finish myself in the quieter stretch after the open, and I protect a few minutes for a private end-of-shift check-in: “How did today feel? What do you still have questions about?” Pointing him at the time clock and dealing with him later is exactly how you lose a good hire in week one."
    },
    "check": [
      {
        "q": "Why is orientation treated as a retention role, not an administrative one?",
        "options": [
          "About 70% of the stay-or-leave decision is made in week one, so the welcome predicts 90-day retention",
          "Because the paperwork is legally the most important part of hiring",
          "Because new hires can’t be scheduled until orientation is fully documented",
          "Because orientation is where pay rates are negotiated"
        ],
        "correct": 0,
        "a": "Roughly 70% of the stay-or-leave decision happens in week one — your warmth matters more than the paperwork."
      },
      {
        "q": "Which of these is one of the six Welcome Checklist items?",
        "options": [
          "Assign a Shift Buddy who’s scheduled alongside the new hire",
          "Have them memorize the full menu before clocking in",
          "Collect their first week of availability in writing",
          "Run their background check on day one"
        ],
        "correct": 0,
        "a": "The checklist is: greet by name, introduce the team, walk the building, assign a Shift Buddy, set the tone, and a private end-of-shift check-in."
      },
      {
        "q": "What two qualities matter most when choosing a Shift Buddy?",
        "options": [
          "Someone who models the standard and is patient/approachable — and is actually scheduled alongside the new hire",
          "Whoever has the most seniority, regardless of schedule",
          "The fastest worker, so the new hire learns speed first",
          "Someone from a different shift so they get a fresh perspective"
        ],
        "correct": 0,
        "a": "A buddy only helps if they model the standard, are approachable, and are physically there on the same shift."
      },
      {
        "q": "About what percentage of employees decide in week one whether they’ll stay?",
        "options": [
          "About 70%",
          "About 20%",
          "About 40%",
          "About 95%"
        ],
        "correct": 0,
        "a": "Roughly 70% — which is why the first week is a retention opportunity, not just onboarding admin."
      },
      {
        "q": "What is IRG’s 90-day retention target?",
        "options": [
          "80%+ of new hires reaching their 90-day mark",
          "50% of new hires",
          "100% of new hires",
          "There is no specific target"
        ],
        "correct": 0,
        "a": "The target is 80%+ of new hires reaching 90 days — a direct measure of how well orientation and early coaching worked."
      }
    ],
    "field": [
      "Complete 5 documented New Hire Welcome Checklists on real first shifts, GM-verified.",
      "Demonstrate a live welcome (greeting through Shift Buddy hand-off) to the GM."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Review discussion shows understanding",
      "Live welcome role-play to standard",
      "5 documented welcome checklists verified by GM"
    ]
  },
  {
    "id": "8.5",
    "level": 1,
    "type": "self",
    "title": "Workers’ Compensation: Employee & Guest Injuries",
    "subtitle": "Your first five minutes — and the paperwork that protects everyone",
    "audience": "All New Managers / Shift Leaders",
    "time": "~35 min",
    "why": "When someone is hurt on IRG property — team member or guest — your response in the first five minutes matters more than almost anything else. Handled well, you take care of the injured person AND protect IRG. Handled poorly — or undocumented — a small incident becomes a denied claim, a lawsuit, or a team member stuck with a medical bill that was never theirs to pay. This module walks the whole process, step by step.",
    "objectives": [
      "Triage an employee injury by severity and take the right first action.",
      "Send an injured employee to an approved treatment location the right way — and never let them pay.",
      "Use the Workers’ Compensation Treatment & Testing Referral form correctly, including the testing decision.",
      "Handle a guest injury without creating legal exposure, and document every incident the same day."
    ],
    "content": [
      {
        "t": "h",
        "x": "Step 1 — Make sure they’re safe, and read the severity"
      },
      {
        "t": "p",
        "x": "Before anything else, get to the injured person and gauge how serious it is. Severity decides your very next move."
      },
      {
        "t": "table",
        "head": [
          "Severity",
          "Examples",
          "Your first move"
        ],
        "rows": [
          [
            "Emergency",
            "Heavy bleeding, head injury, loss of consciousness, trouble breathing, severe burns, a bad fall, anything you’re unsure about",
            "Call 911 immediately. Then notify your GM. Don’t move them unless they’re in danger."
          ],
          [
            "Needs medical care (not an emergency)",
            "A cut needing stitches, a burn, a sprain/strain, a slip with lingering pain",
            "Send them to an approved treatment location with the referral form (Steps 2–4). Notify your GM."
          ],
          [
            "Minor / first-aid only",
            "Small nick, minor bump, something the first-aid kit fully handles",
            "Provide first aid, then still document it the same day (Step 5). Watch for it worsening."
          ]
        ]
      },
      {
        "t": "callout",
        "title": "When in doubt, treat it as more serious",
        "lines": [
          "People minimize their own injuries in the moment — especially in front of the team. If you’re unsure whether it’s an emergency, err up and call for help."
        ]
      },
      {
        "t": "h",
        "x": "Step 2 — Send them to an approved treatment location"
      },
      {
        "t": "p",
        "x": "For any injury needing care beyond first aid, the employee goes to an approved medical or occupational-health location — not their own family doctor and not “I’ll just tough it out.” Approved locations know how to treat and bill a workers’ comp injury correctly."
      },
      {
        "t": "ul",
        "x": [
          "If you don’t know your area’s approved clinic, your GM or the Manager Portal has the list. Know it before you need it.",
          "For a true emergency, the ER is the approved location — send them (or the ambulance takes them) and sort out paperwork after.",
          "Arrange safe transportation. An injured employee should not be driving themselves if they’re impaired by the injury or medication."
        ]
      },
      {
        "t": "h",
        "x": "Step 3 — They NEVER pay, and never use personal insurance"
      },
      {
        "t": "p",
        "x": "This is the one people get wrong. A work injury is covered by workers’ compensation — the employee does not pay a copay, does not hand over a personal insurance card, and does not get stuck with a bill."
      },
      {
        "t": "callout",
        "title": "Say it plainly, out loud",
        "lines": [
          "“This is a work injury, so it’s covered by workers’ compensation. You will not pay for this visit. Take this form with you — it tells the clinic exactly how to bill it.”",
          "Using personal insurance instead can get the claim denied and create a mess to unwind. Stop it before it happens."
        ]
      },
      {
        "t": "h",
        "x": "Step 4 — The Workers’ Compensation Treatment & Testing Referral form"
      },
      {
        "t": "p",
        "x": "This is the form you send with the employee (find it on the Manager Portal). It already carries everything the clinic needs to bill the injury correctly, and it’s where you make the drug/alcohol testing decision."
      },
      {
        "t": "table",
        "head": [
          "What the form already includes",
          "What you decide on it"
        ],
        "rows": [
          [
            "Company name, workers’ comp carrier, and policy number — so the clinic bills the carrier, not the employee.",
            "Whether post-accident testing is required. If it isn’t, you simply check “No testing required.”"
          ]
        ]
      },
      {
        "t": "sub",
        "x": "When post-accident testing IS warranted"
      },
      {
        "t": "ul",
        "x": [
          "The injury involved equipment, a vehicle, or machinery (fryer, slicer, delivery vehicle, etc.).",
          "There’s any reasonable suspicion of impairment — smell, behavior, slurred speech, unsteadiness.",
          "The incident type is one your policy flags for testing, or your GM/HR directs it."
        ]
      },
      {
        "t": "sub",
        "x": "When testing is usually NOT needed"
      },
      {
        "t": "ul",
        "x": [
          "A minor, first-aid injury with no equipment involved and no suspicion of impairment.",
          "If you’re unsure, call your GM or HR before checking the box — don’t guess in either direction."
        ]
      },
      {
        "t": "callout",
        "title": "Simple rule",
        "lines": [
          "If testing applies, mark it on the form and the clinic runs the screen at the same visit. If it doesn’t, check “No testing required.” Either way, the decision lives on the referral form — you don’t send them somewhere separate."
        ]
      },
      {
        "t": "h",
        "x": "Step 5 — Document and file, same day"
      },
      {
        "t": "ul",
        "x": [
          "Complete the Employee Injury Report and get it to HR the same day so the claim can be opened. Waiting hurts the employee and the claim.",
          "Write down what happened factually: time, location, what the employee was doing, what they reported, witnesses.",
          "Follow up: if the clinic sets work restrictions (light duty), honor them and adjust the schedule. Keep in contact until they’re cleared."
        ]
      },
      {
        "t": "callout",
        "title": "The rule that governs everything",
        "lines": [
          "Every incident — even a minor one — is documented the same day. An undocumented injury does not exist legally and can’t be defended if it worsens later."
        ]
      },
      {
        "t": "h",
        "x": "Guest injuries — a different playbook"
      },
      {
        "t": "ul",
        "x": [
          "Respond immediately, calmly, with eye contact.",
          "Do NOT admit fault. Say: “I want to make sure you’re okay — let me get our manager right away.”",
          "Call your GM. A guest injury is always a two-manager situation.",
          "Complete a Guest Incident Report: witnesses, conditions, time, exactly what was observed.",
          "Offer help getting them comfortable — but never offer free food, gift cards, refunds, or any payment/compensation without GM approval."
        ]
      }
    ],
    "scenario": {
      "title": "The “I’m Fine” Slip",
      "text": "A line cook slips near the dish pit, catches himself, says “I’m good” and keeps working. Twenty minutes later he’s favoring his wrist but waves you off — he doesn’t want the hassle, and he mentions his insurance has a high deductible.",
      "prompt": "Walk through what you do and in what order. What exactly do you say about who pays? What do you document even though he says he’s fine — and why?",
      "model": "Order matters here. First I make sure he’s okay and stop treating “I’m good” as the end of it — a slip he’s now favoring is a reportable work injury. I calmly tell him we take care of this the right way and that he is not going to pay for it: “This happened at work, so it’s covered by workers’ comp — you won’t use your own insurance and you won’t owe a deductible.” That removes the money fear that’s making him wave me off. If it looked like an emergency I’d call 911; since it doesn’t, I send him to our approved occupational-health clinic (found on the Manager Portal / from my GM), not his own doctor, with the Workers’ Compensation Treatment & Testing Referral form — which already carries our company name, carrier, and policy number so the clinic bills correctly. On that form I make the drug/alcohol testing decision: a wet floor slip with no equipment and no sign of impairment is likely “No testing required,” but if I’m unsure I call GM/HR. I document it even though he says he’s fine, because injuries look minor and then aren’t — and an undocumented injury that worsens becomes a bigger comp and liability problem later. I write down what happened, when, where, and what I did, and I loop in my GM."
    },
    "check": [
      {
        "q": "How do you decide whether to call 911 versus send someone to an approved clinic?",
        "options": [
          "Call 911 for an emergency (heavy bleeding, head injury, unconsciousness, trouble breathing, a bad fall, or anything you’re unsure about); otherwise send them to the approved treatment location",
          "Always call 911 for any injury, no matter how small",
          "Never call 911 — always send them to a clinic to save on cost",
          "Let the employee decide where they want to go"
        ],
        "correct": 0,
        "a": "911 for true emergencies or anything you’re unsure about; approved clinic for real-but-non-emergency care; first-aid-only still gets documented."
      },
      {
        "q": "Where does an injured employee go for care?",
        "options": [
          "An approved occupational-health / treatment location (find it on the Manager Portal or from your GM) — not their own doctor",
          "Their own primary-care doctor, whoever that is",
          "Whatever ER is closest, for every injury",
          "Home to rest, then follow up only if it gets worse"
        ],
        "correct": 0,
        "a": "Care goes to the approved location so comp is handled correctly; for a true emergency the ER is the approved location."
      },
      {
        "q": "A team member worries about cost and offers their personal insurance card. What do you say?",
        "options": [
          "“This is a work injury, so it’s covered by workers’ comp — you won’t pay for this visit,” and you send the referral form",
          "“Go ahead and use your insurance; we’ll reimburse you later”",
          "“Let’s wait and see if it gets worse before doing anything”",
          "“That’s between you and the clinic”"
        ],
        "correct": 0,
        "a": "A work injury is covered by comp — don’t let them use personal insurance; the referral form makes the clinic bill the carrier."
      },
      {
        "q": "What decision do YOU make on the Workers’ Comp Treatment & Testing Referral form?",
        "options": [
          "The drug/alcohol testing decision — mark it, or check “No testing required”",
          "The employee’s diagnosis",
          "How much the carrier will pay",
          "Whether the injury counts as work-related at all"
        ],
        "correct": 0,
        "a": "The form already carries company, carrier, and policy number; your job on it is the post-accident testing decision."
      },
      {
        "q": "When is post-accident drug/alcohol testing warranted?",
        "options": [
          "When equipment, a vehicle, or machinery was involved, or there’s any suspicion of impairment (or policy/GM/HR directs it)",
          "Only if the employee asks to be tested",
          "Never — testing isn’t allowed after an injury",
          "Always, for every single injury including paper cuts"
        ],
        "correct": 0,
        "a": "Test when equipment/vehicles/machinery are involved or impairment is suspected; otherwise check “No testing required,” and call GM/HR if unsure."
      },
      {
        "q": "Which of these must you NOT do when a guest is injured?",
        "options": [
          "Admit fault, handle it alone, or offer free food/compensation without GM approval",
          "Call the GM so two managers are involved",
          "Complete the Guest Incident Report",
          "Make sure the guest is safe and offer to get help"
        ],
        "correct": 0,
        "a": "Never admit fault, never handle it solo, never offer compensation without GM approval, and never skip the Guest Incident Report."
      }
    ],
    "field": [
      "Locate your area’s approved treatment location and the referral form on the Manager Portal.",
      "Complete a full employee-injury packet (referral form + Injury Report) for a real or simulated incident, GM-verified.",
      "Complete a Guest Incident Report for a simulated slip."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Can triage severity and take the right first action",
      "Uses the referral form correctly incl. the testing decision",
      "Knows the never-pay rule and can say it out loud",
      "Assembled a verified injury packet + guest incident report"
    ]
  },
  {
    "id": "8.6",
    "level": 2,
    "type": "course",
    "title": "HRIS Deep Dive: Sling, Toast & Branch",
    "subtitle": "The operational backbone of your people",
    "audience": "Restaurant Managers / AGMs",
    "time": "Courses + ~25 min",
    "why": "Sling, Toast, and Branch are how every person at IRG is scheduled, paid, and onboarded. Errors here become payroll problems, compliance exposure, and a poor first experience for a new hire. This is where you go from “I can clock in” (Level 1) to running these systems at a manager level.",
    "objectives": [
      "Operate Sling, Toast, and Branch at a manager level.",
      "Complete a Toast new-hire setup with every field correct before the first punch.",
      "Explain, in plain terms, what the I-9 and W-4 are and when each is due.",
      "Confirm a Branch account is active before a tip-eligible shift."
    ],
    "courses": [
      {
        "name": "Sling — Scheduling",
        "url": "https://irghospitality.github.io/irg-sling-training/",
        "covers": "Build & post schedules, time-off, open shifts, attendance trends, labor reports."
      },
      {
        "name": "Branch — Tip Payouts & Pay",
        "url": "https://irghospitality.github.io/irg-branch-training/",
        "covers": "Account setup, end-of-shift tip payout, and troubleshooting a failed payout."
      },
      {
        "name": "Toast — POS & New-Hire Setup",
        "url": "https://irghospitality.github.io/irg-toast-training/",
        "covers": "Work through the guide — but do NOT watch the 4th video (Run Payroll). You’ll do that later, in Module 8.12."
      }
    ],
    "content": [
      {
        "t": "callout",
        "title": "Important — skip one video for now",
        "lines": [
          "In the Toast guide, do NOT watch the 4th video (Run Payroll). Payroll is covered later, in Module 8.12 — watch it there."
        ]
      },
      {
        "t": "h",
        "x": "Toast New-Hire Setup"
      },
      {
        "t": "p",
        "x": "Every field must be correct before the new hire’s first shift. These deadlines aren’t suggestions — a wrong rate or a missing I-9 creates a real problem."
      },
      {
        "t": "table",
        "head": [
          "Setup Item",
          "Deadline",
          "Why It Matters"
        ],
        "rows": [
          [
            "Legal name (exactly as on ID)",
            "Before first punch",
            "Payroll and tax forms must match their ID. Nicknames cause W-2 and verification issues."
          ],
          [
            "Correct job code(s) and pay rate",
            "Before first punch",
            "Wrong rate = wage problem. Verify the rate after any change, and always check the first paycheck."
          ],
          [
            "Employment type (FT/PT) + start date",
            "Before first punch",
            "Drives benefits eligibility, PTO accrual, and scheduling rules."
          ],
          [
            "I-9 Section 1 (employee)",
            "On or before Day 1",
            "Federal requirement (see below). Cannot be completed late."
          ],
          [
            "I-9 Section 2 (you verify docs)",
            "By Day 3",
            "You physically inspect their original documents. Copies alone don’t satisfy it."
          ],
          [
            "W-4 (federal withholding)",
            "Before first paycheck",
            "Tells payroll how much federal tax to withhold (see below)."
          ],
          [
            "Direct deposit / Branch",
            "Before first pay date",
            "Confirm it’s set up so the first check and any tips land correctly."
          ],
          [
            "Required certifications",
            "Per role / local rule",
            "TABC (alcohol) and Food Handler where required — verify on file before scheduling that station."
          ]
        ]
      },
      {
        "t": "h",
        "x": "What are the I-9 and W-4?"
      },
      {
        "t": "p",
        "x": "Two federal forms every new hire completes. You don’t need to be a tax expert — you need to know what they are and get the timing right."
      },
      {
        "t": "table",
        "head": [
          "Form",
          "What it is",
          "The timing to remember"
        ],
        "rows": [
          [
            "I-9",
            "Confirms the person is who they say they are and is legally allowed to work in the U.S.",
            "Employee fills Section 1 on or before Day 1. You verify their original documents and complete Section 2 by Day 3."
          ],
          [
            "W-4",
            "The employee’s instructions to payroll for how much federal income tax to withhold from each check.",
            "Completed before the first paycheck. If it’s missing, the IRS default withholding applies — so don’t leave it blank."
          ]
        ]
      },
      {
        "t": "h",
        "x": "Branch — before a tip-eligible shift"
      },
      {
        "t": "callout",
        "title": "The tip gate",
        "lines": [
          "Never schedule a new hire on a tip-eligible shift until their Branch account is confirmed active and linked. If Branch isn’t ready, their tips have nowhere to land."
        ]
      }
    ],
    "scenario": {
      "title": "Two Days to Payday",
      "text": "A new server started three days ago. Payday is in two days, and you realize their direct deposit was never confirmed in Branch and their Food Handler cert isn’t on file yet — but they’re on the schedule to work the floor tomorrow night.",
      "prompt": "What do you fix, and in what order? What can and can’t they do tomorrow until things are resolved, and who do you loop in?",
      "model": "I fix the things that block pay and legal compliance first, then the things that gate the floor. Order: (1) Confirm and correct the person in Toast — legal name exactly as on ID, correct job code, pay rate, employment type, and start date — because a punch against a broken profile fouls up pay. (2) Make sure the I-9 is right: Section 1 should have been done Day 1, and Section 2 (me inspecting their original documents) is due by Day 3 — which is now, so I don’t let that slip. (3) Confirm the W-4 is on file so withholding isn’t defaulted. (4) Chase the Branch direct-deposit confirmation so payday in two days actually lands; if it can’t be confirmed in time, I loop in payroll/my GM about how this check will be paid. (5) The Food Handler cert: until it’s on file, they generally can’t work a role that legally requires it, so tomorrow I either keep them off that function or get the cert handled before the shift. What they can do tomorrow is limited by what’s resolved — no tip-eligible shift until Branch is confirmed active and linked, and no food-handling role until the cert is on file. I loop in my GM and payroll early rather than discovering it at payday."
    },
    "check": [
      {
        "q": "Which items must be correct in Toast before a new hire’s first punch?",
        "options": [
          "Legal name exactly as on ID, correct job code and pay rate, and employment type/start date",
          "Their preferred nickname and a profile photo",
          "Their availability and requested days off",
          "Their favorite section and locker number"
        ],
        "correct": 0,
        "a": "Name, job code/pay rate, and employment type/start date have to be right or pay and records break from the first punch."
      },
      {
        "q": "What is the I-9, and when are its two sections due?",
        "options": [
          "It confirms identity and work authorization — Section 1 by Day 1 (employee), Section 2 by Day 3 (you inspect original documents)",
          "It’s the tax withholding form, due within 30 days",
          "It’s the direct-deposit form, due on first payday",
          "It’s an internal availability form with no deadline"
        ],
        "correct": 0,
        "a": "I-9 = identity + legal authorization; Section 1 Day 1, Section 2 (your document inspection) by Day 3."
      },
      {
        "q": "What does the W-4 do, and what happens if it’s missing?",
        "options": [
          "It tells payroll how much federal tax to withhold; if missing, IRS default withholding applies",
          "It sets the employee’s pay rate; if missing, they’re paid minimum wage",
          "It confirms work authorization; if missing, they can’t be scheduled",
          "It’s optional and has no effect either way"
        ],
        "correct": 0,
        "a": "The W-4 drives federal withholding — leave it blank and the IRS default kicks in, which usually isn’t what the employee wants."
      },
      {
        "q": "Before scheduling a new hire on a tip-eligible shift, what must you confirm about Branch?",
        "options": [
          "That the Branch account is confirmed active and linked",
          "That they’ve downloaded the Branch app",
          "That they’ve requested a Branch debit card",
          "Nothing — Branch doesn’t affect tip-eligible shifts"
        ],
        "correct": 0,
        "a": "Never schedule a tip-eligible shift until Branch is confirmed active and linked, or tips can’t flow correctly."
      },
      {
        "q": "When you send someone through the Toast training now, which part do you skip, and why?",
        "options": [
          "The 4th video (Run Payroll) — payroll is covered later in Module 8.12",
          "The first video, because it’s just a welcome",
          "The I-9 section, because HR handles it",
          "None — they must complete every video immediately"
        ],
        "correct": 0,
        "a": "Skip the Run Payroll video for now; payroll has its own module (8.12)."
      }
    ],
    "field": [
      "Onboard 3 new hires (I-9, W-4, Toast setup, Branch, certs) with zero errors.",
      "Build and post one full weekly Sling schedule.",
      "With your GM, log into the Manager Portal together and walk through where each HR form lives and when it’s used — so you can find any form in the moment.",
      "Pass the Sling / Toast / Branch proficiency check."
    ],
    "signoff": [
      "Sling, Branch, Toast (minus payroll video) complete",
      "Can explain the I-9 and W-4 and their timing",
      "Onboarded 3 new hires, zero errors",
      "Posted one full weekly Sling schedule",
      "Walked the Manager Portal forms with GM"
    ]
  },
  {
    "id": "8.7",
    "level": 2,
    "type": "self",
    "title": "In-the-Moment Coaching",
    "subtitle": "The most powerful thing you do every shift",
    "audience": "Restaurant Managers / AGMs",
    "time": "~40 min",
    "why": "The single most powerful thing a manager does every day isn’t scheduling or ordering — it’s coaching, in the moment. Small, specific, behavior-focused corrections and praise, delivered while the moment is still warm, are what build a high-performing team. A manager who only gives feedback at review time is years too late. This module teaches the four tools and exactly how to use each one.",
    "objectives": [
      "Set clear priorities at the preshift meeting.",
      "Deliver praise that actually changes behavior — specific, immediate, sincere.",
      "Deliver a correction that fixes the behavior and ends clean, without damaging the person.",
      "Escalate to a structured coaching conversation when a pattern forms, and document it."
    ],
    "content": [
      {
        "t": "h",
        "x": "The coaching mindset"
      },
      {
        "t": "p",
        "x": "Great coaching starts with a decision about where you point your attention. Most managers scan the floor for what’s wrong. The best ones scan for what’s right — and then say so out loud. You’re not ignoring problems; you’re building a team that trusts your feedback because most of it is positive and all of it is specific."
      },
      {
        "t": "ul",
        "x": [
          "Immediate beats delayed — feedback landed today teaches; feedback saved for later just stings.",
          "Specific beats general — “nice work” teaches nothing; “the way you re-set that table in under a minute kept the whole section moving” teaches exactly what to repeat.",
          "Behavior, never the person — you coach what someone did, not who they are. “That plate went out cold” — never “you’re careless.”"
        ]
      },
      {
        "t": "h",
        "x": "Tool 1 — Preshift priorities (the preshift meeting)"
      },
      {
        "t": "p",
        "x": "Every shift should open with a short preshift meeting. Its job is to point the team at one or two clear priorities for the day — not a laundry list. If you can’t say the priority in a sentence, it isn’t sharp enough yet."
      },
      {
        "t": "ul",
        "x": [
          "Pick 1–2 priorities that actually matter today (a new menu item, a big reservation, a service standard you’re tightening up).",
          "Say it in plain terms, then say what “good” looks like. Example: “Tonight it’s check-back timing — every table gets a check-back within two minutes of the food landing.”",
          "Write it where the team can see it (shift board or Sling note) and revisit it mid-shift.",
          "Close the loop at the end: did we hit it? Name who did it well."
        ]
      },
      {
        "t": "h",
        "x": "Tool 2 — Praise that changes behavior"
      },
      {
        "t": "p",
        "x": "A good praising is short, but it has a shape. Done right, it does more than make someone feel good — it tells the whole team exactly which behaviors get noticed."
      },
      {
        "t": "ol",
        "x": [
          "Name the specific behavior you saw. Not “great job” — the actual thing.",
          "Say why it mattered — to the guest, the team, or the shift.",
          "Pause. Let it land. Don’t rush past it.",
          "Encourage them to keep doing it."
        ]
      },
      {
        "t": "callout",
        "title": "Sounds like",
        "lines": [
          "“Hey — I watched you calm that upset four-top down and turn the table around. You never got defensive, you just fixed it. That’s exactly the hospitality we’re after. Keep doing that.”"
        ]
      },
      {
        "t": "p",
        "x": "Aim for at least one genuine praising every shift. It costs nothing and it’s the cheapest retention tool you have."
      },
      {
        "t": "h",
        "x": "Tool 3 — The re-direct (correcting in the moment)"
      },
      {
        "t": "p",
        "x": "When someone misses the standard once, you re-direct — quickly, privately, and cleanly. The goal is to fix the behavior and move on, not to make them feel small or to relitigate it for the rest of the shift."
      },
      {
        "t": "ol",
        "x": [
          "Address it soon — the same shift, close to when it happened.",
          "Confirm the facts first — make sure you actually saw what you think you saw.",
          "Describe the behavior and its impact — “that plate went out under-temp, and the table sent it back, which backed up the window.”",
          "Pause and let them respond.",
          "Reaffirm the person — “you’re good at this station, which is why I know you’ll lock the temp check back in.”",
          "End it. Once it’s said, it’s done — no cold shoulder for the rest of the night."
        ]
      },
      {
        "t": "callout",
        "title": "The line that matters most",
        "lines": [
          "Target the behavior, never the person. “The window got backed up” is coachable. “You’re slow” is an insult they’ll remember longer than the lesson."
        ]
      },
      {
        "t": "h",
        "x": "Tool 4 — When it repeats: the 5-step conversation"
      },
      {
        "t": "p",
        "x": "If the same issue comes back after a re-direct, step up to a short, structured, private conversation — and write it down afterward."
      },
      {
        "t": "ol",
        "x": [
          "Pull aside privately — never in front of the team.",
          "Describe what you’ve seen — the specific behavior, with dates if it’s a pattern.",
          "Connect it to impact — guest, team, or business.",
          "Set the expectation clearly — specific and non-negotiable.",
          "Affirm and close — end with belief in them, not a threat."
        ]
      },
      {
        "t": "callout",
        "title": "After a 5-step, document it",
        "lines": [
          "A brief coaching note in the Manager Portal — date, what was discussed, the expectation set. It protects both of you if the pattern continues and becomes a discipline issue later (Module 8.8)."
        ]
      },
      {
        "t": "h",
        "x": "Which tool, when"
      },
      {
        "t": "table",
        "head": [
          "Situation",
          "Right tool"
        ],
        "rows": [
          [
            "Opening the shift / setting expectations",
            "Preshift priorities"
          ],
          [
            "Someone does something well",
            "Praise in the moment"
          ],
          [
            "Someone misses the standard once",
            "Re-direct"
          ],
          [
            "The same issue repeats after a re-direct",
            "5-step coaching conversation (+ note)"
          ],
          [
            "Serious or ongoing performance problem",
            "Progressive discipline (Module 8.8)"
          ]
        ]
      },
      {
        "t": "h",
        "x": "Common coaching mistakes"
      },
      {
        "t": "ul",
        "x": [
          "Saving it all up for the review — by then it’s ambush, not coaching.",
          "Vague praise that teaches nothing (“good job, everyone”).",
          "Correcting in front of guests or the team.",
          "Making it about character (“lazy,” “careless”) instead of behavior.",
          "Never closing the loop — dwelling, or holding a grudge after the correction."
        ]
      }
    ],
    "scenario": {
      "title": "Pick the tool",
      "text": "Four moments in one shift: (A) a server proactively bussed and re-set a table outside their section to help a slammed teammate; (B) a line cook sent a plate that missed the plating standard; (C) it’s the start of a shift before a big private event; (D) that same cook has now had three plating misses this week.",
      "prompt": "Name the right tool for each, and write one sentence of what you’d actually say in the moment.",
      "model": "(A) The server who bussed and reset a table outside their section — that’s a praising. In the moment: “Hey, I saw you jump in and reset table 12 for Maria when she was buried — that’s exactly the kind of teammate I want on this floor. Keep doing that.” Name the behavior, say why it mattered, let it land. (B) The line cook’s single plating miss — that’s an in-the-moment re-direct, targeting the behavior, never the person: “That plate went out below our plating standard — let’s re-fire it and line the garnish up like this.” (C) Start of a shift before a big event — that’s the preshift: point the team at one or two clear priorities and define what good looks like: “Tonight is all about pace on apps and a clean handoff to the event space — that’s our win.” (D) The same cook’s third plating miss this week — the issue has repeated after a re-direct, so it becomes the 5-step coaching conversation, and afterward I write a brief coaching note in the Manager Portal: date, what we discussed, the expectation set. The skill is matching the tool to the moment instead of treating everything as either a shrug or a blow-up."
    },
    "check": [
      {
        "q": "Where should your attention go on the floor, and why?",
        "options": [
          "Scan for what’s going right, so most of your feedback is positive and specific — which is what makes it trusted",
          "Only on what’s going wrong, so you can correct fast",
          "On the guests only; staff feedback can wait for reviews",
          "On the numbers screen, not the people"
        ],
        "correct": 0,
        "a": "Catching what’s right keeps your feedback mostly positive and specific, which is what earns trust when you do re-direct."
      },
      {
        "q": "What’s the job of the preshift, and how many priorities should you set?",
        "options": [
          "Point the team at one or two clear priorities and define what “good” looks like",
          "List every task that must be done, in order",
          "Review last night’s mistakes in detail",
          "Keep it to announcements only — no priorities"
        ],
        "correct": 0,
        "a": "One or two priorities with a clear picture of “good” beats a long list nobody retains."
      },
      {
        "q": "What’s the shape of a praising that actually changes behavior?",
        "options": [
          "Name the specific behavior, say why it mattered, pause to let it land, and encourage them to keep it up",
          "A quick “nice work” on your way past",
          "Praise in private only, weeks later at the review",
          "Compliment their personality rather than what they did"
        ],
        "correct": 0,
        "a": "Specific behavior + why it mattered + a pause + encouragement is what makes praise stick."
      },
      {
        "q": "In a re-direct, what do you target — and what do you never attack?",
        "options": [
          "Target the behavior and its impact; never attack the person’s character, attitude, or work ethic",
          "Target the person’s attitude so they take it seriously",
          "Target whoever was nearby so no one feels singled out",
          "Target the outcome only and skip the behavior"
        ],
        "correct": 0,
        "a": "Re-directs are about behavior and impact; attacking the person just breeds defensiveness and kills initiative."
      },
      {
        "q": "When does a re-direct become a 5-step coaching conversation, and what must you do afterward?",
        "options": [
          "When the same issue repeats (or is more serious) — and afterward you write a brief coaching note in the Manager Portal",
          "The first time anything goes wrong — and you tell no one",
          "Only at the 90-day review — and you keep it verbal",
          "When a guest complains — and you issue a written warning immediately"
        ],
        "correct": 0,
        "a": "Repeat or serious issues escalate to the 5-step conversation; document it (date, discussion, expectation) in the Manager Portal."
      }
    ],
    "field": [
      "Conduct and document 3 in-the-moment coaching conversations on shift notes.",
      "Demonstrate one live praising and one live re-direct to the GM."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Runs a focused preshift meeting",
      "Live praising to standard",
      "Live re-direct to standard (behavior, not person)",
      "3 documented coaching conversations"
    ]
  },
  {
    "id": "8.8",
    "level": 2,
    "type": "self",
    "title": "Progressive Discipline & Accountability",
    "subtitle": "Fair, documented, consistent — every time",
    "audience": "Restaurant Managers / AGMs",
    "time": "~35 min",
    "why": "Progressive discipline isn’t punishment — it’s a fair, structured way to give someone clear notice and a real chance to correct course, while protecting IRG when they don’t. Inconsistent discipline is IRG’s single biggest legal vulnerability: two people, same offense, different outcome, is how a claim is born. This module covers the ladder, how to document each step so it holds up, and the consistency test you run before you act.",
    "objectives": [
      "Match a situation to the correct step on the ladder.",
      "Document each step to a standard that would hold up under review.",
      "Know which steps require the GM present and same-day HR notification.",
      "Apply the Consistency Principle before taking any action."
    ],
    "content": [
      {
        "t": "h",
        "x": "The philosophy: correction, not punishment"
      },
      {
        "t": "p",
        "x": "The point of progressive discipline is to change behavior, not to end someone’s job. Each step gives a clearer signal and a genuine opportunity to improve. Most issues resolve at the coaching or first-warning stage — and the ones that don’t are documented well enough that separation, if it comes, is defensible. Documentation is not bureaucracy; it’s the protection that lets you be both fair and firm."
      },
      {
        "t": "h",
        "x": "The Discipline Ladder"
      },
      {
        "t": "table",
        "head": [
          "Step",
          "When it’s used",
          "How you document it",
          "Who’s involved"
        ],
        "rows": [
          [
            "1. Verbal Coaching",
            "First minor deviation (a tardy, a small standard miss).",
            "A brief manager note: date, the behavior, the expectation set. Logged before end of shift.",
            "Manager"
          ],
          [
            "2. Written Warning",
            "A repeat of a coached issue, or a more serious first issue.",
            "Written form: specific dated behaviors, reference to prior coaching, the standard required, and an improvement timeline. Employee signs.",
            "Manager (GM aware)"
          ],
          [
            "3. Final Written Warning",
            "The pattern continues, or a serious issue.",
            "As above, PLUS an explicit line that the next occurrence ends employment. HR notified same day.",
            "GM present"
          ],
          [
            "4. Suspension Pending Investigation",
            "Serious alleged misconduct that needs fact-finding.",
            "Remove from schedule; file an incident report same day; decision follows the investigation (Module 8.13).",
            "GM + HR before they leave"
          ],
          [
            "5. Separation",
            "Unresolved pattern, or gross misconduct.",
            "Separation paperwork, final-pay compliance, property return, HR involved before it happens.",
            "GM present + HR"
          ]
        ]
      },
      {
        "t": "h",
        "x": "How to write documentation that holds up"
      },
      {
        "t": "p",
        "x": "Weak documentation is the reason good decisions get overturned. Strong documentation has five things:"
      },
      {
        "t": "ul",
        "x": [
          "Specific and factual — “clocked in at 4:12 for a 4:00 shift” — not “has a bad attitude.”",
          "Behavior, not character — what they did, not who you think they are.",
          "Dated — every incident tied to a date; patterns need the timeline.",
          "The expectation — exactly what needs to change and by when.",
          "The consequence — what happens if it doesn’t, stated plainly. Signatures from employee and manager."
        ]
      },
      {
        "t": "callout",
        "title": "The trap to avoid",
        "lines": [
          "Never write your opinion of the person (“lazy,” “doesn’t care”). Write the observable behavior and its impact. Opinions get challenged; documented facts don’t."
        ]
      },
      {
        "t": "h",
        "x": "What skips the ladder entirely"
      },
      {
        "t": "p",
        "x": "Some conduct is immediate separation, not progressive discipline — theft, falsification of records, violence, and harassment. These go straight to GM + HR. Insubordination is terminable after documentation. When you’re unsure whether something jumps the ladder, stop and call your GM before acting."
      },
      {
        "t": "h",
        "x": "Delivering the conversation"
      },
      {
        "t": "ul",
        "x": [
          "Always private — never on the floor or in front of the team.",
          "Lead with the behavior and the standard, not with anger.",
          "Let them respond; note it, but don’t negotiate the standard.",
          "Be clear about the step and what comes next; have them sign; give them a copy.",
          "End with the path forward — the goal is a corrected team member, wherever possible."
        ]
      },
      {
        "t": "h",
        "x": "The Consistency Principle"
      },
      {
        "t": "callout",
        "title": "The question you ask before every action",
        "lines": [
          "“Have I treated every employee in this exact situation the same way?”",
          "If the honest answer is no — stop and consult your GM before you act. Discipline is challenged far more often for being inconsistent than for being wrong."
        ]
      }
    ],
    "scenario": {
      "title": "The Second No-Call No-Show",
      "text": "A team member no-call no-shows for the second time in three months; you gave a written warning after the first. Last month, a different team member you happen to like did the same thing and you only gave them a verbal because “they’re usually great.”",
      "prompt": "What’s the correct step for this second NCNS — and what problem did last month’s decision just create for you? What would you do differently?",
      "model": "The correct step for this second no-call no-show is to move up the ladder — the first NCNS got a written warning, so the second is the next progressive step (final written warning, with the GM present and HR notified the same day, per our policy), not another verbal. The problem last month’s decision created is the real issue: I gave a team member I happen to like only a verbal for the exact same conduct. That breaks the Consistency Principle — “Have I treated every employee in this situation the same way?” — and the honest answer is no. That inconsistency is exactly what turns discipline into a discrimination or wrongful-treatment claim, because now my paper trail shows two people treated differently for identical conduct. What I’d do differently: apply the ladder the same way to everyone regardless of whether I like them, and before acting on this second NCNS I’d consult my GM about the inconsistency I created last month so we correct course and document fairly going forward. Discipline only protects IRG when it’s consistent."
    },
    "check": [
      {
        "q": "What is progressive discipline actually designed to do?",
        "options": [
          "Give fair, documented notice and a real chance to improve, applied consistently — it’s correction, not punishment",
          "Build a case to fire someone as fast as possible",
          "Scare the rest of the team into compliance",
          "Replace the need for any coaching conversations"
        ],
        "correct": 0,
        "a": "It’s about fair notice, a genuine chance to improve, and consistency that protects both the employee and IRG."
      },
      {
        "q": "Which set of elements makes a piece of documentation hold up?",
        "options": [
          "Specific and factual, behavior not character, dated, the expectation to meet, and the consequence if it isn’t — with signatures",
          "Your general impression of their attitude and whether they seem committed",
          "A quick note from memory written a few weeks later",
          "The employee’s own explanation, in their words only"
        ],
        "correct": 0,
        "a": "Specific, factual, behavioral, dated, with a clear expectation, consequence, and signatures — that’s what survives scrutiny."
      },
      {
        "q": "Which steps require the GM present, and when is HR notified?",
        "options": [
          "Final written warning and separation require the GM present; HR is notified the same day (and before a suspended person leaves)",
          "Only separation needs the GM; HR finds out at the next audit",
          "Every verbal warning needs the GM and HR in the room",
          "Neither — managers handle all steps independently"
        ],
        "correct": 0,
        "a": "Final written and separation need the GM; HR is looped in same-day, and before a suspension sends someone home."
      },
      {
        "q": "Which conduct skips the ladder and goes straight to separation?",
        "options": [
          "Theft, falsification, violence, and harassment",
          "A first tardy or a single missed side-work task",
          "A second no-call no-show",
          "Any disagreement with a manager"
        ],
        "correct": 0,
        "a": "Theft, falsification, violence, and harassment go straight to GM + HR as immediate separation — no ladder."
      },
      {
        "q": "What’s the Consistency Principle question, and what do you do if the answer is “no”?",
        "options": [
          "“Have I treated every employee in this situation the same way?” — if no, stop and consult your GM before acting",
          "“Do I like this person?” — if no, proceed with the harshest step",
          "“Will anyone find out?” — if no, handle it quietly",
          "“Is it the end of the quarter?” — if no, wait to act"
        ],
        "correct": 0,
        "a": "Consistency is what makes discipline defensible — if you haven’t treated people the same, stop and consult your GM."
      }
    ],
    "field": [
      "Draft one Written Warning (real or simulated) that passes GM red-line review.",
      "Place three sample situations on the correct step, with the documentation each requires."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Places situations on the correct step",
      "Writes documentation to standard",
      "Knows GM-present / same-day-HR triggers",
      "Applies the Consistency Principle"
    ]
  },
  {
    "id": "8.9",
    "level": 2,
    "type": "self",
    "title": "Benefits & the PTO Policy",
    "subtitle": "What we offer, and exactly how PTO works",
    "audience": "Salaried & Hourly Managers",
    "time": "~35 min",
    "why": "PTO and benefits are some of the most common questions your team brings you — and the details matter, because a request handled wrong means someone doesn’t get paid for their time off. This module covers what IRG offers and walks the full PTO policy: how it accrues, when you can use it, how to request it so it’s actually paid, and the borrowing and forfeiture rules most people don’t know until it’s too late.",
    "objectives": [
      "Explain benefits eligibility and what IRG offers.",
      "Explain how PTO accrues, the use-it-or-lose-it rule, and the first-year usage milestones.",
      "Request PTO correctly — coverage plan, notice, and logging it in Toast so it’s paid.",
      "Understand blackout days, borrowing after one year, and forfeiture at termination."
    ],
    "content": [
      {
        "t": "h",
        "x": "Benefits — who’s eligible and what’s offered"
      },
      {
        "t": "p",
        "x": "IRG offers medical, dental, vision, and life insurance. To be eligible, an employee must have been employed for 3 months AND be full-time — consistently working 30+ hours per week during the measurement period."
      },
      {
        "t": "callout",
        "title": "How enrollment happens",
        "lines": [
          "HR reaches out to people directly when they become eligible — you don’t enroll anyone, and it isn’t handled on a portal.",
          "If someone asks, let them know HR will contact them directly once they’re eligible. Don’t advise on which plan to pick — that’s between them, the plan materials, and HR."
        ]
      },
      {
        "t": "h",
        "x": "PTO — who it’s for and how it accrues"
      },
      {
        "t": "p",
        "x": "The PTO policy provides paid time off for vacation, illness, and personal needs. It applies to all salaried and hourly managers averaging 30 hours per week. PTO accrues on a calendar-year basis, begins accruing from your first day of full-time employment, and is tracked in hours through Toast."
      },
      {
        "t": "table",
        "head": [
          "Years of Service",
          "Annual PTO",
          "Accrual Rate"
        ],
        "rows": [
          [
            "Years 1–4",
            "10 days (80 hrs)",
            "1.54 hrs/week (6.67 hrs/month)"
          ],
          [
            "Years 5–15",
            "15 days (120 hrs)",
            "2.31 hrs/week (10 hrs/month)"
          ]
        ]
      },
      {
        "t": "callout",
        "title": "Use it or lose it",
        "lines": [
          "Any unused, accrued PTO remaining at the end of the calendar year expires — it does not carry over to the next year."
        ]
      },
      {
        "t": "h",
        "x": "When PTO can be used"
      },
      {
        "t": "p",
        "x": "PTO accrues immediately, but in your first year it can only be used after hitting these milestones:"
      },
      {
        "t": "ul",
        "x": [
          "After 6 months: you may use up to 40 hours (5 days) of accrued PTO.",
          "After 12 months: you may use up to 80 hours (10 days) — your full annual accrual.",
          "After your first year: PTO may be used freely as it accrues."
        ]
      },
      {
        "t": "callout",
        "title": "Sick and out of PTO?",
        "lines": [
          "If you’re sick and can’t work, you’re expected to use PTO to cover the absence — unless you arrange a same-week shift trade approved in advance by your manager.",
          "If you have no PTO available and can’t trade the shift, that time off is unpaid."
        ]
      },
      {
        "t": "h",
        "x": "Requesting PTO"
      },
      {
        "t": "ul",
        "x": [
          "Coordinate with your GM before you confirm any vacation plans.",
          "It’s your responsibility to ensure coverage — submit a detailed coverage plan.",
          "Submit requests well in advance, and no later than three weeks before the dates (unless it’s an emergency).",
          "All approved PTO must be logged in the TAFW (Time Away From Work) Calendar in Toast. PTO that isn’t properly recorded may not be paid."
        ]
      },
      {
        "t": "sub",
        "x": "Entering it in Toast"
      },
      {
        "t": "ol",
        "x": [
          "Log in at payroll.toasttab.com (or open the MyToast app).",
          "Go to Time Off → Request Time Off.",
          "Choose your dates. One full day = 8 hours.",
          "Add a reason in the Notes section.",
          "Click Submit. You’ll get an email (and a dashboard notification) when it’s approved or denied."
        ]
      },
      {
        "t": "links",
        "x": [
          {
            "label": "Toast Payroll — request time off (login)",
            "url": "https://payroll.toasttab.com/"
          },
          {
            "label": "Toast — Time Away From Work (TAFW) employee guide",
            "url": "https://central.toasttab.com/s/article/Time-Away-from-Work-User-Guides#using_tafw_as_an_employee"
          }
        ]
      },
      {
        "t": "callout",
        "title": "Blackout days",
        "lines": [
          "Each brand and location may have high-volume periods (“Blackout Days”) around specific holidays or major events. Your GM or Regional Manager communicates these.",
          "PTO is generally not approved during blackout periods — except in emergencies or with written approval from the GM."
        ]
      },
      {
        "t": "h",
        "x": "Borrowing PTO (after one year)"
      },
      {
        "t": "ul",
        "x": [
          "After one full year of service, managers in good standing may request to borrow PTO from future accruals, up to their full annual allotment (10 or 15 days by tenure).",
          "Borrowed time is repaid as you keep accruing through the rest of the year.",
          "If you leave before earning it back, the company deducts the unearned amount from your final paycheck (you acknowledge this in the signed policy)."
        ]
      },
      {
        "t": "h",
        "x": "Forfeiture at termination"
      },
      {
        "t": "callout",
        "title": "PTO has no cash value at separation",
        "lines": [
          "PTO is a benefit to be used during active employment. On termination — for any reason (resignation, termination for cause, job abandonment, or layoff) — any unused, accrued PTO is forfeited and will not be paid out in the final check."
        ]
      },
      {
        "t": "h",
        "x": "For GMs — approving requests"
      },
      {
        "t": "table",
        "head": [
          "Task",
          "How you do it"
        ],
        "rows": [
          [
            "Approve or deny a request",
            "You get an email notification you can act on directly — or log into Toast Payroll → Time Off → Requests to review and take action."
          ],
          [
            "Your own PTO",
            "As the GM, enter your own request in Toast — it approves automatically."
          ],
          [
            "Check a balance",
            "Open the employee’s profile in Toast → Time Off section to see accrued and available hours."
          ],
          [
            "After you approve",
            "The PTO automatically flows into payroll. No manual tracking or entry is needed."
          ]
        ]
      }
    ],
    "scenario": {
      "title": "The Seven-Month Vacation Request",
      "text": "An assistant manager who’s been full-time for seven months asks you for 5 days off next month for a family trip. She has about 44 hours of PTO accrued and wants to make sure she gets paid for it.",
      "prompt": "How much can she actually use right now, and why? Walk her through every step to get it approved and paid — coverage, notice, and where it has to be logged. What would you check about the dates?",
      "model": "Right now she can use up to 40 hours — not the full 44 she’s accrued — because in the first year the milestone cap is 40 hours (5 days) after 6 months and she’s at seven months; the full balance only opens up after 12 months. So her 5-day trip is right at the line: 40 hours covers five 8-hour days, and anything beyond that would be unpaid unless she’s hit her one-year mark by the dates. Steps to get it approved and paid: she submits the request no later than three weeks before the dates; she coordinates with the GM and builds a detailed coverage plan so the trip doesn’t leave a hole; and the approved time has to be logged in the TAFW (Time Away From Work) calendar in Toast — PTO that isn’t properly recorded may not be paid. What I’d check about the dates: whether they fall in a blackout period (then it needs an emergency or written GM/Regional approval), whether coverage actually exists for those specific shifts, and whether any of the days land after her 12-month anniversary, which would change how much she can draw."
    },
    "check": [
      {
        "q": "How much PTO accrues per year in Years 1–4 vs. 5–15, and what happens to unused PTO at year-end?",
        "options": [
          "Years 1–4: 10 days (80 hrs); Years 5–15: 15 days (120 hrs); unused PTO expires at year-end (use-it-or-lose-it)",
          "10 days every year forever, and unused days roll over",
          "15 days from day one, with unlimited carryover",
          "Accrual depends on sales, and unused PTO is paid out in cash"
        ],
        "correct": 0,
        "a": "80 hrs in Years 1–4, 120 hrs in Years 5–15, and no carryover — unused accrued PTO expires at year-end."
      },
      {
        "q": "What are the first-year usage milestones at 6 and 12 months?",
        "options": [
          "Up to 40 hours (5 days) after 6 months; up to 80 hours (10 days) after 12 months; then freely as it accrues",
          "No PTO at all until the 2-year mark",
          "The full 80 hours available on day one",
          "40 hours at 3 months and unlimited after 6 months"
        ],
        "correct": 0,
        "a": "First year is capped: 40 hrs after 6 months, 80 hrs after 12, then it opens up as it accrues."
      },
      {
        "q": "What’s the latest you should submit a PTO request, and what two things get it approved?",
        "options": [
          "No later than three weeks before (barring emergency); coordinate with your GM and submit a detailed coverage plan",
          "The day before; just tell a shift lead",
          "Three days before; no coverage plan needed",
          "Any time; approval is automatic if you have the hours"
        ],
        "correct": 0,
        "a": "Three weeks’ notice, GM coordination, and a real coverage plan are what make approval work."
      },
      {
        "q": "Where must approved PTO be logged, and what happens if it isn’t?",
        "options": [
          "In the TAFW (Time Away From Work) calendar in Toast — unrecorded PTO may not be paid",
          "In a personal note to your GM — logging is optional",
          "Nowhere; approval alone guarantees payment",
          "On the printed schedule only"
        ],
        "correct": 0,
        "a": "If it’s not recorded in the TAFW calendar in Toast, it may not be paid — logging is the step that triggers pay."
      },
      {
        "q": "What happens to unused PTO at separation, and to borrowed PTO not yet earned back?",
        "options": [
          "Unused PTO is forfeited (no cash value); borrowed PTO not yet earned back is deducted from the final paycheck",
          "Unused PTO is paid out; borrowed PTO is forgiven",
          "Both are simply ignored",
          "Unused PTO rolls to the next employer; borrowed PTO is billed separately"
        ],
        "correct": 0,
        "a": "No payout for unused PTO, and any borrowed-but-unearned PTO comes out of the final check."
      },
      {
        "q": "During a blackout period, when can PTO still be approved?",
        "options": [
          "Only in an emergency, or with written approval from the GM (or Regional Manager)",
          "Never, under any circumstances",
          "Any time, as long as you have the hours",
          "Only for managers, not hourly staff"
        ],
        "correct": 0,
        "a": "Blackouts hold unless it’s an emergency or you have written GM/Regional approval."
      }
    ],
    "field": [
      "Submit one real PTO request in Toast with a coverage plan and proper notice.",
      "Locate the Time Off section of your Toast profile and find your accrued balance.",
      "GMs: approve or deny one request and confirm it flowed to payroll."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Knows benefits eligibility and accrual rates/milestones",
      "Requests PTO correctly (coverage, notice, TAFW logging)",
      "Understands blackout, borrowing, and forfeiture rules",
      "GM: can approve/deny in Toast"
    ]
  },
  {
    "id": "8.10",
    "level": 2,
    "type": "self",
    "title": "Culture Builder & Open-Door Leadership",
    "subtitle": "You are the culture of your shift",
    "audience": "Restaurant Managers / AGMs",
    "time": "~30 min",
    "why": "Culture isn’t a poster on the break-room wall — it’s the sum of hundreds of small choices you make every shift. Your team reads your energy, your fairness, and whether you actually care about them as people, and they mirror it back. This module turns “be a good leader” into specific, repeatable behaviors you can run on any shift.",
    "objectives": [
      "Activate each culture lever with concrete, repeatable actions.",
      "Run an open-door floor without losing control of the shift.",
      "Protect psychological safety so people keep taking initiative.",
      "Audit your own consistency and recognition honestly."
    ],
    "content": [
      {
        "t": "h",
        "x": "The six levers — and how to actually pull them"
      },
      {
        "t": "table",
        "head": [
          "Lever",
          "What it is",
          "How you run it on a shift"
        ],
        "rows": [
          [
            "Open Door",
            "People bring you problems before they become crises.",
            "Check in briefly with every team member each shift. Respond to a raised concern with “thank you for telling me” — never “why are you making this a thing.”"
          ],
          [
            "Recognition",
            "People know their good work is seen.",
            "Call out one specific win publicly every shift. Name the behavior, not just the result (see Module 8.16)."
          ],
          [
            "Team Building",
            "People feel known as people.",
            "Learn names, roles, goals, one thing outside work. People stay where they feel known."
          ],
          [
            "Psychological Safety",
            "People take initiative without fear.",
            "Coach mistakes privately; never embarrass. A team that fears mistakes stops trying, and service goes flat."
          ],
          [
            "Consistency",
            "The standard is the same for everyone.",
            "Same rules, same tone, same follow-through — regardless of who your favorites are. Favoritism is always visible."
          ],
          [
            "Energy",
            "Your mood sets the ceiling for the room.",
            "Walk in with intention. On a hard day, that’s a discipline, not a feeling."
          ]
        ]
      },
      {
        "t": "h",
        "x": "The first ten minutes set the tone"
      },
      {
        "t": "p",
        "x": "Your team reads you in the first few minutes of a shift — before you’ve said anything intentional. Walk the floor, make eye contact, greet people by name, and ask one real question. The pre-shift is not a logistics dump; it’s where you set the emotional temperature of the next eight hours."
      },
      {
        "t": "callout",
        "title": "The shift-open checklist",
        "lines": [
          "Greet every person on the floor by name before service starts.",
          "Name one thing the last shift did well, out loud.",
          "State the one priority for today in a single sentence.",
          "Check your own energy at the door — if it’s low, decide how you’ll carry the room anyway."
        ]
      },
      {
        "t": "h",
        "x": "Running a real open-door floor"
      },
      {
        "t": "p",
        "x": "“My door is always open” means nothing if people don’t believe it’s safe to walk through it. You build that belief by how you react the first time someone brings you something inconvenient."
      },
      {
        "t": "ol",
        "x": [
          "Receive it — stop, turn toward them, and thank them before you react. The first two seconds decide whether they ever come back.",
          "Clarify it — ask one or two questions so you actually understand before you act. Don’t solve the wrong problem fast.",
          "Close the loop — tell them what you did about it, even if the answer was “no.” Silence teaches people to stop bringing you things."
        ]
      },
      {
        "t": "p",
        "x": "Protect the messenger every time. If a concern ever comes back on the person who raised it — in scheduling, in tone, in the good sections they stop getting — your open door slams shut for the whole team, not just them."
      },
      {
        "t": "h",
        "x": "Psychological safety in practice"
      },
      {
        "t": "p",
        "x": "The fastest way to kill initiative is to embarrass someone for a mistake in front of the team. The lesson they learn isn’t “do better” — it’s “don’t take risks, don’t volunteer, don’t stand out.” Coach the mistake privately, keep the person’s dignity intact, and you keep the initiative that makes great service possible."
      },
      {
        "t": "table",
        "head": [
          "When a mistake happens",
          "Low-safety reaction (kills initiative)",
          "High-safety reaction (keeps it)"
        ],
        "rows": [
          [
            "A new server rings in the wrong modifier",
            "Calls it out on the line so everyone hears",
            "Fixes it with them quietly, then shows the right way after the rush"
          ],
          [
            "Someone flags they’re in the weeds",
            "“Everyone’s busy, figure it out”",
            "Sends help, then debriefs what got them behind"
          ],
          [
            "A team member admits they forgot a step",
            "Sighs, re-assigns them",
            "“Thanks for telling me” — then builds a reminder so it doesn’t recur"
          ]
        ]
      },
      {
        "t": "callout",
        "title": "The lever that quietly breaks teams",
        "lines": [
          "Favoritism is always visible — in who gets the good sections, the flexible schedule, the benefit of the doubt. Consistency is your fastest trust-builder, and inconsistency your fastest trust-killer."
        ]
      },
      {
        "t": "h",
        "x": "Reading whether your culture is working"
      },
      {
        "t": "table",
        "head": [
          "Healthy signal",
          "Warning signal"
        ],
        "rows": [
          [
            "People bring you problems early, while they’re still small.",
            "You only hear about problems once they’re crises or someone quits."
          ],
          [
            "New hires ask questions freely.",
            "New hires go quiet and guess instead of asking."
          ],
          [
            "The team covers for each other without being asked.",
            "People do only their own station and let others drown."
          ],
          [
            "Feedback flows both ways in 1:1s.",
            "1:1s are one-way, or keep getting skipped."
          ]
        ]
      },
      {
        "t": "h",
        "x": "The self-audit"
      },
      {
        "t": "ul",
        "x": [
          "Which lever are you strongest at? Which do you drop when you’re busy?",
          "Would anyone on your floor honestly say you have a “favorite”?",
          "When did a team member last bring you a problem before it became a crisis? If it’s been a while, your open door may not feel open.",
          "Can you name one specific recognition moment you created this week — the words and who heard them?"
        ]
      }
    ],
    "scenario": {
      "title": "The Concern You Don’t Want to Hear",
      "text": "Mid-rush, a newer server pulls you aside to say a senior team member has been making comments that make them uncomfortable — and you can tell they almost didn’t say anything. You’ve got a full floor and a line at the door.",
      "prompt": "How do you respond in that exact moment (words and body language), what do you do about the rush, and what happens after the shift? Which culture levers are being tested here?",
      "model": "In the moment: stop, turn fully toward them, lower your voice, and say “Thank you for telling me — that took courage, and I’m glad you did. I want to hear all of it. Can you give me two minutes right after the rush in the office?” Body language matters as much as the words: no sighing, no glancing at the floor, no “right now?” energy. Then I protect both the service and the person — I keep them stationed away from the senior team member for the rest of the shift without making it obvious, and I keep the floor moving. After the shift I hear the full account privately, write down exactly what they told me with dates and quotes, thank them again, and escalate to my GM/HR per the harassment policy (8.14) — this is not something I sit on. I also make sure nothing about their schedule or sections changes in a way that could look like retaliation. Levers tested: open door (did it feel safe to walk through?), psychological safety (will they ever raise anything again?), and consistency (do I hold a senior, valuable employee to the same standard as everyone else?)."
    },
    "check": [
      {
        "q": "Which of these is one of the six culture levers?",
        "options": [
          "Psychological safety",
          "Upselling targets",
          "Menu knowledge",
          "Inventory accuracy"
        ],
        "correct": 0,
        "a": "The six levers are open door, recognition, team building, psychological safety, consistency, and energy. The others matter operationally but aren’t culture levers."
      },
      {
        "q": "A team member raises an inconvenient concern mid-shift. What makes your open door feel genuinely open to them?",
        "options": [
          "You thank them first, understand it, and close the loop later — and it never comes back on them",
          "You tell them you’re busy and they should put it in writing",
          "You fix it instantly without asking any questions",
          "You explain why the concern probably isn’t a big deal"
        ],
        "correct": 0,
        "a": "An open door is built by how you react: receive it (thank them), clarify it, close the loop, and protect the messenger. Speed isn’t the point — safety is."
      },
      {
        "q": "Why does embarrassing someone over a mistake in front of the team hurt your service?",
        "options": [
          "It teaches the whole team that mistakes are dangerous, so they stop taking initiative",
          "It slows down the correction of that one error",
          "It violates a specific labor law",
          "It mainly just upsets that one person for the shift"
        ],
        "correct": 0,
        "a": "The real cost is team-wide: people learn not to volunteer, take risks, or admit errors — and initiative is what makes service great. Coach privately."
      },
      {
        "q": "Which lever is challenged most often, and what’s the honest test question for it?",
        "options": [
          "Consistency — “Am I applying the same standard to every person on the floor?”",
          "Energy — “Did I smile enough today?”",
          "Recognition — “Did I give out enough prizes?”",
          "Team building — “Do people like me?”"
        ],
        "correct": 0,
        "a": "Consistency is the hardest to hold and the fastest trust-killer when it slips. Favoritism shows up in sections, schedules, and the benefit of the doubt."
      },
      {
        "q": "What’s the risk of never closing the loop after someone raises a concern?",
        "options": [
          "People learn that raising things goes nowhere, so they stop — and the open door quietly closes",
          "You create a legal paper-trail problem",
          "Nothing — closing the loop is optional if you fixed it",
          "The concern gets double-counted in reporting"
        ],
        "correct": 0,
        "a": "Silence after a concern teaches the team that speaking up is pointless. Closing the loop — even with a “no” — is what keeps the door open."
      }
    ],
    "field": [
      "Complete the self-audit and discuss it with your GM.",
      "Have your GM observe one shift and confirm the levers are active in practice."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Candid self-audit completed",
      "Floor observation confirms levers active",
      "Delivered a specific public recognition and handled a raised concern well"
    ]
  },
  {
    "id": "8.11",
    "level": 2,
    "type": "self",
    "title": "90-Day Reviews for Hourly New Hires",
    "subtitle": "The first formal review should never be a surprise",
    "audience": "Restaurant Managers / AGMs",
    "time": "~30 min",
    "why": "The 90-Day Review is a team member’s first formal performance conversation — and if anything in it surprises them, you didn’t do your job in the weeks before. Done well, it confirms a good hire, catches a wobbling one in time to save them, and tells you honestly whether this person will still be here at six months. This module covers how to prepare it, run all six sections, and end with commitments that stick.",
    "objectives": [
      "Prepare a 90-Day Review with real evidence, not vibes.",
      "Run all six sections with specific, behavior-based feedback.",
      "Surface retention risk and development interest at the same time.",
      "End with clear, mutual, written commitments."
    ],
    "content": [
      {
        "t": "h",
        "x": "Prepare before you sit down"
      },
      {
        "t": "p",
        "x": "A strong review is 80% preparation. Walk in with specifics, not a blank page. The review itself should feel like a summary of things you’ve already said — never a reveal."
      },
      {
        "t": "ul",
        "x": [
          "Pull your coaching notes and any documented wins or misses from the first 90 days.",
          "Write down two or three specific strengths (with examples) and one or two growth areas (with a path).",
          "Know their attendance and reliability facts before you sit down.",
          "Decide, honestly, your read on retention risk — and what you’d do to keep them."
        ]
      },
      {
        "t": "h",
        "x": "The six sections"
      },
      {
        "t": "table",
        "head": [
          "Section",
          "Goal",
          "What good looks like"
        ],
        "rows": [
          [
            "1. Performance vs. Expectations",
            "No ambiguity about where they stand.",
            "They leave knowing clearly: on track, ahead, or needs to improve."
          ],
          [
            "2. Strengths & Wins",
            "Build confidence with evidence.",
            "2–3 specific behaviors you actually saw — not “you’re a team player.”"
          ],
          [
            "3. Areas for Growth",
            "Give a focused path, not a pile of complaints.",
            "1–2 items, each with a concrete way to improve and support from you."
          ],
          [
            "4. Career Conversation",
            "Surface retention risk + development interest together.",
            "You learn what they want next and whether they’re at risk of leaving."
          ],
          [
            "5. Culture Check-In",
            "Hear their experience honestly.",
            "“What’s working? What could be better?” — then you actually listen."
          ],
          [
            "6. Next Steps & Commitments",
            "Turn talk into action.",
            "One commitment from them, one from you — written down and revisited."
          ]
        ]
      },
      {
        "t": "callout",
        "title": "The rule behind the review",
        "lines": [
          "A formal review is a summary of conversations that already happened. If they’re surprised at 90 days, that’s a coaching failure on your side — not a performance failure on theirs."
        ]
      },
      {
        "t": "h",
        "x": "Scripts that actually work"
      },
      {
        "t": "p",
        "x": "Specific language is the difference between a review that lands and one that evaporates. Steal these and make them yours:"
      },
      {
        "t": "table",
        "head": [
          "Section",
          "Instead of…",
          "Try…"
        ],
        "rows": [
          [
            "Strengths",
            "“You’ve got a great attitude.”",
            "“Twice last month you stayed to help close without being asked. That reliability is exactly our standard.”"
          ],
          [
            "Growth",
            "“You need to step it up on speed.”",
            "“Let’s get your ticket times under seven minutes. I’ll pair you with Dana for two shifts and we’ll check in Friday.”"
          ],
          [
            "Career",
            "“Where do you see yourself?”",
            "“What part of the job do you most want to get better at this year — and is there a role you’re curious about?”"
          ],
          [
            "Culture",
            "“Everything good?”",
            "“What’s one thing that would make this a better place to work? I actually want to fix something.”"
          ]
        ]
      },
      {
        "t": "h",
        "x": "Run of show (about 30 minutes)"
      },
      {
        "t": "ol",
        "x": [
          "Open warm and set the frame: “This is a check-in, not a test — here’s how it’ll go.” (2 min)",
          "Performance vs. expectations — tell them where they stand, plainly. (5 min)",
          "Strengths with real examples; let it land before moving on. (6 min)",
          "One or two growth areas, each with a path and your support. (7 min)",
          "Career + culture — ask, then stop talking and listen. (7 min)",
          "Write commitments in front of them and set the follow-up date. (3 min)"
        ]
      },
      {
        "t": "h",
        "x": "Reading retention risk"
      },
      {
        "t": "table",
        "head": [
          "Signal",
          "What it may mean",
          "Your move"
        ],
        "rows": [
          [
            "Stopped offering ideas or picking up extra",
            "Checked out or feels unseen",
            "Recognize recent good work; ask directly what would make them want to stay"
          ],
          [
            "Only ever talks about pay/hours",
            "May be shopping other jobs",
            "Be honest about the growth path and what’s realistic here"
          ],
          [
            "High performer, no career conversation ever",
            "You’re taking them for granted",
            "Invest in a development goal before someone else recruits them"
          ],
          [
            "Attendance slipping after a strong start",
            "Something changed — work or life",
            "Ask with curiosity, not accusation; find out before you discipline"
          ]
        ]
      },
      {
        "t": "h",
        "x": "When it’s a “needs improvement” review"
      },
      {
        "t": "ul",
        "x": [
          "Be direct and kind — vague softening does them no favors and delays the fix.",
          "Name the gap in behavior, not character: what to do differently, by when, with what support.",
          "Put it in writing and connect it to your coaching/PIP process (8.13) if the gap is serious.",
          "End with a genuine path forward — a 90-day review should rarely be the first time they hear they’re struggling."
        ]
      },
      {
        "t": "h",
        "x": "Common mistakes"
      },
      {
        "t": "ul",
        "x": [
          "Winging it with no notes — it shows, and it wastes the moment.",
          "A one-way monologue with no space for their view.",
          "Dumping a list of every small miss instead of one or two focused growth areas.",
          "Ending with no concrete next step, so nothing changes."
        ]
      }
    ],
    "scenario": {
      "title": "The Quiet High-Performer",
      "text": "A prep cook hits 90 days. She’s reliable and fast, but keeps to herself, and you’ve never once talked about what she wants long-term. Her review is tomorrow and you realize you don’t know a single thing about her goals.",
      "prompt": "How do you prepare tonight so this review isn’t hollow? Which sections matter most here, and what retention risk might you be sitting on without knowing it?",
      "model": "Tonight I pull real evidence so the review isn’t generic: two or three specific things I’ve actually seen her do well (speed on prep, consistency, never calls out), and her attendance facts. I write those down with examples. The sections that matter most here are the career conversation and the culture check-in — because the gap isn’t her performance, it’s that I’ve never asked what she wants or what her experience has been. The retention risk I may be sitting on is a classic one: a quiet, high-performing employee who’s taken for granted and never developed is exactly the person a competitor poaches, and I’d never see it coming because she doesn’t complain. In the review I lead with specific recognition so she feels seen, then ask real, open questions — “What part of the work do you most want to get better at? Is there a role here you’re curious about? What would make this a better place to work for you?” — and then I stop talking and listen. I end with one development commitment from me (e.g., cross-train her toward a lead prep role) and a follow-up date, so she leaves knowing there’s a future here."
    },
    "check": [
      {
        "q": "What does real preparation for a 90-Day Review look like?",
        "options": [
          "Coaching notes, 2–3 specific strengths with examples, 1–2 growth areas with a path, attendance facts, and an honest read on retention risk",
          "Reading back through the employee handbook the night before",
          "Printing a blank review form and filling it in live during the meeting",
          "Asking other team members what they think of the person"
        ],
        "correct": 0,
        "a": "A strong review is 80% preparation: evidence, specifics, and a plan — not a blank page you fill in live."
      },
      {
        "q": "What is the single rule that a 90-Day Review should obey?",
        "options": [
          "It’s a summary of conversations that already happened — nothing in it should surprise them",
          "It should cover every mistake from the full 90 days",
          "It should stay positive and avoid any growth areas",
          "It should be led entirely by the employee"
        ],
        "correct": 0,
        "a": "If they’re surprised at 90 days, that’s a coaching failure on your side. The review summarizes feedback you’ve already given."
      },
      {
        "q": "Why start with strengths before growth areas?",
        "options": [
          "People hear growth feedback better once they feel genuinely seen",
          "It uses up time so there’s less room for hard feedback",
          "Strengths are the only part that matters",
          "It’s required by employment law"
        ],
        "correct": 0,
        "a": "Leading with specific, evidence-based strengths builds the trust that lets growth feedback land as care instead of attack."
      },
      {
        "q": "What two things does the career conversation surface at the same time?",
        "options": [
          "Retention risk and development interest",
          "Pay history and tax status",
          "Attendance and tardiness",
          "Uniform and grooming standards"
        ],
        "correct": 0,
        "a": "Asking what they want next tells you both whether they might leave and what would make them want to stay."
      },
      {
        "q": "How should the review end so that something actually changes?",
        "options": [
          "With one written commitment from them, one from you, and a follow-up date",
          "With a handshake and “keep it up”",
          "With a list of everything they did wrong",
          "With the form filed and no further contact"
        ],
        "correct": 0,
        "a": "Written, mutual commitments plus a dated follow-up turn the conversation into action — and give you something to revisit."
      }
    ],
    "field": [
      "Conduct one 90-Day Review with an hourly team member and submit the documentation.",
      "Do a dry-run review with your GM first, using real notes."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Prepares with real evidence",
      "Runs all six sections to standard",
      "Ends with written mutual commitments",
      "Conducted one real 90-Day Review with documentation"
    ]
  },
  {
    "id": "8.12",
    "level": 3,
    "type": "course",
    "title": "Payroll Mastery",
    "subtitle": "Getting people paid right is a trust transaction",
    "audience": "GMs",
    "time": "Course + shadowing + ~25 min",
    "why": "Getting people paid correctly and on time is a trust transaction. Every error is a breach of trust — and a potential wage-and-hour violation. Own the process from shift close to pay date.",
    "objectives": [
      "Run the full payroll cycle from daily close to reconciliation.",
      "Catch the five most common errors before they hit a check.",
      "Meet the weekly submission deadline every time.",
      "Reconcile actual labor cost against budget and report variance."
    ],
    "courses": [
      {
        "name": "Toast Payroll Training",
        "url": "https://irghospitality.github.io/irg-toast-training/",
        "covers": "The payroll video and processing — the part you skipped in Module 8.6, now covered in full."
      }
    ],
    "content": [],
    "scenario": null,
    "check": [],
    "field": [
      "Complete a full payroll reconciliation with zero unresolved errors for one pay period.",
      "Run Payroll #2 independently to standard while the GM observes."
    ],
    "signoff": [
      "Toast Payroll course + knowledge check",
      "Shadowed Payroll #1 (watched)",
      "Ran Payroll #2 independently, zero errors",
      "One full reconciliation, zero errors"
    ]
  },
  {
    "id": "8.13",
    "level": 3,
    "type": "self",
    "title": "Investigations, PIPs & Terminations",
    "subtitle": "Fairness, speed & legal competence under pressure",
    "audience": "GMs",
    "time": "~40 min",
    "why": "Employee relations is where leadership meets law. An investigation, a performance plan, or a termination handled with fairness and discipline protects everyone; the same moment handled carelessly can become a lawsuit, a wrongful-termination claim, or a culture that stops trusting you. This is the module where “I mean well” isn’t enough — you need process. It walks all three: how to run a clean investigation, how to build a real PIP, and how to conduct a termination that’s humane and compliant.",
    "objectives": [
      "Run a workplace investigation through every phase, on-timeline, without contaminating it.",
      "Apply the non-negotiables that keep an investigation defensible.",
      "Build a PIP that is a genuine path to success, not a disguised exit.",
      "Conduct a termination that is private, brief, human, and compliant."
    ],
    "content": [
      {
        "t": "h",
        "x": "Part A — Workplace investigations"
      },
      {
        "t": "p",
        "x": "An investigation starts the moment a credible concern reaches you. From that moment, two things are true: the clock is running, and how you handle it will be judged later. Move quickly, keep it confidential, and never let the process become the thing that creates liability."
      },
      {
        "t": "table",
        "head": [
          "Phase",
          "What you do",
          "Timeline"
        ],
        "rows": [
          [
            "1. Receive & assess",
            "Take the report seriously. Decide if anyone needs to be separated immediately for safety. Notify GM and HR.",
            "Same business day"
          ],
          [
            "2. Preserve evidence",
            "Secure video, schedules, messages, and records before anything can be altered or lost.",
            "Within 24 hours"
          ],
          [
            "3. Separate the parties",
            "Ensure the people involved aren’t working the same shifts while it’s open.",
            "Immediately"
          ],
          [
            "4. Interview the reporter",
            "Private, documented, open-ended questions. Don’t lead them or share others’ statements.",
            "Within 48 hours"
          ],
          [
            "5. Interview the respondent",
            "Inform them of the concern fairly; hear their account fully; document it.",
            "Within 72 hours"
          ],
          [
            "6. Interview witnesses",
            "Separately and privately, so accounts aren’t shaped by each other.",
            "Within 5 business days"
          ],
          [
            "7. Reach a finding",
            "Weigh all the evidence. Consult HR before you conclude. Don’t rush the call.",
            "Within 10 business days"
          ],
          [
            "8. Act & communicate",
            "Take appropriate action; tell each party the outcome without confidential detail.",
            "Within 12 business days"
          ],
          [
            "9. Document & file",
            "Complete the file — notes, evidence, decision rationale — to HR.",
            "Before normal operations resume"
          ]
        ]
      },
      {
        "t": "callout",
        "title": "The non-negotiables",
        "lines": [
          "Never investigate a complaint you’re named in or connected to — hand it to your DO and HR.",
          "Never share details with people who aren’t part of the investigation.",
          "Never retaliate, or allow retaliation, against a reporter or witness — including through the schedule.",
          "Never reach a final decision on a serious allegation without HR (and legal, where needed)."
        ]
      },
      {
        "t": "h",
        "x": "Part B — Performance Improvement Plans (PIPs)"
      },
      {
        "t": "p",
        "x": "A PIP is a structured, honest attempt to help someone succeed when coaching alone hasn’t worked. It is not a countdown to firing them — and if you write it that way, it will read that way in court. A real PIP gives a specific gap, a fair timeline, genuine support, and a clear consequence."
      },
      {
        "t": "table",
        "head": [
          "A PIP must include",
          "Done well means"
        ],
        "rows": [
          [
            "A specific performance gap",
            "Named behaviors or metrics, with dates and reference to prior coaching — not “needs to do better.”"
          ],
          [
            "Clear, measurable expectations",
            "What success looks like, in terms you could both objectively check at the end."
          ],
          [
            "A fair timeline",
            "A defined window (often 30–90 days) with scheduled check-ins along the way — not a single verdict at the end."
          ],
          [
            "Your support commitments",
            "What you’ll actually provide: coaching, training, tools, time."
          ],
          [
            "A clear consequence",
            "What happens if the standard isn’t met, stated plainly."
          ],
          [
            "Signatures",
            "Employee and manager sign; a copy to HR the same day."
          ]
        ]
      },
      {
        "t": "callout",
        "title": "The honesty test",
        "lines": [
          "Ask yourself: if this person did everything on this plan, would they keep their job? If the honest answer is no, it’s not a PIP — it’s a termination you’re dressing up, and that’s exactly what creates legal risk."
        ]
      },
      {
        "t": "h",
        "x": "Part C — Terminations"
      },
      {
        "t": "ul",
        "x": [
          "Never terminate on your own authority — GM and HR approve first, even for gross misconduct.",
          "Keep it private, brief, and human. No audience, no ambush, no long speech.",
          "State the decision clearly and once: “We’ve made the decision to end your employment, effective today.” Don’t debate it or over-explain.",
          "Cover the logistics: final pay per your state’s rules, last-check delivery, benefits/COBRA where applicable.",
          "Collect property and disable system access before they leave.",
          "Complete the separation paperwork to HR by end of business day.",
          "Treat them with dignity on the way out — the whole team is watching how you do this."
        ]
      }
    ],
    "scenario": {
      "title": "The Complaint That Names You",
      "text": "A team member comes to you visibly upset, describing favoritism and inappropriate comments from a manager. As they talk, it becomes clear the manager they’re describing is you.",
      "prompt": "What do you do in the next five minutes? What must you absolutely not do? Walk through your obligations here, step by step.",
      "model": "The moment it becomes clear the manager being described is me, I stop being the person who handles this — I cannot investigate a complaint I’m named in. In the next five minutes: I stay calm and professional, I do not get defensive or argue the facts, I don’t cross-examine them or try to talk them out of it, and I thank them for raising it. I tell them honestly that because this involves me, the right and fair thing is for someone independent to handle it, and that I’m going to make sure it gets to the right people. Then I escalate immediately to my DO and HR — same business day — and I hand it off entirely. What I absolutely must not do: investigate it myself, retaliate in any form (including through the schedule, sections, or tone), share the details with anyone uninvolved, or pressure the person to drop it or change their account. My only obligations here are to receive it respectfully, protect the person from any retaliation, and route it to DO/HR who will take it from there. Getting this wrong — handling it myself or letting it affect how I treat them — is exactly what turns a complaint into a serious legal problem."
    },
    "check": [
      {
        "q": "What are the first three phases of an investigation and their timelines?",
        "options": [
          "Receive & assess and notify GM/HR (same business day); preserve evidence (within 24 hours); separate the parties (immediately)",
          "Decide guilt, tell the team, then write it up — no timeline",
          "Wait a week to see if it resolves itself, then act",
          "Interview everyone publicly, then notify HR at month-end"
        ],
        "correct": 0,
        "a": "Receive/assess + notify same day, preserve evidence within 24 hours, separate the parties immediately."
      },
      {
        "q": "You’re named in a complaint. What are you required to do, and not do?",
        "options": [
          "Escalate it to your DO and HR; do NOT investigate it yourself, share it, or retaliate",
          "Investigate quickly to clear your name",
          "Handle it quietly between you and the person",
          "Wait for them to file something formal before acting"
        ],
        "correct": 0,
        "a": "Named means hands off: escalate to DO/HR, never self-investigate, never share, never retaliate."
      },
      {
        "q": "What separates a real PIP from a termination in disguise?",
        "options": [
          "A real PIP is a genuine, supported path to success — honesty test: “If they did everything on this plan, would they keep their job?” If no, it’s disguised",
          "A real PIP is always 30 days; anything longer is fake",
          "A real PIP must be signed by the employee’s lawyer",
          "There’s no difference — all PIPs lead to termination"
        ],
        "correct": 0,
        "a": "If completing the plan wouldn’t actually save the job, it’s a disguised termination, not a genuine PIP."
      },
      {
        "q": "Who must approve a termination, and how should the conversation go?",
        "options": [
          "GM and HR approve first (even for gross misconduct); the meeting is private, brief, and human — state the decision once, don’t debate, cover final pay/COBRA, collect property",
          "The manager alone decides; the meeting can be on the floor",
          "The team votes; the conversation is a group discussion",
          "HR handles it entirely without the GM"
        ],
        "correct": 0,
        "a": "GM + HR sign off first; the meeting is private, brief, humane, and not a debate."
      },
      {
        "q": "Which of these is a non-negotiable that keeps an investigation defensible?",
        "options": [
          "Never retaliate — including through the schedule",
          "Share the details so the team knows what’s going on",
          "Let the accused manager run the inquiry to save time",
          "Decide serious allegations before HR gets involved"
        ],
        "correct": 0,
        "a": "Non-negotiables: don’t investigate one you’re named in, don’t share with uninvolved people, never retaliate, and never decide serious allegations without HR/legal."
      }
    ],
    "field": [
      "Lead or assist in one documented investigation with DO review and sign-off.",
      "Build and present one complete PIP (real or simulated) with HR review, and pass the honesty test."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Runs the investigation phases on timeline",
      "Applies the non-negotiables",
      "Builds a PIP that passes the honesty test",
      "Handled a termination walk-through to standard"
    ]
  },
  {
    "id": "8.14",
    "level": 3,
    "type": "self",
    "title": "Recruiting, Interviewing & Hiring",
    "subtitle": "The best time to solve retention is before the hire",
    "audience": "GMs",
    "time": "~35 min",
    "why": "Every person you bring in either raises or lowers the level of your restaurant. The best retention strategy in the world can’t save a hire you never should have made. This module makes hiring a deliberate process instead of a panic response to an open shift — how to source, structure an interview around behavior, stay on the right side of the law, and make a decision you can defend.",
    "objectives": [
      "Run the IRG hiring process from posting to written offer.",
      "Use behavior-based questions to assess values and fit, not just availability.",
      "Avoid every prohibited interview question — and know why they’re prohibited.",
      "Document each hiring decision with a clear, job-related business reason."
    ],
    "content": [
      {
        "t": "h",
        "x": "Hire slowly, on purpose"
      },
      {
        "t": "p",
        "x": "A bad hire made in a hurry costs far more than the open shift you were trying to fill — you’ll pay for it in re-training, in team morale, and eventually in turnover. Treat every hire as a decision that shapes your culture, because it does."
      },
      {
        "t": "h",
        "x": "The IRG hiring process"
      },
      {
        "t": "table",
        "head": [
          "Stage",
          "What happens",
          "Your job"
        ],
        "rows": [
          [
            "Job posting",
            "Role posted with accurate description, schedule, pay range.",
            "Review before it posts. An inaccurate posting attracts the wrong people and creates exposure."
          ],
          [
            "Application review",
            "Screen for minimums and culture signals.",
            "Review within 24–48 hours. Speed signals professionalism and wins good candidates."
          ],
          [
            "Phone screen",
            "15–20 minutes to confirm interest, availability, communication.",
            "Listen for energy and attitude, not just a résumé read-back."
          ],
          [
            "In-person interview",
            "Structured interview at the restaurant.",
            "Use behavior-based questions; let them feel the environment; take notes for your evaluation."
          ],
          [
            "Working interview (if used)",
            "Observe them in a live setting.",
            "Pay for all time worked. Never promise employment during it."
          ],
          [
            "Offer & onboarding",
            "Verbal offer, then written offer letter.",
            "Confirm rate, schedule, start date, and Day-1 instructions in writing before Day 1."
          ]
        ]
      },
      {
        "t": "h",
        "x": "Behavior-based interviewing"
      },
      {
        "t": "p",
        "x": "The best predictor of future behavior is past behavior. Instead of asking hypotheticals (“how would you handle a rude guest?”), ask for real examples (“tell me about a time you did”). Then listen for a real story with a real outcome — vague answers are a signal."
      },
      {
        "t": "table",
        "head": [
          "What you’re assessing",
          "Ask"
        ],
        "rows": [
          [
            "Guest focus",
            "Tell me about a time you turned a frustrated guest into a happy one. Walk me through exactly what you did."
          ],
          [
            "Teamwork",
            "Describe a time you stepped outside your own role to help a teammate. What made you do it?"
          ],
          [
            "Accountability",
            "Tell me about a mistake you made at work. How did you handle it, and what changed after?"
          ],
          [
            "Culture fit",
            "What kind of environment brings out your best? What kind of manager do you do your best work under?"
          ],
          [
            "Reliability",
            "Walk me through how you manage your schedule. How do you handle something unexpected on a workday?"
          ]
        ]
      },
      {
        "t": "sub",
        "x": "Listen for"
      },
      {
        "t": "ul",
        "x": [
          "A specific situation, what they actually did, and how it turned out (not a rehearsed slogan).",
          "How they talk about past teammates and managers — resentment travels.",
          "Ownership vs. blame when describing a mistake."
        ]
      },
      {
        "t": "callout",
        "title": "What you cannot ask — ever",
        "lines": [
          "Never ask about age, marital status, children, pregnancy, national origin, religion, or disability status.",
          "Every question must be job-related. If you’re not sure it is, don’t ask it.",
          "A decision influenced by any protected characteristic is discrimination — document every hiring decision with a clear, job-related reason."
        ]
      },
      {
        "t": "h",
        "x": "Making the decision"
      },
      {
        "t": "ul",
        "x": [
          "Write your evaluation right after the interview, while it’s fresh — strengths, concerns, and a job-related recommendation.",
          "Compare candidates against the role’s requirements, not against your gut feeling about who you’d “hang out with.”",
          "If two managers interviewed, compare notes before deciding."
        ]
      }
    ],
    "scenario": {
      "title": "The Friendly Overshare",
      "text": "A warm, likable candidate is interviewing well. Midway through, she mentions she has two young kids and just moved from out of state, and asks whether the schedule is flexible around daycare.",
      "prompt": "How do you respond in the moment without stepping into prohibited territory? How do you steer back to job-related ground while still being human?",
      "model": "I respond warmly as a person without stepping onto prohibited ground. I don’t react to the kids or the out-of-state move — children, marital/family status, and national origin are all off-limits as hiring factors, so I don’t ask about them or let them weigh on my decision. On the daycare/flexibility question, I answer it the legitimate way: by describing the job’s real requirements rather than probing her situation. Something like, “Happy to walk you through the schedule — this role needs availability on Friday and Saturday nights and some opening shifts; the specific days get set with your manager. Does that kind of schedule work for you?” That keeps it job-related: I’m telling her what the role demands and letting her decide, instead of asking about her childcare. Then I steer back to behavior-based ground — “Tell me about a time you juggled a demanding schedule and still showed up reliably” — which is both human and a real predictor of performance. If I ever feel myself forming an opinion based on the kids or the move, that’s my cue to stop and refocus on job-related evidence, and to document the decision with a clear, job-related business reason."
    },
    "check": [
      {
        "q": "Why does hiring slowly actually save money and culture?",
        "options": [
          "A rushed bad hire costs far more than the open shift — in re-training, morale, and turnover; every hire raises or lowers the restaurant",
          "Slow hiring looks more professional to candidates",
          "It lets you negotiate lower pay rates",
          "It’s required by law to wait a set number of days"
        ],
        "correct": 0,
        "a": "The cost of a bad hire dwarfs the cost of an open shift, and each hire moves the whole team’s level up or down."
      },
      {
        "q": "What’s the difference between a hypothetical and a behavior-based question, and why does it matter?",
        "options": [
          "Hypothetical asks what they’d do; behavior-based asks for a real past example — and past behavior predicts future behavior",
          "They’re the same thing with different names",
          "Hypothetical questions are illegal; behavior-based ones are required",
          "Behavior-based questions are only for managers"
        ],
        "correct": 0,
        "a": "“Tell me about a time…” reveals what they’ve actually done, which predicts future performance far better than a hypothetical."
      },
      {
        "q": "Which is a strong behavior-based question, and what does it measure?",
        "options": [
          "“Tell me about a mistake you made at work and how you handled it” — it measures accountability",
          "“Do you have reliable childcare?” — it measures availability",
          "“Where are you originally from?” — it measures culture fit",
          "“How old are you?” — it measures maturity"
        ],
        "correct": 0,
        "a": "The accountability question is job-related and behavior-based; the others are prohibited and not job-related."
      },
      {
        "q": "Which of these can you NEVER ask about in an interview?",
        "options": [
          "Age, marital status, children, pregnancy, national origin, religion, or disability status",
          "Whether they can work the required weekend shifts",
          "Their previous restaurant experience",
          "How they handled a past conflict with a coworker"
        ],
        "correct": 0,
        "a": "Those protected categories are off-limits; availability, experience, and behavior examples are fair game."
      },
      {
        "q": "How do you protect a hiring decision from a discrimination challenge?",
        "options": [
          "Keep every question job-related and document the decision with a clear, job-related business reason",
          "Avoid writing anything down so there’s no record",
          "Rely on your gut feeling about fit",
          "Ask the same personal questions of every candidate so it’s “equal”"
        ],
        "correct": 0,
        "a": "Job-related questions plus a documented, job-related reason for the decision is what makes a hire defensible."
      }
    ],
    "field": [
      "Conduct 3 structured interviews using behavior-based questions and submit documented, job-related evaluations."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Runs the hiring process end-to-end",
      "Uses behavior-based questions well",
      "Redirects prohibited territory cleanly",
      "3 structured interviews with documented evaluations"
    ]
  },
  {
    "id": "8.15",
    "level": 3,
    "type": "self",
    "title": "One-on-Ones & Performance Reviews",
    "subtitle": "Reviews are a summary of conversations you already had",
    "audience": "GMs",
    "time": "~30 min",
    "why": "The best leaders almost never have a hard review — because the hard things were already said, kindly and early, in weekly one-on-ones. The 1:1 is the engine of performance: it catches problems small, builds relationships that survive tough feedback, and makes formal reviews a formality. This module teaches how to run a 1:1 that isn’t a waste of time, and how the whole review cycle fits together.",
    "objectives": [
      "Run a focused weekly 1:1 in about 20 minutes.",
      "Give behavior-based feedback in every 1:1, both directions.",
      "Place each review type in the IRG cycle and know who runs it.",
      "Make sure no formal review ever contains a surprise."
    ],
    "content": [
      {
        "t": "h",
        "x": "Why the 1:1 is the whole game"
      },
      {
        "t": "p",
        "x": "A team member’s performance is built or lost in the small conversations between reviews. Weekly 1:1s do three things at once: they surface problems while they’re still small and fixable, they build enough trust that hard feedback lands as care instead of attack, and they make the quarterly and annual reviews easy because nothing in them is new."
      },
      {
        "t": "h",
        "x": "Status meeting vs. real 1:1"
      },
      {
        "t": "table",
        "head": [
          "A status meeting (weak)",
          "A real 1:1 (strong)"
        ],
        "rows": [
          [
            "You ask what got done.",
            "You ask what’s getting in their way."
          ],
          [
            "You talk most of the time.",
            "They talk most of the time."
          ],
          [
            "Feedback only when something’s wrong.",
            "One ‘keep’ and one ‘adjust’ every week."
          ],
          [
            "Gets skipped when busy.",
            "Protected — rescheduled, never skipped."
          ],
          [
            "Ends with no owner or date.",
            "Ends with 1–2 written action items."
          ]
        ]
      },
      {
        "t": "h",
        "x": "The weekly 1:1 (about 20 minutes)"
      },
      {
        "t": "table",
        "head": [
          "Section",
          "Time",
          "What you cover"
        ],
        "rows": [
          [
            "Check in",
            "2 min",
            "How are you? Anything outside work affecting your energy or schedule?"
          ],
          [
            "Their wins",
            "3 min",
            "What went well? What are you proud of? (Let them go first.)"
          ],
          [
            "Their challenges",
            "5 min",
            "Where did you hit friction? What made it hard? Listen more than you talk."
          ],
          [
            "Your feedback",
            "5 min",
            "One thing to keep doing, one to adjust — both specific and behavior-based."
          ],
          [
            "Development",
            "3 min",
            "What are you working toward? What do you need from me to get there?"
          ],
          [
            "Action items",
            "2 min",
            "1–2 clear next steps. Write them down; follow up next week."
          ]
        ]
      },
      {
        "t": "h",
        "x": "A question bank for when it stalls"
      },
      {
        "t": "p",
        "x": "Some people open up easily; others give you “fine.” Keep a few real questions ready:"
      },
      {
        "t": "ul",
        "x": [
          "“What was the most frustrating part of your week — and what would’ve made it easier?”",
          "“What’s something you did that you wish I’d noticed?”",
          "“If you ran this shift, what’s one thing you’d change?”",
          "“What are you hoping to get better at over the next few months?”",
          "“Is there anything you’ve been meaning to tell me but haven’t had the chance?”"
        ]
      },
      {
        "t": "h",
        "x": "How to make it good, not a status meeting"
      },
      {
        "t": "ul",
        "x": [
          "Protect the time — a canceled 1:1 tells the person they don’t matter. Reschedule, don’t skip.",
          "Let them talk first; your job is more listening than talking.",
          "Keep feedback behavioral and balanced — one keep, one adjust — so it’s honest without being a pile-on.",
          "Always close with written action items and actually follow up on them, or the 1:1 loses credibility."
        ]
      },
      {
        "t": "callout",
        "title": "Adapting to a busy floor",
        "lines": [
          "No private office? A 1:1 can happen at a quiet corner table before service, on a slow mid-afternoon, or on a short walk. What matters is undivided attention for 15–20 minutes — phone away, one person, real questions. Frequency and focus beat formality."
        ]
      },
      {
        "t": "h",
        "x": "The IRG review cycle"
      },
      {
        "t": "table",
        "head": [
          "Review",
          "Frequency",
          "Run by",
          "Centered on"
        ],
        "rows": [
          [
            "90-Day (Hourly)",
            "Once at 90 days",
            "AGM or GM",
            "Fit, standard, retention risk (Module 8.11)."
          ],
          [
            "90-Day (Manager)",
            "Once at 90 days",
            "GM with DO input",
            "Performance vs. expectations; development plan."
          ],
          [
            "Quarterly Check-In",
            "Every quarter",
            "Direct supervisor",
            "Goal progress; coaching focus for next quarter."
          ],
          [
            "Annual Review",
            "Yearly",
            "GM with DO input",
            "Full-year results vs. KPIs, compensation, career trajectory, 12-month goals."
          ]
        ]
      },
      {
        "t": "callout",
        "title": "The rule that ties it all together",
        "lines": [
          "The 1:1 is where surprises go to die. Feed behavior-based feedback every week and the quarterly and annual reviews practically write themselves — and no one is ever blindsided."
        ]
      },
      {
        "t": "h",
        "x": "Write it down"
      },
      {
        "t": "p",
        "x": "Keep a simple running note per person — wins, growth areas, commitments, and dates. It takes two minutes after each 1:1 and it’s the evidence that makes every formal review specific instead of vague. It also protects you if a performance issue ever has to move to documentation (8.13)."
      }
    ],
    "scenario": {
      "title": "The Skipped 1:1s",
      "text": "You’ve been slammed for two months and quietly let your weekly 1:1s slide. Now an annual review is due for a team member whose performance has clearly dipped — and you never once formally raised it along the way.",
      "prompt": "How do you handle this review fairly, given that you dropped the coaching? And how do you restart your 1:1s so this never happens again?",
      "model": "I handle it fairly by owning my part first. It would be unfair to blindside someone at an annual review with a problem I never raised, so I open with that honestly: “I haven’t given you the regular feedback you deserved these last couple months, and that’s on me.” Then I’m still direct about the performance dip — naming specific behaviors, not character — but I frame it as a shared reset, not a surprise verdict, and I don’t let the lapse in coaching turn into a harsh rating I can’t support with any prior documentation. We set one or two concrete growth areas with a path and a follow-up date. To make sure it never happens again, I put the 1:1s back on the calendar as protected time and treat them like a shift I can’t miss — rescheduled when something comes up, never skipped. I keep a two-minute running note per person so feedback flows weekly and the next annual review is just a summary of things we’ve already discussed. The whole point of the 1:1 is that surprises go there to die."
    },
    "check": [
      {
        "q": "What do weekly 1:1s accomplish all at once?",
        "options": [
          "Catch problems while small, build trust that survives hard feedback, and make formal reviews a formality",
          "Replace the need for any annual review",
          "Give managers a place to assign extra tasks",
          "Document discipline for the employee file"
        ],
        "correct": 0,
        "a": "Those three effects together are why the 1:1 is the engine of performance — not a status check."
      },
      {
        "q": "What separates a real 1:1 from a status meeting?",
        "options": [
          "The team member talks most of the time and you give balanced feedback every week",
          "You review the full task list and nothing else",
          "It only happens when something has gone wrong",
          "It’s led start to finish by the manager"
        ],
        "correct": 0,
        "a": "A real 1:1 is more listening than talking, with one ‘keep’ and one ‘adjust’ each week — not a one-way status update."
      },
      {
        "q": "What kind of feedback belongs in the ‘your feedback’ section?",
        "options": [
          "Behavior-based and balanced — one thing to keep doing, one to adjust",
          "Only praise, to keep morale up",
          "A full list of every miss since the last 1:1",
          "General character assessments like “good attitude”"
        ],
        "correct": 0,
        "a": "Specific, behavioral, and balanced keeps it honest without becoming a pile-on."
      },
      {
        "q": "What should you do when you’re too busy for a scheduled 1:1?",
        "options": [
          "Reschedule it — never just skip it",
          "Cancel it; you’ll catch up at the annual review",
          "Hand it off to another manager permanently",
          "Turn it into a group meeting instead"
        ],
        "correct": 0,
        "a": "A canceled 1:1 signals the person doesn’t matter. Protect the time; reschedule rather than skip."
      },
      {
        "q": "Who runs a manager’s 90-Day and annual reviews, and what does the annual add that a quarterly doesn’t?",
        "options": [
          "The GM with DO input; the annual adds compensation and full-year results vs. KPIs",
          "The direct supervisor; the annual adds a uniform check",
          "HR alone; the annual adds a background re-check",
          "The employee; the annual adds peer voting"
        ],
        "correct": 0,
        "a": "Manager 90-Day and annual reviews are run by the GM with DO input, and the annual is where compensation, full-year KPI results, career trajectory, and 12-month goals come in."
      }
    ],
    "field": [
      "Run weekly 1:1s for four consecutive weeks with documented action items.",
      "Complete quarterly or annual reviews for all direct reports on schedule."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Runs a real 1:1 to standard",
      "Feedback stays behavior-based",
      "Knows the full review cycle",
      "On-schedule reviews for all direct reports"
    ]
  },
  {
    "id": "8.16",
    "level": 3,
    "type": "self",
    "title": "Recognition Culture",
    "subtitle": "Recognition is a retention strategy, not a perk",
    "audience": "GMs",
    "time": "~30 min",
    "why": "People don’t leave jobs where they feel genuinely seen. Recognition is one of the highest-return, lowest-cost tools you have — team members who are consistently and specifically acknowledged stay longer, work harder, and bring their friends to work with them. But recognition only works when it’s real: specific, timely, and consistent. This module turns recognition from a nice idea into a system you actually run.",
    "objectives": [
      "Apply the four rules that make recognition land.",
      "Match the right kind of recognition to the right person and moment.",
      "Run a daily/weekly/monthly/quarterly recognition cadence.",
      "Audit your own recognition habit honestly."
    ],
    "content": [
      {
        "t": "h",
        "x": "Why recognition drives retention"
      },
      {
        "t": "p",
        "x": "Feeling invisible is one of the top reasons hourly team members quit. When someone’s good work is named out loud, two things happen: that person’s effort is reinforced, and the whole team learns exactly which behaviors get noticed here. Recognition is how you make your standards contagious."
      },
      {
        "t": "h",
        "x": "The four rules"
      },
      {
        "t": "table",
        "head": [
          "Rule",
          "Why",
          "Sounds like"
        ],
        "rows": [
          [
            "Specific",
            "“Great job” teaches nothing; the behavior is the lesson.",
            "“The way you re-fired that whole table’s food and still kept the guests happy — that’s the standard.”"
          ],
          [
            "Timely",
            "Impact fades fast; recognize it the same shift.",
            "Said on the floor, right after it happened — not a week later."
          ],
          [
            "Consistent",
            "Everyone needs it, not just your favorites or your stars.",
            "Every team member gets meaningful recognition at least once a week."
          ],
          [
            "Varied",
            "Different people are moved by different things.",
            "Public shout-outs for some; a quiet private note for others."
          ]
        ]
      },
      {
        "t": "h",
        "x": "Reading what motivates each person"
      },
      {
        "t": "table",
        "head": [
          "If the person…",
          "They’re probably moved by…",
          "So you…"
        ],
        "rows": [
          [
            "Lights up in front of the team",
            "Public acknowledgment",
            "Call them out at pre-shift by name and behavior"
          ],
          [
            "Gets visibly uncomfortable with attention",
            "Private, personal acknowledgment",
            "Send a quiet note or tell them one-on-one"
          ],
          [
            "Talks about growth and “what’s next”",
            "Opportunity and trust",
            "Hand them a stretch task or a training role as the recognition"
          ],
          [
            "Mentions money and hours a lot",
            "Tangible reward",
            "Tie recognition to incentives, prime shifts, or a real path to a raise"
          ]
        ]
      },
      {
        "t": "h",
        "x": "The recognition toolkit"
      },
      {
        "t": "table",
        "head": [
          "Type",
          "Best for"
        ],
        "rows": [
          [
            "Public shout-out at preshift",
            "Daily wins; making the standard visible to the whole team."
          ],
          [
            "Private note or message",
            "People who dislike the spotlight; high impact when unexpected."
          ],
          [
            "Peer nomination",
            "Building a team that watches for each other’s wins (monthly)."
          ],
          [
            "Milestone recognition",
            "Anniversaries, certifications, promotions, perfect attendance — never let one pass unmarked."
          ],
          [
            "Performance incentive",
            "A shift or monthly contest tied to a real, trackable metric (quarterly)."
          ],
          [
            "Recognition wall",
            "Lasting, visible proof that performance is seen here — updated monthly."
          ]
        ]
      },
      {
        "t": "h",
        "x": "Low- and no-cost ideas that land"
      },
      {
        "t": "ul",
        "x": [
          "First pick of sections or station for the top performer of the week.",
          "A handwritten note left in their locker or handed over at clock-out.",
          "A quick call-out to your own boss in front of the team member (“Tell my DO what you pulled off last night”).",
          "Letting them train the next new hire — recognition and development in one.",
          "A text the morning after a brutal shift: “You carried us last night. Thank you.”"
        ]
      },
      {
        "t": "h",
        "x": "Run it on a cadence"
      },
      {
        "t": "table",
        "head": [
          "Cadence",
          "Commitment",
          "Track it"
        ],
        "rows": [
          [
            "Daily",
            "Recognize at least one person publicly for a specific behavior.",
            "A line in shift notes: who, what, how."
          ],
          [
            "Weekly",
            "A personal note to someone who went above the standard.",
            "Note it and mention it in their 1:1."
          ],
          [
            "Monthly",
            "Run a peer nomination; announce winners; refresh the wall.",
            "Nominations through the Manager Portal."
          ],
          [
            "Quarterly",
            "A performance-based incentive tied to a key metric.",
            "Document results and share with your DO."
          ]
        ]
      },
      {
        "t": "h",
        "x": "Recognition that backfires"
      },
      {
        "t": "ul",
        "x": [
          "Generic praise (“good job, everyone”) — teaches nothing and feels hollow.",
          "Always the same one or two people — reads as favoritism and demoralizes the rest.",
          "Public praise for someone who hates the spotlight — well-meant but lands as punishment.",
          "Recognition that’s really a setup for criticism (“great, but…”) — people stop trusting the praise."
        ]
      },
      {
        "t": "callout",
        "title": "The honesty check",
        "lines": [
          "If you can’t name a specific recognition moment you created in the last 48 hours — what you said, and who heard it — your recognition habit needs to start this shift, not next quarter."
        ]
      }
    ],
    "scenario": {
      "title": "The Invisible Closer",
      "text": "One of your closers is quietly excellent — always leaves the place spotless, never complains, trains new hires without being asked. You realize you haven’t recognized them out loud in weeks, and they’ve started seeming a little checked out.",
      "prompt": "Design a specific recognition move for this exact person. What kind fits them, what would you say, and how do you make sure it’s consistent from here — not a one-time save?",
      "model": "First I read the person: someone who quietly does the work and never seeks attention is usually moved by private, personal acknowledgment and by trust — not a big public spotlight that would embarrass them. So the move is specific and timely, not generic. At clock-out I’d catch them one-on-one: “I’ve noticed you leave this place spotless every single close, and you’ve trained two new hires without anyone asking. That’s the standard I wish everyone hit — thank you. I’ve been taking it for granted and I shouldn’t.” That hits specific (names the exact behaviors), timely, and matched to who they are. To keep it consistent — the real point — I don’t let it be a one-time guilt-fix: I add them to my weekly recognition rotation so they get meaningful acknowledgment at least weekly, I invest in what they clearly value by formally making them a trainer or giving them first pick of shifts, and I bring it up in their 1:1. The checked-out feeling usually comes from feeling invisible; the fix is a durable habit, not a single nice comment."
    },
    "check": [
      {
        "q": "Why is recognition treated as a retention strategy, not a nice-to-have?",
        "options": [
          "People who feel genuinely seen stay longer, work harder, and recruit others like them",
          "It’s legally required for hourly staff",
          "It replaces the need for competitive pay",
          "It mainly helps managers look good to their bosses"
        ],
        "correct": 0,
        "a": "Feeling invisible is a top reason hourly staff quit; consistent, specific recognition directly drives retention."
      },
      {
        "q": "Which option best demonstrates the ‘specific’ rule of recognition?",
        "options": [
          "“The way you re-fired that whole table’s food and kept them happy — that’s the standard.”",
          "“Great job tonight, everyone.”",
          "“You’re such a team player.”",
          "“Keep up the good work.”"
        ],
        "correct": 0,
        "a": "Specific recognition names the exact behavior, which is the lesson. Generic praise teaches nothing."
      },
      {
        "q": "Which recognition type best fits someone who hates public attention?",
        "options": [
          "A private note or direct message",
          "A shout-out in front of the whole pre-shift",
          "Announcing them on the recognition wall without warning",
          "Having the DO call them out at a company meeting"
        ],
        "correct": 0,
        "a": "Varied recognition means matching the method to the person — a private, personal acknowledgment lands best for the spotlight-averse."
      },
      {
        "q": "How often should every single team member receive meaningful recognition?",
        "options": [
          "At least once a week, regardless of tenure or personality",
          "Only during their annual review",
          "Only when they exceed a sales target",
          "Whenever you happen to remember"
        ],
        "correct": 0,
        "a": "Consistency means everyone — not just your stars or favorites — gets meaningful recognition at least weekly."
      },
      {
        "q": "Which of these is recognition that backfires?",
        "options": [
          "Praise that’s really a setup for criticism (“great, but…”)",
          "A specific, timely call-out for a real behavior",
          "A private note to someone who dislikes attention",
          "Matching the reward to what motivates the person"
        ],
        "correct": 0,
        "a": "“Great, but…” and generic or favoritism-driven praise erode trust in recognition. Keep it specific, varied, and genuine."
      }
    ],
    "field": [
      "Run one full recognition cycle (daily shout-outs, a peer nomination, and a wall update) over a set period and document the outcomes."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Honest recognition self-audit done",
      "Log and wall show a real cadence",
      "Ran one full recognition cycle with documented outcomes"
    ]
  },
  {
    "id": "8.17",
    "level": 4,
    "type": "self",
    "title": "Labor Law in Our Markets: TX, TN, NC & FL",
    "subtitle": "Know your state basics — consult HR before you act",
    "audience": "GMs / Directors of Operations",
    "time": "~30 min (reference)",
    "why": "IRG operates in Texas, Tennessee, North Carolina, and Florida. Know the basics for your state. Two principles govern everything: when state and federal law conflict, apply the standard more favorable to the employee; and consult HR before making any decision based on state law.",
    "objectives": [
      "State the minimum wage, tip-credit, and overtime rule for your state.",
      "Know the E-Verify threshold and the correct sequence with the I-9.",
      "Apply the correct hour restrictions and permits for minors.",
      "Recognize when a situation must go to HR before you act."
    ],
    "content": [
      {
        "t": "callout",
        "title": "Two rules that govern everything",
        "lines": [
          "When state and federal law conflict, apply the standard more favorable to the employee.",
          "Consult HR before making any decision based on state law — this is a working summary, not legal advice."
        ]
      },
      {
        "t": "callout",
        "title": "Verify current figures",
        "lines": [
          "Wage rates and thresholds change. Florida is now $15.00/hr (since Sept 30, 2026) and holds through Dec 31, 2027, then adjusts for inflation each January. Tennessee's E-Verify threshold has moved in recent years and more changes are proposed. Always confirm the current number with HR before you rely on it."
        ]
      },
      {
        "t": "h",
        "x": "Minimum Wage & Tipped Wage"
      },
      {
        "t": "table",
        "head": [
          "State",
          "Minimum wage",
          "Tipped cash wage"
        ],
        "rows": [
          [
            "Texas",
            "$7.25/hr (federal)",
            "$2.13/hr — tips must bring the total to at least $7.25"
          ],
          [
            "Tennessee",
            "$7.25/hr (federal)",
            "$2.13/hr — tips must bring the total to at least $7.25"
          ],
          [
            "North Carolina",
            "$7.25/hr (federal)",
            "$2.13/hr — tips must bring the total to at least $7.25"
          ],
          [
            "Florida",
            "$15.00/hr (since Sept 30, 2026)",
            "$11.98/hr (tip credit $3.02) — tips must bring the total to at least $15.00"
          ]
        ]
      },
      {
        "t": "p",
        "x": "Overtime is the federal standard in all four states: 1.5× the regular rate for hours over 40 in a workweek. None of the four require daily overtime."
      },
      {
        "t": "h",
        "x": "Meal & Rest Breaks"
      },
      {
        "t": "p",
        "x": "Federal law (FLSA) does not require meal or rest breaks. When short breaks of 5–20 minutes are given they are paid; a bona fide meal period of 30+ minutes is unpaid. States differ, so know yours — and note that some states require a break for minors even where adults get none."
      },
      {
        "t": "table",
        "head": [
          "State",
          "Meal / rest break rule (adults)"
        ],
        "rows": [
          [
            "Tennessee",
            "A 30-minute unpaid meal/rest break is required for anyone scheduled 6 consecutive hours or more. It may NOT be scheduled during or before the first hour of the shift."
          ],
          [
            "Texas",
            "No state meal or rest break requirement — follow federal rules and IRG policy."
          ],
          [
            "North Carolina",
            "No state meal or rest break requirement for adults — follow federal rules and IRG policy."
          ],
          [
            "Florida",
            "No state meal or rest break requirement for adults — follow federal rules and IRG policy."
          ]
        ]
      },
      {
        "t": "h",
        "x": "E-Verify & the I-9"
      },
      {
        "t": "p",
        "x": "E-Verify confirms work authorization after hire. Run it only after the I-9 is complete, create the case within 3 business days of the start date, and never pre-screen a candidate before a job offer."
      },
      {
        "t": "table",
        "head": [
          "State",
          "E-Verify requirement"
        ],
        "rows": [
          [
            "Tennessee",
            "Required for private employers with 35+ employees (counted by FEIN). Smaller employers may use E-Verify or retain qualifying documents. Tennessee has active bills that may lower this — confirm with HR."
          ],
          [
            "North Carolina",
            "Required for employers with 25+ North Carolina employees. Seasonal workers employed 90 days or less in a 12-month period are exempt."
          ],
          [
            "Florida",
            "Required for private employers with 25+ employees (since July 1, 2023)."
          ],
          [
            "Texas",
            "No general mandate for private employers; required for state agencies and certain state contractors."
          ]
        ]
      },
      {
        "t": "h",
        "x": "Employing Minors"
      },
      {
        "t": "p",
        "x": "Federal law sets the floor everywhere: hazardous equipment (slicers, fryers, commercial mixers, dough machines, trash compactors) is off-limits to everyone under 18; 14–15-year-olds cannot work during school hours and have strict daily, weekly, and night-hour limits; and IRG does not employ anyone under 14. States add rules on top — apply whichever is stricter, and confirm with HR."
      },
      {
        "t": "callout",
        "title": "Keep a separate file for EVERY minor",
        "lines": [
          "Proof of age — a copy of a birth certificate, driver's license, state ID, or passport (required in all four states).",
          "The job application.",
          "Accurate daily time records.",
          "Plus any permit, certificate, or parental consent your state requires (below)."
        ]
      },
      {
        "t": "table",
        "head": [
          "State",
          "Permit / certificate",
          "Parental consent"
        ],
        "rows": [
          [
            "Tennessee",
            "No work permit required.",
            "A notarized Parental Consent Form is required ONLY to let a 16/17-year-old work past 10:00pm (to midnight, max 3 school nights Sun–Thu). Keep the original on file; valid until the end of the school year."
          ],
          [
            "North Carolina",
            "A Youth Employment Certificate (YEC) is REQUIRED for every minor under 18 BEFORE the first day — obtained through NCDOL's online portal.",
            "Built into the YEC: the parent/guardian must sign it, along with the youth and you. Keep the signed YEC on file the whole time they work and about two years after. A separate parent/principal letter is required for a 16/17-year-old working 11:00pm–5:00am on a school night."
          ],
          [
            "Texas",
            "No work permit required.",
            "Not required by state law. Keep proof of age on file."
          ],
          [
            "Florida",
            "No work permit required, but you must obtain and keep proof of age (a school-issued age certificate is one accepted form).",
            "Not required by state law (encouraged). Post the Florida child-labor notice where minors can see it."
          ]
        ]
      },
      {
        "t": "h",
        "x": "Night-hour limits for 16–17-year-olds (school nights)"
      },
      {
        "t": "table",
        "head": [
          "State",
          "16–17 on a school night"
        ],
        "rows": [
          [
            "Tennessee",
            "No work 10:00pm–6:00am before a school day — unless a notarized parental consent form is on file, then until midnight, no more than 3 school nights per week."
          ],
          [
            "North Carolina",
            "No daytime cap, but a parent/principal permission letter is required to work 11:00pm–5:00am before a school day."
          ],
          [
            "Texas",
            "No state hour restrictions for 16–17 (federal hazardous-job rules still apply)."
          ],
          [
            "Florida",
            "Recent law lets 16–17-year-olds generally work the same hours as adults — confirm the current rule with HR. 14–15-year-olds remain restricted."
          ]
        ]
      },
      {
        "t": "callout",
        "title": "Official sources",
        "lines": [
          "Use these to confirm the current rule, and lean on HR for anything you're unsure about."
        ]
      },
      {
        "t": "links",
        "x": [
          {
            "label": "U.S. DOL — YouthRules! (federal youth employment)",
            "url": "https://www.dol.gov/agencies/whd/youthrules"
          },
          {
            "label": "Tennessee — Child Labor Act",
            "url": "https://www.tn.gov/workforce/employees/labor-laws/labor-laws-redirect/child-labor.html"
          },
          {
            "label": "North Carolina — Youth Employment Certificate",
            "url": "https://www.labor.nc.gov/workplace-rights/youth-employment-rules/youth-employment-certificate"
          },
          {
            "label": "Texas — Child Labor Law (TWC)",
            "url": "https://www.twc.texas.gov/programs/wage-and-hour/texas-child-labor-law"
          },
          {
            "label": "Florida — Child Labor (DBPR)",
            "url": "https://www2.myfloridalicense.com/child-labor/faqs/"
          },
          {
            "label": "E-Verify (federal)",
            "url": "https://www.e-verify.gov/"
          }
        ]
      }
    ],
    "scenario": {
      "title": "The Eager 16-Year-Old",
      "text": "A strong 16-year-old wants more hours and offers to close on a school night and jump on the slicer during prep since you’re short-handed.",
      "prompt": "What can and can’t you do in your state — and what’s the one federal rule that applies no matter which state you’re in?",
      "model": "The one federal rule that applies no matter the state: hazardous equipment is off-limits for anyone under 18 — and a commercial slicer is squarely on that list. So regardless of my state, the 16-year-old does not go on the slicer during prep, full stop, no matter how short-handed I am. The closing-on-a-school-night question depends on the state’s hours rules for 16–17-year-olds, so I check mine before I schedule it: some of our states restrict how late minors can work on school nights, and where late hours are allowed there may be a parental-consent or notification requirement (for example, Tennessee needs a notarized parental consent form to work past 10pm; North Carolina requires a parent-signed Youth Employment Certificate on file before day one). In every state I keep proof of age, the job application, and daily time records in a separate file for that minor. The honest move here is: tell the eager teen I appreciate the hustle, explain that the slicer is a hard federal no for under-18s, and confirm the school-night hours against our state rule and HR before I put them on the schedule. When in doubt, I consult HR before deciding anything on state law."
    },
    "check": [
      {
        "q": "When state and federal labor law conflict, which applies?",
        "options": [
          "The standard more favorable to the employee",
          "Always the federal standard",
          "Always the state standard",
          "Whichever is cheaper for the business"
        ],
        "correct": 0,
        "a": "When they differ, apply whichever standard is more favorable to the employee."
      },
      {
        "q": "What’s the tipped cash-wage minimum in TX, TN, and NC?",
        "options": [
          "$2.13/hr in all three (tips must bring the total to at least the applicable minimum wage)",
          "$7.25/hr in all three",
          "$5.00/hr in all three",
          "There is no tipped minimum in these states"
        ],
        "correct": 0,
        "a": "$2.13 cash wage, with tips required to reach at least the full minimum wage."
      },
      {
        "q": "What’s the E-Verify employee threshold in Tennessee, and in NC and FL?",
        "options": [
          "Tennessee: 35 or more employees; North Carolina and Florida: 25 or more",
          "All three: 1 or more employees",
          "Tennessee: 6 or more; NC and FL: 50 or more",
          "None of these states require E-Verify"
        ],
        "correct": 0,
        "a": "TN is 35+, NC and FL are 25+ (TN has pending bills that could lower it — confirm with HR)."
      },
      {
        "q": "What equipment is off-limits for all workers under 18, in every state?",
        "options": [
          "Hazardous equipment — slicers, fryers, and mixers (a federal rule)",
          "Cash registers and POS terminals",
          "Dish machines and bus tubs",
          "Coffee and espresso machines"
        ],
        "correct": 0,
        "a": "Federal law bars under-18s from hazardous equipment like slicers, fryers, and mixers everywhere."
      },
      {
        "q": "Before deciding anything based on state law, what do you do?",
        "options": [
          "Consult HR",
          "Ask the most senior employee",
          "Search online and go with the first result",
          "Decide yourself to keep things moving"
        ],
        "correct": 0,
        "a": "State rules shift and vary — confirm with HR before you act on them."
      },
      {
        "q": "In Tennessee, when is a meal/rest break required, and when can it NOT be scheduled?",
        "options": [
          "A 30-minute unpaid break is required for anyone scheduled 6 consecutive hours or more, and it can’t be during or before the first hour of the shift",
          "A 60-minute break after 4 hours, scheduled only at the start",
          "No break is ever required in Tennessee",
          "A 15-minute break every 2 hours, any time"
        ],
        "correct": 0,
        "a": "TN: 30-minute unpaid break at 6+ consecutive hours, not in or before the first hour (confirm the current rule with HR)."
      },
      {
        "q": "For a 16-year-old, what must you keep on file in every state — and which state needs a certificate before day one?",
        "options": [
          "Keep proof of age, the job application, and daily time records in a separate file; North Carolina requires a parent-signed Youth Employment Certificate before day one",
          "Nothing special is required in any state",
          "Only a copy of their report card, in all states",
          "A doctor’s note, required identically in all four states"
        ],
        "correct": 0,
        "a": "Every state: proof of age, application, and daily time records in a separate file. NC requires a Youth Employment Certificate before day one; TN needs notarized parental consent only to work past 10pm; TX/FL need no permit (FL still requires proof of age). Confirm with HR."
      }
    ],
    "field": [
      "Correctly answer state-specific scenarios for your operating state, with proper HR-escalation flags."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Knows own-state wage, OT, E-Verify, minor rules",
      "Applies “most favorable to the employee”",
      "Defaults to HR before acting on state law"
    ]
  },
  {
    "id": "8.18",
    "level": 4,
    "type": "self",
    "title": "HR Financial Awareness",
    "subtitle": "Every people decision has a dollar impact",
    "audience": "GMs / Directors of Operations",
    "time": "~40 min",
    "why": "At the DO level, HR stops being “soft” and becomes a line on the P&L. Every hire, every turnover event, every benefits election, and every payroll error shows up in the numbers. Leaders who understand HR finance make sharper decisions, defend culture investments with real math, and protect margin across a whole market. This module gives you the models and the metrics to do that.",
    "objectives": [
      "Estimate the true cost of a turnover event using the IRG model.",
      "Read the core HR financial metrics and act on them.",
      "Pull the highest-ROI HR levers at the market level.",
      "Make the financial case for retention and culture with real numbers."
    ],
    "content": [
      {
        "t": "h",
        "x": "Turnover is a bigger number than it looks"
      },
      {
        "t": "p",
        "x": "Most managers think a departure costs a job posting and a little training time. The real number is several multiples of that once you count coverage overtime, lost productivity during the gap, the ramp-up before a new hire is fully productive, and the administrative cost of separating and replacing someone."
      },
      {
        "t": "table",
        "head": [
          "Cost category",
          "What it includes",
          "Estimated cost"
        ],
        "rows": [
          [
            "Separation",
            "Final pay processing, exit, benefits handling, unemployment.",
            "$500 – $1,500"
          ],
          [
            "Vacancy",
            "Lost productivity, coverage overtime, manager time filling gaps.",
            "$800 – $2,500 per open week"
          ],
          [
            "Recruiting",
            "Posting, interview time, background checks.",
            "$300 – $1,000"
          ],
          [
            "Onboarding & training",
            "Orientation hours, trainer labor, reduced output during ramp.",
            "$1,500 – $3,500"
          ],
          [
            "Total — hourly team member",
            "All categories combined.",
            "$3,100 – $8,500 per event"
          ],
          [
            "Total — manager-level role",
            "Higher salary, longer ramp, bigger team disruption.",
            "$15,000 – $35,000 per event"
          ]
        ]
      },
      {
        "t": "h",
        "x": "Worked example: three “cheap” departures"
      },
      {
        "t": "callout",
        "title": "Run the math out loud",
        "lines": [
          "Three hourly team members leave in a quarter. At the low end: 3 × $3,100 = $9,300. At the high end: 3 × $8,500 = $25,500.",
          "A full year of recognition programs, a better scheduling tool, and small retention incentives for one location rarely costs that much.",
          "So “they’re easy to replace” is almost always the more expensive choice — it just hides the cost across overtime and lost output instead of a single line item."
        ]
      },
      {
        "t": "h",
        "x": "The metrics a DO watches"
      },
      {
        "t": "table",
        "head": [
          "Metric",
          "What it tells you",
          "What you do with it"
        ],
        "rows": [
          [
            "Headcount vs. forecast",
            "Whether a location is under- or over-staffed against budget.",
            "Recruiting should run about 60 days ahead of need, so gaps never hit service."
          ],
          [
            "Fully loaded labor cost",
            "The real cost per hour after employer taxes.",
            "A $15/hr employee costs roughly $18–$19/hr loaded (FICA, FUTA, SUTA, state). Build headcount models on the loaded number."
          ],
          [
            "Turnover cost vs. retention spend",
            "Whether you’re over-spending on churn vs. keeping people.",
            "Compare the cost of turnover to the (much smaller) cost of recognition, scheduling, and culture programs."
          ],
          [
            "Preventable claims",
            "Workers’ comp and unemployment claims that good process would have avoided.",
            "Preventable comp claims cost 3–5× their medical value; poorly documented terminations drive avoidable unemployment claims."
          ]
        ]
      },
      {
        "t": "h",
        "x": "Why the loaded rate matters"
      },
      {
        "t": "p",
        "x": "The wage on the schedule is not what the person costs. On top of base pay you carry the employer share of payroll taxes (Social Security and Medicare / FICA, plus federal and state unemployment / FUTA and SUTA), and depending on the role, benefits, paid time off, and workers’ comp premiums. That’s why a $15/hr wage lands around $18–$19/hr loaded. Every staffing and scheduling decision — overtime, over-hiring, an extra body “just in case” — should be costed on the loaded number, not the wage."
      },
      {
        "t": "h",
        "x": "The highest-ROI levers"
      },
      {
        "t": "ul",
        "x": [
          "Retention is the single highest-return HR investment you have — every 10% cut in turnover saves thousands per location per quarter.",
          "Right-size headcount by daypart; over-hiring quietly adds benefits and training cost with no service gain.",
          "Documentation discipline (8.8, 8.13) turns avoidable unemployment and comp costs into non-events.",
          "Recruiting ahead of need avoids the most expensive labor there is: panic coverage overtime."
        ]
      },
      {
        "t": "h",
        "x": "Making the case to leadership"
      },
      {
        "t": "ol",
        "x": [
          "Lead with the number, not the feeling: “Turnover cost my six locations about $X last quarter.”",
          "Tie the fix to that number: “This program costs a fraction of that and targets the biggest driver.”",
          "Show the metric you’ll move (turnover %, preventable claims, overtime hours) and when you’ll report back.",
          "Make it a decision, not a wish: a dollar figure and a measurable target is what gets funded."
        ]
      },
      {
        "t": "p",
        "x": "“We should invest in recognition and better scheduling” is a wish. “A 10% turnover reduction across my six locations saves roughly $X a quarter, which more than pays for these programs” is a decision."
      }
    ],
    "scenario": {
      "title": "The “Cheap” Turnover",
      "text": "A GM shrugs off losing three hourly team members in a quarter — “they’re easy to replace.” You want to show them what it actually cost.",
      "prompt": "Using the IRG model, estimate the low-end and high-end cost of those three events. Then name one retention move that would cost less than the low-end figure — and make the one-sentence case for it.",
      "model": "Using the IRG model, one hourly turnover event runs about $3,100 to $8,500 once you count separation, vacancy/coverage overtime, recruiting, and onboarding ramp. Three events is therefore roughly $9,300 at the low end and $25,500 at the high end for the quarter — not the near-zero the GM is imagining, because the cost hides in overtime and lost output instead of one invoice. A retention move that costs well under the $9,300 low end: a structured weekly recognition habit plus first-pick scheduling for reliable performers, or a small quarterly retention incentive — a few hundred dollars per location, not thousands. The one-sentence case: “If a consistent recognition and scheduling program keeps even one of these three people, it’s already paid for itself several times over — and it targets the exact reason hourly staff walk: feeling invisible and jerked around on hours.”"
    },
    "check": [
      {
        "q": "Why is a turnover event much more expensive than most managers assume?",
        "options": [
          "It includes coverage overtime, lost productivity, new-hire ramp, and separation/replacement admin — not just a job posting",
          "Final paychecks are legally required to be doubled",
          "The departing employee keeps getting paid for a year",
          "Recruiting agencies charge a flat $20,000 fee"
        ],
        "correct": 0,
        "a": "The real cost is several multiples of the obvious ones, spread across overtime, lost output, ramp time, and admin."
      },
      {
        "q": "What’s the estimated cost range for one hourly turnover versus one manager-level turnover?",
        "options": [
          "Hourly $3,100–$8,500; manager-level $15,000–$35,000",
          "Hourly $200–$400; manager-level $1,000–$2,000",
          "They cost roughly the same",
          "Hourly $50,000; manager-level $5,000"
        ],
        "correct": 0,
        "a": "Manager-level turnover costs far more because of higher pay, longer ramp, and bigger team disruption."
      },
      {
        "q": "Roughly what does a $15/hr employee cost fully loaded, and why?",
        "options": [
          "About $18–$19/hr, because of employer-side payroll taxes (FICA, FUTA, SUTA, state)",
          "Exactly $15/hr — the wage is the full cost",
          "About $30/hr, due to mandatory bonuses",
          "Less than $15/hr after tax credits"
        ],
        "correct": 0,
        "a": "The loaded rate adds the employer’s payroll-tax share (and often benefits/comp) on top of the wage — model staffing on the loaded number."
      },
      {
        "q": "Why is retention called the highest-ROI HR investment?",
        "options": [
          "Every ~10% reduction in turnover saves thousands per location per quarter",
          "It’s the only HR activity that’s legally required",
          "It eliminates the need to recruit ever again",
          "It has no cost at all"
        ],
        "correct": 0,
        "a": "Because turnover is so expensive, even modest retention gains return far more than the programs that produce them."
      },
      {
        "q": "What turns an HR ask into a decision leadership will fund?",
        "options": [
          "A dollar figure tied to a measurable target you’ll report back on",
          "A strong personal belief that culture matters",
          "Pointing out that competitors do it",
          "Asking for the budget without naming a metric"
        ],
        "correct": 0,
        "a": "“A 10% turnover cut saves ~$X a quarter, which pays for this” is a decision; “we should invest in culture” is a wish."
      }
    ],
    "field": [
      "Deliver a 15-minute Market HR Financial Review to your DO: turnover events and estimated cost by location, headcount vs. budget, any preventable claims, and one funded retention initiative with projected impact."
    ],
    "signoff": [
      "Part 1 + knowledge check",
      "Estimates turnover cost with the model",
      "Reads the core HR metrics",
      "Makes a numbers-based case for retention",
      "Delivered the Market HR Financial Review"
    ]
  }
];
if(typeof module!=="undefined"){module.exports={MODULES,LEVELS,CERTS};}
