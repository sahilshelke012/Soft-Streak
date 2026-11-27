export type PageGroup = 'Product' | 'Solutions' | 'Learn';
export interface PageSection {
  title: string;
  points: string[];
}
export interface PublicPage {
  path: string;
  title: string;
  description: string;
  group: PageGroup;
  category: string;
  sections: PageSection[];
  related: string[];
  note?: string;
  faq?: [question: string, answer: string][];
  preview?: 'deals' | 'leads' | 'emails';
  request?: string;
  directory?: boolean;
}

export const siteOrigin = 'https://softstreak.com';
export const slugify = (name: string) => name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/-$/,'');
const section = (title: string, ...points: string[]): PageSection => ({ title, points });

function feature(title: string, category: string, description: string, capabilities: string[], workflow: string[], benefit: string, useCase: string, faq: [string, string], related: string[], preview?: PublicPage['preview']): PublicPage {
  return {
    path: '/product/' + slugify(title), title, description, group: 'Product', category, related, preview,
    sections: [
      section('What it does', description),
      section('Key capabilities', ...capabilities),
      section('How it works', ...workflow),
      section('Business benefits and use cases', benefit, useCase),
    ],
    faq: [faq, ['Can I see this in a demo?', 'Yes. Request a walkthrough and describe the workflow you want to review. The demo can help establish which options are available for your setup.']],
  };
}

