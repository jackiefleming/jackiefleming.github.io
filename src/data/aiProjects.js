// AI portfolio projects (from the Portfolio Build Brief).
// Each one has a card (title, blurb, tags, thumb) and a detail page:
// Overview, The Problem, The Solution (steps with screenshots), Reflection.
import { palette } from './palette.js'

const img = (slug) => (file, caption, opts = {}) => ({
  type: 'figure',
  src: `/portfolio/${slug}/${file}`,
  caption,
  alt: caption,
  zoom: true,
  todo: `Screenshot coming: ${caption}`,
  ...opts,
})
const p = (text) => ({ type: 'p', text })
const step = (heading, ...blocks) => ({ type: 'sub', heading, blocks })
const reflection = (learned, hard, next) => ({
  heading: 'Reflection',
  blocks: [
    step('What I learned', p(learned)),
    step('What was hard', p(hard)),
    step('What I’d do next', p(next)),
  ],
})
const overview = (role, tools) => [
  { label: 'My role', value: role },
  { label: 'Tools', value: tools },
]

// ---------- 1. Training a Small Language Model ----------
const slm = img('local-llm')
const localLlm = {
  slug: 'local-llm',
  title: 'Training a Small Language Model',
  status: 'live',
  colors: { bg: palette.red, fg: palette.teal },
  text: '#fff',
  thumb: '/portfolio/local-llm/slm-03-final-accuracy.png',
  tags: ['Qwen3-0.6B', 'Unsloth', 'QLoRA', 'Ollama'],
  blurb:
    'I fine-tuned a 0.6B-parameter open-weight model to sort banking support messages into 10 intents. ' +
    'Accuracy rose from 30.4% to 87.1%, and the model runs locally on a laptop.',
  featured: true,
  detail: {
    summary:
      'I fine-tuned Qwen3-0.6B with QLoRA to classify customer banking messages into 10 support intents. I then ' +
      'exported it and ran it locally. Accuracy on held-out data went from 30.4% to 87.1%.',
    overview: overview(
      'Sole builder (data prep, fine-tuning, export, local deployment and evaluation)',
      'Qwen3-0.6B · Unsloth Studio (Google Colab GPU) · LoRA/QLoRA · GGUF export · Ollama · a Claude-generated test harness · Excel',
    ),
    sections: [
      {
        heading: 'The Problem',
        blocks: [
          p(
            'Banks receive a steady stream of free-text support messages: “my card was declined,” “there’s a withdrawal ' +
              'I don’t recognize,” “when will my card arrive?” Each one has to reach the right team, and doing that by hand ' +
              'is slow and inconsistent. A frontier cloud model can do it, but it charges for every call and sends customer ' +
              'data off-site. The real question is whether a small model running locally can be trained to do this one ' +
              'narrow job well.',
          ),
        ],
      },
      {
        heading: 'The Solution',
        blocks: [
          step('1. Baseline', p('Ran the untrained Qwen3-0.6B against the 388-message test set. It got **118/388 correct (30.4%)**.')),
          step(
            '2. Data',
            p(
              'Used the Banking77 10-intent dataset (1,942 labeled messages, 80/20 train/test split). The test set was held ' +
                'out of training so the score measures generalization, not memorization.',
            ),
          ),
          step(
            '3. Fine-tuning',
            p('Trained a QLoRA adapter in Unsloth Studio on a Colab GPU for 3 epochs (585 steps, about 17 minutes, final loss 0.002).'),
            slm('slm-01-unsloth-training-complete.png', 'Unsloth Studio training complete at 100%: 3 epochs, 585 steps, loss 0.0020, QLoRA'),
          ),
          step(
            '4. Export and run locally',
            p('Exported to GGUF (Q8_0) and loaded it in Ollama as `banking-qwen3-0.6b`. It runs entirely on a MacBook CPU.'),
            slm('slm-02-model-loaded-ollama.png', 'Fine-tuned banking-qwen3-0.6b model listed and running in Ollama'),
          ),
          step(
            '5. Evaluation',
            p(
              'An automated tester sent all 388 test messages to the model with the labels hidden. It scored ' +
                '**338/388 (87.1%)**, a gain of 56.7 points over the baseline.',
            ),
            slm('slm-03-final-accuracy.png', 'Test run final accuracy: 338/388 = 87.11%'),
          ),
          {
            type: 'table',
            title: 'Accuracy by intent',
            columns: ['Intent', 'Total', 'Correct', 'Accuracy'],
            mono: [0],
            rows: [
              ['cash_withdrawal_charge', '43', '42', '97.7%'],
              ['declined_card_payment', '39', '38', '97.4%'],
              ['card_payment_fee_charged', '45', '43', '95.6%'],
              ['cash_withdrawal_not_recognised', '40', '37', '92.5%'],
              ['pending_card_payment', '40', '36', '90.0%'],
              ['card_delivery_estimate', '30', '25', '83.3%'],
              ['card_arrival', '39', '32', '82.1%'],
              ['reverted_card_payment', '40', '32', '80.0%'],
              ['card_payment_not_recognised', '42', '33', '78.6%'],
              ['card_not_working', '30', '20', '66.7%'],
            ],
          },
        ],
      },
      reflection(
        'Fine-tuning works best on narrow tasks. A model small enough to run on a laptop nearly tripled its accuracy after ' +
          'a 17-minute training run. Prompting tells a model what to do. Fine-tuning trains the behavior into it.',
        'Intents that overlap. `card_not_working` (66.7%) is a broad catch-all that blurs into declined, pending and arrival ' +
          'issues. `card_arrival` and `card_delivery_estimate` are close cousins, as are the “not recognised” categories. ' +
          'Five outputs weren’t valid labels at all, which showed that the output format also needs to be enforced.',
        'Add more training examples for the weakest intents. Constrain outputs to the valid label set. Compare against ' +
          'Qwen3-1.7B. Then apply the same approach to my own use cases: sorting credit card charges into budget ' +
          'categories, triaging alumni outreach lists, and flagging urgent website complaints.',
      ),
    ],
  },
}

