// WEEKLY RHYTHM. WEEK block = ["time","activity","deep|team|(empty)","motion numbers"]. PRI = weekly priorities. WS = monthly workshop topics.
// Edit the text between quotes. Keep commas and brackets as they are.
const WEEK=[
{d:"Monday",t:"Plan + lead ops",b:[["09:00","Weekly planning, dashboard, SLA check","","0,3"],["10:00","Deep work: playbook, routing, automations","deep","0,3"],["14:00","Sales follow-up: rejected leads, routing fixes","","3"]]},
{d:"Tuesday",t:"Team + partners",b:[["10:00-11:30","Team meeting + workshop (1.5 h)","team","0"],["13:00","Partner calls, deal registration","","1"],["15:00","Partner kit work","deep","1"]]},
{d:"Wednesday",t:"Content day",b:[["09:00","Deep work: drafts with AI, case studies, spec sheets","deep","2,5"],["13:00","Engineer fact-check slot, edits, publish","","2"],["15:30","Schedule posts and emails","","5"]]},
{d:"Thursday",t:"Listening + events",b:[["09:30","Customer / partner interviews, call review","","7"],["11:30","Insights to library and post ideas","","7,5"],["14:00","Event or campaign block (alternates)","deep","4,3"]]},
{d:"Friday",t:"Intel + review",b:[["09:30","Competitive digest, battle card update","","6"],["11:00","Reporting and retro: what worked","","0,3"],["13:30","Plan next week, set 3 priorities","","0"]]}];
const PRI=[["Priority 1","One flagship deliverable for the month (e.g., ICP one-pagers, partner kit, playbook)"],["Priority 2","One running system (lead routing, digest, nurture) kept healthy"],["Priority 3","One learning goal (interviews done, objections captured)"]];
const WS=[["Month 1","Good lead definition, partner and lead audit findings"],["Month 2","ICPs, segments, value proposition and messaging"],["Month 3","Lifecycle stages, scoring, routing, SLAs"],["Month 4","Partner kits and platform positioning (Milestone, Nx, Genetec)"],["Month 5","Automation review: what works, what to stop"],["Month 6","Results, learning, next-half roadmap"]];