const crm = 'Core CRM';
const email = 'Email Tools';
const features = [
  feature('Pipelines', crm, 'Give your sales team a shared view of qualified deals, proposals in progress, and business that is ready to close.',
    ['A visual Kanban board groups deals by stage.', 'Stage totals help teams review where deal value is concentrated.'],
    ['Define stages that match your sales process.', 'Move each opportunity when its next milestone is reached.', 'Review stalled opportunities and agree on an owner and next action.'],
    'A shared board makes it easier to spot deals waiting for a decision.', 'Use separate qualification criteria for inbound enquiries and outbound prospects.',
    ['Which stages should we start with?', 'Start with the milestones your team can verify. Qualified, Proposal, and Closing are shown in the interactive preview.'],
    ['/product/contacts', '/product/task-management'], 'deals'),
  feature('AI', crm, 'Explore AI-assisted summarization, email drafting, and sales workflow review within Softstreak.',
    ['Use conversation summaries to brief a colleague on a longer thread.', 'Review draft follow-ups before sending them.'],
    ['Choose a representative thread with sensitive information removed.', 'Identify the context an assistant should use and the output you need.', 'Have an owner review the result for accuracy and tone.'],
    'A review step lets teams save drafting time while keeping decisions accountable.', 'Try drafting a recap of a discovery call that includes next steps and open questions.',
    ['Which AI providers are available?', 'Ask the demo team to confirm supported providers, account requirements, and data handling for your deployment.'],
    ['/product/automation', '/integrations/chatgpt']),
  feature('Contacts', crm, 'Use a shared contact database to give sales and support teams the same account context.',
    ['Keep contact details and conversation history together.', 'Use a shared record when a teammate takes over a conversation.'],
    ['Define which contact fields your team needs.', 'Review duplicates before bringing in a contact list.', 'Attach relevant interactions and assign a contact owner.'],
    'Shared records reduce the time it takes to reconstruct customer history.', 'Use the contact view when an account moves from sales to onboarding.',
    ['What contact information should we keep?', 'Start with the fields needed for follow-up, such as company, role, owner, and last contact. Review what personal data your team needs to retain.'],
    ['/product/pipelines', '/product/email-sharing'], 'leads'),
  feature('Task Management', crm, 'Make follow-up work visible with assigned tasks, reminders, and due dates tied to sales activity.',
    ['Assign clear owners for next actions.', 'Use due dates and reminders for follow-ups.'],
    ['Turn a sales commitment into a specific task.', 'Assign one owner and set a due date.', 'Review overdue tasks in your regular pipeline meeting.'],
    'A named owner reduces missed handoffs.', 'Set a reminder after a demo so the account owner follows up with the agreed materials.',
    ['How do tasks differ from pipeline stages?', 'A stage describes where the deal stands. A task describes what someone needs to do next.'],
    ['/product/pipelines', '/product/automation']),
  feature('Automation', crm, 'Use workflow rules to handle routine CRM updates, ownership changes, and notifications.',
    ['Define a trigger such as a meaningful change in deal status.', 'Assign owners or notify teammates for qualifying records.'],
    ['Start with a high-volume manual step.', 'Define the trigger, action, and exceptions.', 'Test with sample records and review who owns failed or unexpected cases.'],
    'Repeatable rules help keep handoffs consistent as volume grows.', 'Notify a coordinator when a proposal moves to review.',
    ['What should stay manual?', 'Keep pricing exceptions, sensitive messages, and unusual approvals with a named reviewer.'],
    ['/product/task-management', '/product/ai']),
  feature('Email Tracking', email, 'Review email engagement signals alongside follow-up work in the CRM.',
    ['The product preview shows example open and link activity.', 'Use those signals alongside replies and other contact history.'],
    ['Identify the outreach you want to review.', 'Check available signals for the relevant conversation.', 'Choose a follow-up based on the full account context.'],
    'An activity view gives reps more context when planning a follow-up.', 'Use a click as one clue when reviewing interest in emailed demo materials.',
    ['Does an open prove that someone read the email?', 'No. Privacy settings, image loading, and automated scanning can make engagement signals incomplete.'],
    ['/product/contacts', '/product/email-sharing'], 'emails'),
  feature('Email Sharing', email, 'Give teammates enough conversation context to collaborate on a customer reply or account handoff.',
    ['The existing feature catalog describes sharing an internal link to a conversation.', 'Agree on which teammates need access before sharing.'],
    ['Find the thread that contains the decision or question.', 'Share it with the colleague responsible for the next action.', 'State what you need them to review.'],
    'A shared reference can reduce repeated forwarding and conflicting replies.', 'Give a support lead the context behind an escalation.',
    ['Who can open a shared thread?', 'Confirm permission behavior and supported mailbox setup during a demo before sharing sensitive material.'],
    ['/product/contacts', '/product/thread-splitter']),
  feature('Mail Merge', email, 'Prepare consistent outreach while personalizing messages with contact fields.',
    ['Use reusable message content and dynamic placeholders.', 'Preview field substitutions before initiating an outreach batch.'],
    ['Build a recipient list with a clear reason for contact.', 'Choose the fields needed for personalization.', 'Review sample messages for missing values and check sending requirements.'],
    'A common message structure reduces repetitive preparation for relevant outreach.', 'Personalize follow-up invitations for prospects from a single event.',
    ['What if a contact field is missing?', 'Review incomplete rows before sending and confirm fallback behavior in your actual mailbox setup.'],
    ['/product/snippets', '/product/email-tracking']),
  feature('Snippets', email, 'Keep common replies and sales talking points ready to reuse while leaving room for a personal response.',
    ['Save frequently used replies as reusable text.', 'Review wording before sharing a snippet across a team.'],
    ['Identify questions the team answers regularly.', 'Write and approve a concise response for each.', 'Personalize context and next steps when inserting the response.'],
    'Current, shared wording can reduce drafting time.', 'Create a snippet for explaining what information to bring to a product demo.',
    ['When should a reply be written from scratch?', 'Use a custom response for exceptions, complaints, or situations where a saved answer could be misleading.'],
    ['/product/mail-merge', '/solutions/support']),
  feature('Thread Splitter', email, 'Separate changing conversation topics so different deals or requests can be followed independently.',
    ['The product catalog describes splitting a conversation into distinct pipeline records.', 'Keep relevant context with the new topic when planning a handoff.'],
    ['Find the point where the conversation changes subject.', 'Choose which record should own each topic.', 'Review both records so commitments are assigned clearly.'],
    'Separating topics keeps unrelated requests from blocking each other.', 'Track a renewal separately from a new department enquiry in the same email chain.',
    ['When is splitting useful?', 'Split a topic when it has a separate decision, owner, or deadline worth tracking.'],
    ['/product/pipelines', '/product/email-sharing']),
];