// ---------- 2. Personal AI Assistant Testing ----------
const asst = img('personal-ai-assistant')
const assistant = {
  slug: 'personal-ai-assistant',
  title: 'Personal AI Assistant Testing',
  status: 'live',
  colors: { bg: palette.violet, fg: palette.yellow },
  text: '#fff',
  thumb: '/portfolio/personal-ai-assistant/assistant-01-instinct-conversation.png',
  tags: ['Instinct', 'Muse (Meta)', 'Claude', 'ChatGPT'],
  blurb:
    'I ran a head-to-head test of two new consumer AI assistants on a real everyday task: planning Christmas ' +
    'stocking stuffers on a budget.',
  detail: {
    summary:
      'For a class assignment, I gave two consumer AI assistants the same task with a budget constraint. I then compared ' +
      'them on speed, autonomy, output quality and trust, and set both against frontier models like Claude and ChatGPT.',
    overview: overview(
      'Product tester and evaluator',
      'Instinct (a startup assistant that works through iMessage) · Muse (Meta’s personal assistant) · Claude and ChatGPT as the comparison benchmark',
    ),
    sections: [
      {
        heading: 'The Problem',
        blocks: [
          p(
            'Busy people, and parents especially, spend a lot of time on small tasks like browsing, comparing prices and ' +
              'checking that items fit a budget. Frontier chatbots are tuned for deep research and analysis. Everyday ' +
              'errands are a different job that needs a different kind of assistant. This test asked which of two new ' +
              'consumer assistants actually takes that work off the user’s plate.',
          ),
        ],
      },
      {
        heading: 'The Solution',
        blocks: [
          { type: 'h4', text: 'The task (sent to both assistants)' },
          {
            type: 'quote',
            text:
              '“Christmas is coming up, and I’m thinking through stocking stuffers for my daughters (age 7 and 2) and my ' +
              'son (age 4.5). I want to spend $75 total per kid, so each individual item should be in the $5–15 range. ' +
              'Give me 3 ideas per kid with prices and links.”',
          },
          step(
            '1. Instinct (via iMessage)',
            p(
              'It confirmed the task right away, worked on its own, and came back with a polished, linked gift guide. ' +
                'Every item fell within the price range, with budget left over for each child.',
            ),
            asst('assistant-01-instinct-conversation.png', 'Instinct in iMessage acknowledging the task and delivering a stocking guide'),
            asst('assistant-02-instinct-output.png', 'Instinct output: three priced, linked ideas per child', { phone: true }),
          ),
          step(
            '2. Muse (Meta)',
            p('It browsed retailer sites, but it stalled several times and needed me to step in before it could finish.'),
            asst('assistant-03-muse-needs-input.png', 'Muse browser step marked “Needs you”', { phone: true }),
            asst('assistant-04-muse-needs-input-2.png', 'Muse asking for more input mid-task', { phone: true }),
            asst('assistant-05-muse-output.png', 'Muse partial output, with results for only one child', { phone: true }),
          ),
          step('3. Comparison with frontier models', {
            type: 'list',
            items: [
              '**Relationship:** Instinct felt like texting my own personal assistant, which is a different connection from Claude or ChatGPT.',
              '**Ease of use:** Instinct runs in iMessage, an app I already use every day. There’s no new interface to learn, and sending screenshots is easy.',
              '**Focus:** Frontier models lean toward deep thinking and research. These assistants aim to make everyday tasks easier.',
            ],
          }),
          p(
            '**Verdict:** Instinct was clearly the better product. It was fast and easy to read, and it actually felt like ' +
              'the task had been taken off my plate. Muse was slow, technical and clunky, and it couldn’t finish without help.',
          ),
        ],
      },
      reflection(
        'The interface matters as much as the model. Meeting users in a channel they already use, like iMessage, builds ' +
          'trust faster than adding capability does. The biggest surprise was how far apart two products in the same ' +
          'category turned out to be.',
        'Building a fair comparison. Both assistants needed the same prompt and constraints, and I had to judge them on ' +
          'whether the job got done end to end, not just on the final answer.',
        'Test more task types, such as scheduling, returns and meal planning. Score each assistant on a consistent rubric ' +
          'covering time to complete, number of interventions and accuracy of prices and links. Then re-test as both ' +
          'products mature.',
      ),
    ],
  },
}

