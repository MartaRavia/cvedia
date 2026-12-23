const AUTOMATIONS_TEXT = `
# Lead routing | Every new lead gets an owner and a deadline | 0,3
- Lead arrives: web form, event list or partner referral
- AUTO: Make.com creates the person and organization in Pipedrive
- AUTO: Contact enrichment fills in missing details (see next automation)
- AUTO: Score the lead: fit (who they are) plus interest (what they did)
- AUTO: Assign an owner. Partner leads are checked against registered deals first
- AUTO: Create a follow-up task and a reminder if it is not touched in time
- HUMAN: Sales accepts or rejects the lead and picks a rejection reason
- AUTO: Rejection reasons are collected and reviewed monthly to improve scoring
> Goal: nobody waits days for a first touch, and everyone knows who owns a lead.

# Contact enrichment | Fill in missing details about a lead automatically | 0,3,4
- New lead or contact appears in Pipedrive
- AUTO: Clay looks up company size, industry, country and job role
- AUTO: If something is still missing, Apollo is asked for the email, title or phone
- AUTO: Label the lead: partner type (integrator, distributor, VMS) and vertical
- AUTO: Write the results back to Pipedrive
- HUMAN: Check the records the tool is unsure about
> Plain meaning: try one data source, and if it has no answer, try the next. This is what people call an enrichment waterfall. Consent and GDPR rules are checked before any outreach.

# Intent-signal outreach | Reach the right accounts when something changes for them | 3
- Every week, Clay scans target accounts for signals: new projects, hiring, tenders, news, technology changes
- AUTO: Score the accounts by how strong the signals are
- AI: Write a short card per account: what happened, why it matters, suggested angle
- HUMAN: Review the cards and edit the message
- AUTO: Send through the email tool, or create a LinkedIn task
- AUTO: Log replies in Pipedrive
> AI drafts and prioritises. Nothing is sent without my approval.

# Sales meeting insights to posts | Turn conversations into content | 5,7
- Record sales or customer calls (with consent) and get a transcript
- AI: Pull out pain points, objections, competitors mentioned and the customer's own words
- AUTO: Save them in an insight library tagged by ICP
- HUMAN: Choose two or three ideas a week
- AI: Draft LinkedIn posts or case-study outlines
- HUMAN: Edit and publish
> Customer names and sensitive details are removed before anything goes public.

# Content creation | One source becomes several assets | 2,5
- HUMAN: Write a short brief: audience, goal, key message
- AI: Draft using the message library and brand voice
- HUMAN: Fact-check against product documents, then an engineer reviews
- AI: Create versions: spec sheet, LinkedIn post, partner email, carousel
- HUMAN: Final design and approval
- AUTO: Make.com logs the asset and notifies sales and partners
> AI supports production. A person is responsible for everything published.

# Partner onboarding and deal registration | Keep partners enabled and deals visible | 1
- New partner is added in Pipedrive
- AUTO: Send the onboarding sequence and the kit for their tier
- Partner registers a deal through a form
- AUTO: Create the deal in Pipedrive and alert the owner
- AUTO: Send status updates back to the partner
- HUMAN: Quarterly review call with top partners

# Event follow-up | Turn event contacts into conversations | 4
- Collect badge scans, meeting notes and webinar registrants
- AUTO: Remove duplicates, enrich the contacts and tag them by event
- AUTO: Segment by ICP
- AUTO: Send a same-week email and create a task for the owner
- AUTO: Start a 30-day nurture sequence
- HUMAN: Debrief: lead quality, cost per qualified lead, lessons

# Competitive digest | A weekly note for sales and product | 6
- AUTO: Make.com checks competitor websites, press releases and release notes
- AI: Summarise what changed and why it may matter
- HUMAN: Edit and add context
- AUTO: Send to the sales and product channel
- HUMAN: Update the battle card if needed
`;