function integration(title: string, description: string, useCases: string[], checks: string[], related: string[]): PublicPage {
  return {
    path: '/integrations/' + slugify(title), title, description, group: 'Product', category: 'Integrations', related,
    note: 'Confirm connection availability, supported plans, and setup requirements with Softstreak for your deployment.',
    sections: [
      section('What to explore', ...useCases),
      section('How to plan a trial', ...checks),
      section('What a successful trial should show', 'Use a small, approved sample. Check whether the workflow reduces handoffs and preserves the right access controls before rolling it out.'),
    ],
    faq: [['Can I connect this from this page?', 'This page provides planning guidance. Request a demo to confirm availability, ownership, and deployment-specific setup.']],
  };
}

const integrations = [
  integration('Google Workspace', 'Assess how a Google Workspace mailbox and shared CRM activity could fit into the same sales workflow.', ['Review a sales inbox scenario where teammates need conversation history.', 'Decide whether each rep uses an individual mailbox or a shared address.'], ['Ask your Workspace administrator about approval for mailbox access.', 'Confirm which Gmail or calendar actions the deployment supports.'], ['/product/email-tracking', '/product/email-sharing']),
  integration('ChatGPT', 'Plan a supervised pilot for AI-assisted customer summaries and sales email drafting.', ['Draft a demo follow-up from approved notes.', 'Summarize a sample sales conversation for a handoff.'], ['Use fictional or redacted input for evaluation.', 'Confirm the provider configuration, retention policy, and reviewer before connecting customer data.'], ['/product/ai', '/product/snippets']),
  integration('Claude', 'Evaluate whether Claude fits a proposed workflow for reviewing longer customer conversations.', ['Compare summaries of lengthy requirement notes for completeness.', 'Check whether suggested next steps match the source conversation.'], ['Define a test set with known expected findings.', 'Review account requirements and data-handling expectations with the Softstreak team.'], ['/product/ai', '/product/contacts']),
  integration('MCP', 'Scope a Model Context Protocol evaluation for controlled access to CRM information from an approved AI tool.', ['Identify a narrow read-only use case, such as looking up deal status.', 'Specify which data and tools the assistant should be allowed to access.'], ['Confirm whether a supported server and authentication model are available.', 'Decide who can review access and revoke it during evaluation.'], ['/learn/api-documentation', '/product/automation']),
  integration('LinkedIn', 'Plan how useful business contact context could move from prospect research into a shared CRM record.', ['Agree on the account and role details your outreach team needs.', 'Track sources so reps can review context before a follow-up.'], ['Confirm supported access methods and platform terms.', 'Test how duplicate contacts and incomplete enrichment would be handled.'], ['/product/contacts', '/solutions/sales']),
  integration('Allo', 'Review how a phone or messaging workflow involving Allo could fit into CRM follow-up.', ['Map who responds after a missed enquiry.', 'Decide which communications need a corresponding CRM record.'], ['Confirm the exact Allo service and whether its connection is available.', 'Test one case in which a contact changes channels during a conversation.'], ['/product/contacts', '/solutions/support']),
  integration('Slack', 'Design a focused approach to notifying teammates about relevant deal or task changes in Slack.', ['Choose one high-value alert, such as a proposal waiting for review.', 'Pick an owner and a channel where the team can act on it.'], ['Confirm whether the deployment supports Slack notifications and which permissions are required.', 'Test that messages reach the right people without exposing unnecessary deal details.'], ['/product/automation', '/product/task-management']),
];

function solution(title: string, category: string, description: string, challenges: string[], workflow: string[], outcome: string, help: string, related: string[]): PublicPage {
  return {
    path: '/solutions/' + slugify(title), title, description, group: 'Solutions', category, related,
    sections: [
      section('Common challenges', ...challenges),
      section('How Softstreak can help', help),
      section('Example workflow', ...workflow),
      section('What improves', outcome),
    ],
  };
}