// ---------- 3. AI-Generated Ad Campaign Images ----------
const ad = img('ai-ad-images')
const adImages = {
  slug: 'ai-ad-images',
  title: 'AI-Generated Ad Campaign Images',
  status: 'live',
  colors: { bg: palette.orange, fg: palette.blue },
  text: '#111',
  thumb: '/portfolio/ai-ad-images/ad-05-minimalist-ad.jpg',
  tags: ['ChatGPT', 'Gemini Nano Banana', 'Image Generation'],
  blurb:
    'I used generative AI to turn a phone photo of a lip balm into a studio product shot, a lifestyle image and a ' +
    'finished minimalist ad.',
  featured: true,
  detail: {
    summary:
      'Starting from casual phone photos of a product and a person, I used AI image tools to produce a full set of ' +
      'campaign assets: a studio mockup, a blended lifestyle shot and a minimalist print ad.',
    overview: overview(
      'Creative director and prompt designer',
      'ChatGPT (image generation) · Google Gemini Nano Banana (image editing and blending)',
    ),
    sections: [
      {
        heading: 'The Problem',
        blocks: [
          p(
            'Consumer packaged goods brands need a steady supply of polished visuals for ads, social posts and retail ' +
              'listings. Traditional product photography and model shoots are expensive and slow, and they’re hard to ' +
              'repeat for every variation a campaign needs. Smaller brands and marketing teams in particular need a ' +
              'faster, cheaper way to get from a product in hand to ad-ready creative.',
          ),
        ],
      },
      {
        heading: 'The Solution',
        blocks: [
          step(
            '1. Start with a real photo',
            p('A quick, unstaged phone shot of the product.'),
            ad('ad-01-original-product-photo.jpg', 'Original phone photo of Burt’s Bees lip balm held in hand', { phone: true }),
          ),
          step(
            '2. Studio mockup',
            p('Turned the casual photo into a clean, professional product shot.'),
            ad('ad-02-studio-mockup.jpg', 'AI-generated studio product shot of the lip balm', { phone: true }),
          ),
          step(
            '3. Bring in a person',
            p('Started from an ordinary photo of a person.'),
            ad('ad-03-original-person-photo.jpg', 'Original photo of a person', { phone: true }),
          ),
          step(
            '4. Blend',
            p('Combined the person and the product into a natural lifestyle image set in a garden.'),
            ad('ad-04-blended-person-with-product.jpg', 'Blended image of the person holding the lip balm in a flower garden', { phone: true }),
          ),
          step(
            '5. Minimalist ad',
            p('Finished the campaign piece using the brand’s own tagline, “By Nature. For Nature. For all.”'),
            ad('ad-05-minimalist-ad.jpg', 'Minimalist ad: lip balm and honeycomb under the tagline', { phone: true }),
          ),
          p('*Note: this is a class concept project and is not affiliated with Burt’s Bees. The tagline belongs to the brand.*'.replace(/\*/g, '')),
        ],
      },
      reflection(
        'AI can compress a photo shoot into a few iterations. The most important skill is directing the image, meaning ' +
          'lighting, setting and mood, rather than just describing it. Different tools have different strengths, so the ' +
          'best results came from using each one for the step it does best.',
        'Keeping the product accurate. Brand labels, text and proportions have to stay true across edits, and blending a ' +
          'product into a person’s hand so it looks natural took several rounds of refinement.',
        'Build a reusable prompt template for each asset type. Produce sized variants for Instagram, display ads and ' +
          'retail listings. A/B test the AI creative against traditional photography.',
      ),
    ],
  },
}