const industry = 'Industries';
const team = 'Teams';
const solutions = [
  solution('Small Business', industry, 'Give a small team one place to review new enquiries, active work, and customer follow-ups.', ['Customer details scattered across inboxes and sheets.', 'Owners are unclear when one person handles several roles.'], ['Log the enquiry with its source.', 'Assign the owner and next action.', 'Review outstanding follow-ups together each week.'], 'The team can see what needs attention without rebuilding a separate report.', 'Keep customer details in shared Contacts and put each callback on a dated task, so another team member can pick it up when needed.', ['/product/contacts', '/product/task-management']),
  solution('Startups', industry, 'Give an early commercial team a lightweight sales process it can refine as the customer base grows.', ['Founders and early hires may use different qualification criteria.', 'Prospect feedback needs a clear path back to the product team.'], ['Track leads by segment.', 'Record why each deal advanced or stalled.', 'Bring recurring objections to the product review.'], 'A consistent history helps the team improve its sales process as it learns.', 'Use Pipelines to compare how deals progress by segment. Pair the deal history with a feedback workflow for the product team.', ['/product/pipelines', '/solutions/product-development']),
  solution('Venture Capital', industry, 'Organize incoming pitches and give investment reviewers a clearer deal-flow handoff.', ['Founder introductions arrive through different channels.', 'Review decisions and diligence owners can be hard to trace.'], ['Log the company and introducer.', 'Use stages for screening, review, and diligence.', 'Assign follow-ups after the investment discussion.'], 'Deal reviewers can reconstruct why an opportunity moved forward.', 'Use a pipeline to see which companies are waiting on review. Share the relevant email context with the person handling the next diligence step.', ['/product/pipelines', '/product/email-sharing']),
  solution('Influencer Marketing', industry, 'Track creator outreach, campaign commitments, and deliverable follow-ups in one workflow.', ['Multiple campaign threads compete for attention.', 'Deliverable approvals can fall between internal and external teams.'], ['Record creator profiles and campaign fit.', 'Track briefing, approval, and publication.', 'Assign a review task before each due date.'], 'The team can see which campaign obligations are still open.', 'Keep creator details in shared Contacts and give each briefing or approval a named task owner.', ['/product/contacts', '/product/task-management']),
  solution('Real Estate', industry, 'Track property enquiries, viewings, and buyer or tenant follow-ups from a shared pipeline.', ['Buyer preferences are easy to lose as viewings accumulate.', 'Changes in agent ownership can interrupt follow-up.'], ['Log requirements and contact details.', 'Create a task for the next viewing.', 'Review objections and outstanding offers at handoff.'], 'Agents have a shared view of the next action for each enquiry.', 'Use Contacts to maintain preferences and a pipeline to distinguish new enquiries, scheduled viewings, and pending offers.', ['/product/pipelines', '/product/contacts']),
  solution('Travel Agencies', industry, 'Organize itinerary requests, quote revisions, and booking follow-ups around each traveller or group.', ['Budget and travel dates can change several times.', 'Quote revisions may be split between email and messaging.'], ['Capture dates, party size, and budget.', 'Track quote status in the pipeline.', 'Assign a reminder to check pending decisions.'], 'Agents can follow up with the latest context and fewer repeated questions.', 'Use Pipelines to see which quotes need a follow-up. Keep standard requests for dates and party details as reusable snippets.', ['/product/pipelines', '/product/snippets']),
  solution('Business Funding', industry, 'Track funding enquiries and coordinate application handoffs without spreading applicant status across spreadsheets.', ['Requirements vary by funding option.', 'Document requests can stall when ownership is unclear.'], ['Record applicant needs and the proposed funding path.', 'Assign a follow-up for missing information without storing sensitive records in notes.', 'Review where decisions or handoffs are pending.'], 'Staff can follow application status while keeping sensitive documents in approved systems.', 'Use pipeline stages for progress and assigned tasks for outstanding application steps. Keep supporting records in your approved document system.', ['/product/task-management', '/product/pipelines']),
  solution('Sales', team, 'Give sales teams a repeatable workflow from early qualification through proposal and handoff.', ['Opportunities can stall without a next action.', 'Managers need a common definition of stage progress.'], ['Agree on qualification and proposal exit criteria.', 'Set the next task on each active deal.', 'Review proposals with no scheduled follow-up.'], 'Pipeline meetings can focus on decisions and blockers.', 'Use the deal board to review milestones and email activity as one input when choosing a follow-up.', ['/product/pipelines', '/product/email-tracking']),
  solution('Support', team, 'Give support teammates the context needed to respond consistently and follow through on escalations.', ['More than one person can reply to the same request.', 'Escalations lose context when passed between teams.'], ['Record the issue and urgency.', 'Assign a single reply owner.', 'Share decisive context and track the escalation deadline.'], 'Customers are less likely to repeat information during a handoff.', 'Share the email thread behind an escalation and use a snippet for routine answers that still need a personal check.', ['/product/email-sharing', '/product/snippets']),
  solution('Hiring', team, 'Organize candidate communication and keep interview handoffs visible.', ['Candidate feedback can arrive after decisions are due.', 'Interview coordination crosses several calendars and inboxes.'], ['Define stages from screening to decision.', 'Assign interview and feedback tasks.', 'Review outstanding steps before contacting the candidate.'], 'Recruiters can see what is needed to move each candidate forward.', 'Plan a candidate pipeline and assign tasks for feedback or scheduling. Confirm appropriate access before entering candidate information.', ['/product/pipelines', '/product/task-management']),
  solution('Product Development', team, 'Bring repeatable customer feedback from sales and support into product planning.', ['Feedback can be separated from the context that makes it actionable.', 'Multiple requests may describe the same underlying problem.'], ['Record the use case and its source.', 'Group recurring problems for product review.', 'Assign an owner to validate the request with customers.'], 'Reviewers can see the evidence and ownership behind a proposed change.', 'Share the source conversation when routing a request, and use the account record to find customers who can validate the problem.', ['/product/contacts', '/product/email-sharing']),
  solution('Business Development', team, 'Track prospective partners from introduction through agreement and joint activity.', ['Partner opportunities may span multiple account owners.', 'Action items after exploratory calls are easy to lose.'], ['Log the partner and shared opportunity.', 'Document each side’s next step.', 'Review progress and handoff requirements before activation.'], 'Partnership owners can see where a commitment still needs follow-through.', 'Keep partner contacts in a single shared record and use a pipeline to track what has been discussed, proposed, or agreed.', ['/product/contacts', '/product/pipelines']),
  solution('Creator Partnerships', team, 'Track repeat creator relationships, collaboration proposals, and commitments.', ['Several teammates may contact the same creator.', 'Prior collaboration history may be split across different campaigns.'], ['Maintain one contact record per creator.', 'Log proposal and approval steps.', 'Assign follow-ups for upcoming content or renewals.'], 'Partner managers can bring relationship history into each new collaboration.', 'When a creator works across campaigns, connect follow-up tasks to one contact history to keep the relationship consistent.', ['/product/contacts', '/product/task-management']),
  solution('Fundraising', team, 'Plan investor outreach and keep meeting follow-ups and diligence milestones in view.', ['Investors receive different updates as rounds progress.', 'Founders need to know which introductions still require a response.'], ['Group investor contacts by fit and stage.', 'Assign follow-ups after meetings.', 'Track diligence questions in the approved workspace.'], 'The founding team can review outstanding decisions and owners without relying on one inbox.', 'Track investor stages in a pipeline and give authorized teammates access to relevant email context before a meeting.', ['/product/pipelines', '/product/email-sharing']),
];

function learn(slug: string, title: string, category: string, description: string, sections: PageSection[], related: string[], options: Partial<Pick<PublicPage, 'note' | 'request' | 'directory'>> = {}): PublicPage {
  return { path: '/learn/' + slug, title, description, group: 'Learn', category, sections, related, ...options };
}

const learning = [
  learn('university', 'SoftStreak University', 'Training & Setup', 'Build a self-paced learning plan for your first Softstreak CRM rollout.', [
    section('Start with shared records', 'Learn what information belongs on a contact and how to agree on ownership.', 'Practice by turning a sample enquiry into a contact and a dated follow-up.'),
    section('Move from leads to deals', 'Use the pipeline playbook to define stage exit criteria. Then review three sample opportunities with your team.'),
    section('Make the workflow repeatable', 'Identify one task for automation and one customer reply for a shared snippet. Keep a human review step for exceptions.'),
  ], ['/product/contacts', '/learn/smb-crm-playbook', '/product/automation'], { note: 'The learning path below uses written materials. A video course catalog and enrollment are not published.' }),
  learn('live-classes', 'Live Classes', 'Training & Setup', 'Ask about a live Softstreak walkthrough for your team and prepare a workflow to review together.', [
    section('Suggested class topics', 'CRM essentials: define stages, review contact history, and assign follow-ups.', 'WhatsApp operations: design queue ownership and escalation for a shared inbox.'),
    section('Before the session', 'List the roles that will attend and send a sample workflow without customer data.', 'Include your preferred time zone and the questions you want answered.'),
    section('Request a place', 'Use the enquiry form to share your topic and availability. The team can confirm whether a suitable session is available.'),
  ], ['/learn/whatsapp-automation', '/learn/university'], { note: 'Class dates, instructors, and seat availability are not published. An enquiry does not confirm a reservation.', request: 'Request a live class' }),
  learn('custom-crm-setup', 'Hands-on Custom CRM Setup', 'Training & Setup', 'Prepare a CRM setup session around your actual stages, contact fields, and approval handoffs.', [
    section('Map the current process', 'Bring a list of the steps your team follows today, along with the owners and tools at each handoff.', 'Identify what qualifies a lead and where deals commonly stall.'),
    section('Design a small pilot', 'Select the stages, minimum contact fields, roles, and alerts for one workflow.', 'Test that workflow with fictional or redacted records before planning an import.'),
    section('Review and roll out', 'Check the pilot with sales and operations, then agree on training, rollout order, and responsibility for changes.'),
  ], ['/learn/onboarding-session', '/product/pipelines', '/product/automation'], { request: 'Request a setup consultation' }),
  learn('knowledge-base', 'Knowledge Base', 'Resources & Docs', 'Find practical answers for setting up CRM stages, contact ownership, and automation reviews.', [
    section('Getting started', 'Choose a small number of stages with clear exit criteria. If several people edit one deal, nominate a single owner for the next action.'),
    section('Contacts and handoffs', 'If two records appear to describe the same contact, compare email addresses and account context before consolidating. Preserve any ownership or follow-up history first.'),
    section('Troubleshoot a missed automation', 'Compare the event with the expected trigger, then review assignment, permissions, and notification recipients. Document what happened on a sample record before changing the rule.'),
  ], ['/product/pipelines', '/product/contacts', '/product/automation', '/learn/custom-crm-setup']),
  learn('blog', 'Blog', 'Resources & Docs', 'Read practical articles on CRM ownership, automation pilots, sales pipelines, and WhatsApp operations.', [
    section('Articles and field guides', 'Start with the article that matches the workflow your team wants to improve. Each guide includes decisions to make before rolling out a process.'),
  ], ['/learn/blog/contact-ownership', '/learn/blog/automation-pilot', '/learn/smb-crm-playbook', '/learn/whatsapp-automation'], { directory: true }),
  learn('api-documentation', 'API Documentation', 'Resources & Docs', 'Prepare a Softstreak integration enquiry with the data scope, identity model, and operational requirements a developer needs to confirm.', [
    section('Integration brief', 'List the business event that starts the workflow, the system that owns the source data, and whether the integration needs read or write access.'),
    section('Confirm before implementation', 'Ask about supported resources, account permissions, authentication, environments, rate limits, error responses, and versioning.', 'Determine whether webhook signatures, retries, and idempotency are supported before depending on event delivery.'),
    section('Prepare a technical acceptance test', 'Use a redacted sample record. Define the expected result, the failure behavior, who monitors the sync, and how access will be revoked.'),
  ], ['/integrations/mcp', '/product/automation'], { note: 'A public API reference, endpoint list, and credentials workflow are not published. Confirm API access and supported interfaces with Softstreak before implementing a connection.', request: 'Ask about API access' }),
  learn('smb-crm-playbook', 'The SMB CRM Playbook: From Cold Lead to Closed Deal', 'Featured Resources', 'Use this practical playbook to set up stages, follow-ups, and handoffs for an SMB sales pipeline.', [
    section('Capture the lead', 'Record company, contact, source, and one next action. Define when an enquiry has enough information to move into qualification.'),
    section('Set stage exit criteria', 'Move a qualified deal to proposal only when the customer need and decision process are understood. Keep one owner and a dated next step for every active deal.'),
    section('Run a weekly pipeline review', 'Focus on opportunities without a next action, proposals past their expected date, and deals where the decision maker is unknown. Assign actions during the review.'),
    section('Close and hand off', 'Record what was agreed, the implementation owner, and the open risks. Pass those details to onboarding with the necessary context.'),
  ], ['/product/pipelines', '/product/task-management', '/learn/custom-crm-setup']),
  learn('whatsapp-automation', 'Mastering WhatsApp Automation & Multi-Agent Inbox', 'Featured Resources', 'Plan WhatsApp routing, shared inbox ownership, and human escalation with this operational guide.', [
    section('Map your inbound flow', 'Group enquiries by sales, support, and urgent exceptions. Choose an owner for each queue and set expectations for handing off unresolved threads.'),
    section('Example workflow', 'An inbound request is categorized, assigned to a teammate, and answered with relevant context. If a policy exception comes up, the owner records it and escalates to a human reviewer.'),
    section('Prepare a safe pilot', 'Confirm account setup, consent, template approvals, opt-out handling, and access permissions. Test assignment, duplicate replies, and escalation with a small batch of sample conversations.'),
  ], ['/solutions/support', '/product/snippets', '/learn/live-classes']),
  learn('onboarding-session', 'Book Free Onboarding Session', 'Training & Setup', 'Request a Softstreak onboarding conversation and share the CRM process your team wants to set up.', [
    section('What to bring', 'Bring your current sales stages, team roles, and one workflow to review.', 'Note any mailbox, contact import, or reporting requirements. Use sample data when possible.'),
    section('What happens next', 'Send your preferred time and setup notes through the enquiry form. The team can follow up with availability and the scope of the session.'),
  ], ['/learn/custom-crm-setup', '/learn/university'], { request: 'Request an onboarding session' }),
  learn('blog/contact-ownership', 'How to Define CRM Contact Ownership', 'Articles', 'Prevent duplicate follow-ups by agreeing on contact ownership and handoff rules before importing records.', [
    section('Choose a default owner', 'Decide whether ownership follows the source, account territory, or assigned rep. One person should be responsible for the next action even when the whole team can view a record.'),
    section('Write a handoff checklist', 'Capture the last conversation, any commitment made, and the next due date. Notify the new owner and ask them to confirm responsibility.'),
    section('Review exceptions each week', 'Look for unassigned contacts, overlapping accounts, and records with a due action but no visible owner. Track the recurring exceptions before changing policy.'),
  ], ['/product/contacts', '/product/task-management', '/learn/blog']),
  learn('blog/automation-pilot', 'How to Pilot Your First CRM Automation', 'Articles', 'Test a small CRM automation with a measurable outcome and a clear handoff for exceptions.', [
    section('Choose one trigger and action', 'Start with a frequent, reversible step. For example, use a stage change to prompt a colleague to review a proposal.'),
    section('Test expected and unexpected cases', 'Try an ordinary deal, a deal with no owner, and a duplicate event. Write down what should happen for each and compare with the observed result.'),
    section('Decide whether to expand', 'Review missed or duplicate actions with the workflow owner. Document how the team will turn off the rule and respond manually if needed.'),
  ], ['/product/automation', '/product/task-management', '/learn/blog']),
];

export const publicPages: PublicPage[] = [
  ...features, ...integrations,
  {
    path: '/features', title: 'Browse All Features', description: 'Explore Softstreak CRM features, email tools, and integration planning resources in one directory.',
    group: 'Product', category: 'Overview', sections: [], related: [...features, ...integrations].map((page) => page.path), directory: true,
  },
  ...solutions,
  {
    path: '/solutions/team-consultation', title: 'Schedule Team Consultation', description: 'Discuss a Softstreak workflow for your industry or team and share the handoffs you want to improve.',
    group: 'Solutions', category: 'Consultation', related: ['/who-we-serve', '/solutions/small-business', '/learn/custom-crm-setup'],
    sections: [
      section('Prepare for a useful discussion', 'Describe your team, its current tools, and one process that is slow or hard to track.'),
      section('What to share in your enquiry', 'List the people involved, what starts the workflow, what a successful handoff looks like, and any access or reporting needs.'),
    ],
    request: 'Request a team consultation',
  },
  ...learning,
];

export function publicPageAt(path: string) {
  return publicPages.find((page) => page.path === path.replace(/\/$/, ''));
}

export function navPath(group: PageGroup, title: string) {
  return publicPages.find((page) => page.group === group && page.title === title)?.path;
}