// ---------- 4. Event RSVP Automation with n8n ----------
const rsvpImg = img('n8n-rsvp')
const rsvp = {
  slug: 'n8n-rsvp',
  title: 'Event RSVP Automation with n8n',
  status: 'live',
  colors: { bg: palette.teal, fg: palette.red },
  text: '#111',
  thumb: '/portfolio/n8n-rsvp/n8n-01-workflow.png',
  tags: ['n8n', 'Qualtrics', 'Webhooks', 'OpenAI', 'Gmail'],
  blurb:
    'I built an AI-powered workflow that reads event RSVPs and sends each guest a personalized email based on their ' +
    'answer and career goals.',
  detail: {
    summary:
      'For the BYU MBA Fashion & Beauty Club’s “Dress to Impress” event, I connected a Qualtrics RSVP form to an n8n ' +
      'workflow. Guests who answered Yes or Maybe got an AI-written note tailored to their target industry. Guests who ' +
      'answered No got a warm “we’ll miss you” email.',
    overview: overview(
      'Sole builder (workflow design, logic, AI prompt and email setup)',
      'n8n (cloud) · Qualtrics · webhooks · OpenAI (Message a Model node) · Gmail',
    ),
    sections: [
      {
        heading: 'The Problem',
        blocks: [
          p(
            'Student clubs run many events with small volunteer teams. Following up on each RSVP by hand takes time, so ' +
              'most guests get a generic confirmation or nothing at all. The club needed a way to respond to every guest ' +
              'instantly and personally. That meant connecting each guest to their own goals, such as their target ' +
              'industry, role and networking challenges, so they’d be more likely to show up and engage.',
          ),
        ],
      },
      {
        heading: 'The Solution',
        blocks: [
          rsvpImg('n8n-01-workflow.png', 'n8n workflow: Webhook → If → OpenAI → Gmail, with a second Gmail branch for “No”', { wide: true }),
          {
            type: 'list',
            items: [
              '**1. Trigger.** A guest submits the Qualtrics RSVP form with their name, email, RSVP, biggest networking ' +
                'struggle, target industry and target role or company type. Qualtrics posts the data to an n8n **Webhook**.',
              '**2. Route.** An **If** node checks the RSVP answer.',
              '**3. Yes or Maybe:** OpenAI writes a short “first-impression note from an imaginary recruiter” in the ' +
                'guest’s target industry, along with the event details. **Gmail** then sends it.',
              '**4. No:** **Gmail** sends a friendly “We’re sad to miss you” message that invites the guest to future club events.',
            ],
          },
        ],
      },
      reflection(
        'Simple branching logic plus one AI step can make an automated message feel personal. The value comes from ' +
          'feeding the model the right inputs, like the guest’s industry and goals.',
        'Getting data to flow correctly from the form, through the webhook, to each node. That meant mapping fields ' +
          'between systems and referencing them correctly in expressions.',
        'Self-host the workflow to remove the subscription cost (see the Docker project). Add a reminder email the day ' +
          'before the event. Log RSVPs to a sheet so club officers can track attendance.',
      ),
    ],
  },
}

// ---------- 5. Self-Hosting n8n with Docker ----------
const dk = img('n8n-docker')
const docker = {
  slug: 'n8n-docker',
  title: 'Self-Hosting n8n with Docker',
  status: 'live',
  colors: { bg: palette.leaf, fg: palette.pink },
  text: '#fff',
  thumb: '/portfolio/n8n-docker/docker-01-yes-maybe-execution.png',
  tags: ['Docker', 'n8n (self-hosted)', 'Webhooks', 'curl'],
  blurb:
    'I rebuilt my RSVP automation on a locally hosted n8n instance in Docker. The workflow is the same, and it now has ' +
    'no subscription cost and keeps data under my control.',
  detail: {
    summary:
      'I moved my event RSVP workflow from n8n’s cloud service to a self-hosted instance running in Docker on my own ' +
      'machine. I tested both branches end to end with live webhook calls.',
    overview: overview(
      'Sole builder (environment setup, workflow migration and testing)',
      'Docker · n8n (self-hosted at localhost:5678) · webhooks · curl · OpenAI · Gmail',
    ),
    sections: [
      {
        heading: 'The Problem',
        blocks: [
          p(
            'Cloud automation platforms charge ongoing subscription fees, and they store your workflow data on someone ' +
              'else’s servers. For a student club, or any small team running a handful of automations, those costs add ' +
              'up and the privacy trade-off may not be worth it. Self-hosting removes the fee and keeps the data local.',
          ),
        ],
      },
      {
        heading: 'The Solution',
        blocks: [
          step('1. Self-host n8n', p('Ran n8n in a Docker container, so the editor and webhooks are served from `localhost:5678`.')),
          step('2. Migrate the workflow', p('Rebuilt the Webhook → If → OpenAI / Gmail flow on the local instance.')),
          step(
            '3. Test the “Yes / Maybe” path',
            p('Sent test RSVPs to the local webhook with curl. The AI node generated a personalized recruiter note, and Gmail delivered it.'),
            dk('docker-01-yes-maybe-execution.png', 'Successful execution of the Yes/Maybe branch on local n8n', { wide: true }),
            dk('docker-02-yes-maybe-ai-email.png', 'Gmail node sending the AI-generated note “A recruiter just noticed you”', { wide: true }),
          ),
          step(
            '4. Test the “No” path',
            p('The If node routed the RSVP to the “We’re sad to miss you” email.'),
            dk('docker-03-no-execution.png', 'Successful execution of the No branch on local n8n', { wide: true }),
            dk('docker-04-no-email.png', 'Gmail node sending the “We’re sad to miss you” email', { wide: true }),
          ),
        ],
      },
      reflection(
        'Docker makes it practical to self-host software you would otherwise pay someone else to run. Beyond n8n, that ' +
          'includes data notebooks, private GenAI chat (Open WebUI), databases and photo storage. Each one can save money ' +
          'and keep data private, because nothing sits on a third party’s servers.',
        'Learning how webhooks work, and designing the connections between services so data passes cleanly from the ' +
          'trigger through each step of the workflow.',
        'Plan for the trade-offs of self-hosting. The workflow only runs while my computer is on, and storage is limited ' +
          'to my machine. A small always-on server or a low-cost cloud VM would fix both. I’d also explore self-hosting ' +
          'Open WebUI for private AI chat.',
      ),
    ],
  },
}

// ---------- 6. Claude Skill: Corporate Info Briefing ----------
const sk = img('claude-skills')
const skill = {
  slug: 'claude-skills',
  title: 'Claude Skill: Corporate Info Briefing',
  status: 'live',
  colors: { bg: palette.yellow, fg: palette.violet },
  text: '#111',
  thumb: '/portfolio/claude-skills/skill-05-output-7-powers.png',
  tags: ['Claude', 'Claude Skills', 'Web search', 'SEC filings'],
  blurb:
    'I built a custom Claude Skill that turns a single company name into a one-page brief on the CEO, valuation, ' +
    'multi-year financials and competitive moat.',
  featured: true,
  detail: {
    summary:
      'I created a reusable Claude Skill. When I type a company name or ticker, it produces a sourced rundown of the CEO, ' +
      'stock and valuation, financials, key growth drivers, and which of Hamilton Helmer’s 7 Powers the company holds.',
    overview: overview('Skill designer and author', 'Claude · Claude Skills · web search · SEC filings and market data sources'),
    sections: [
      {
        heading: 'The Problem',
        blocks: [
          p(
            'I like to know quick facts about companies, whether I’m discussing them in class, visiting them or applying ' +
              'to them. That information is scattered across SEC filings, finance sites, news and analyst reports, so ' +
              'pulling it together takes time every time. I wanted one consistent, trustworthy snapshot on demand.',
          ),
        ],
      },
      {
        heading: 'The Solution',
        blocks: [
          step(
            '1. Build the skill',
            p('Wrote `corporate-info-briefing` and installed it in Claude.'),
            sk('skill-01-skill-in-settings.png', 'corporate-info-briefing skill listed under Claude Settings → Skills', { wide: true }),
          ),
          step('2. One-word prompt', p('Typing just “ebay” triggers the skill.'), sk('skill-02-prompt.png', 'User prompt: “ebay”', { wide: true })),
          step(
            '3. Output',
            p('The brief covers a snapshot of price, shares, market cap and analyst view; a CEO profile; and flagged data gaps with their sources.'),
            sk('skill-03-output-snapshot.png', 'eBay brief: header, data gaps, CEO and valuation snapshot', { wide: true }),
          ),
          step(
            '4. Financials and drivers',
            p('It shows three years plus LTM of revenue, margins, EBITDA, net income and FCF, along with the key growth driver and accounting distortions to watch.'),
            sk('skill-04-output-financials.png', 'eBay financials table and growth drivers', { wide: true }),
          ),
          step(
            '5. Strategy',
            p('It assesses core competency against competitive advantage, and rates each of the 7 Powers with evidence.'),
            sk('skill-05-output-7-powers.png', 'eBay core competency, competitive advantage and 7 Powers assessment', { wide: true }),
          ),
        ],
      },
      reflection(
        'A skill turns a research habit into a repeatable, one-word workflow. Defining the output structure up front makes ' +
          'every brief consistent and easy to compare across companies.',
        'Making the output trustworthy. That meant citing sources, flagging data gaps (eBay doesn’t report Adjusted ' +
          'EBITDA, for example) and handling restated or mixed-basis financials instead of quietly blending them.',
        'Add a side-by-side mode to compare two companies. Add an “interview prep” variant with recent news and talking ' +
          'points. Export briefs to a doc so I can save them before company visits.',
      ),
    ],
  },
}

// Widget order from the brief.
export const aiProjects = [localLlm, assistant, adImages, rsvp, docker, skill]
