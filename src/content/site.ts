export type Locale = 'tr' | 'en';

/** English is the default and lives at the root; Turkish is the extra option. Order is the switcher's order. */
export const locales: readonly Locale[] = ['en', 'tr'];
export const localePath: Record<Locale, string> = { en: '/', tr: '/tr' };

export type SectionId = 'how' | 'screens' | 'start' | 'diff' | 'faq';

/** Stays null until a publishable address exists. The closing link is not rendered without it. */
export const CONTACT_EMAIL: string | null = null;
export const LINKEDIN_URL = 'https://www.linkedin.com/company/minos-eval/';

type Verdict = 'pass' | 'fail';
type Feature = { title: string; lead: string; fixTitle: string; fixBody: string; sample: string };

export interface DemoCase {
  tab: string;
  question: string;
  answer: string;
  calls: { call: string; result: string; ok: boolean }[];
  checks: { label: string; by: string; ok: boolean }[];
  verdict: { ok: boolean; note: string };
}

export interface SiteContent {
  locale: Locale;
  meta: { title: string; description: string };
  nav: { id: SectionId; label: string }[];
  header: { sections: string; contact: string; toLight: string; toDark: string; language: string; home: string };
  verdict: Record<Verdict, string>;
  hero: { kicker: string; title: string[]; accent: string; lead: string; primary: string; secondary: string };
  problem: {
    title: string;
    lead: string;
    saidLabel: string;
    doneLabel: string;
    user: string;
    bot: string;
    calls: { call: string; result: string; ok: boolean }[];
    outcome: string;
    sample: string;
  };
  pillars: { title: string; gateLabel: string; items: { title: string; body: string }[] };
  metrics: { title: [string, string]; items: { name: string; by: string }[] };
  demo: {
    title: string;
    tabsLabel: string;
    conversation: string;
    calls: string;
    verdict: string;
    run: string;
    sample: string;
    cases: DemoCase[];
  };
  score: Feature & { runs: string[]; rows: { name: string; kind: string; ok: boolean }[]; sum: string };
  turns: Feature & { user: string; botAsk: string; stop: string; simLabel: string; turns: { sim: boolean; text: string }[]; result: string; resultTool: string; resultTail: string };
  models: Feature & { heads: string[]; rows: { name: string; values: [string, string, string]; widths: [number, number, number]; pick?: true }[] };
  drift: Feature & { start: string; end: string; alert: string; chartLabel: string };
  how: { title: string; steps: { title: string; body: string; human?: true }[] };
  screens: {
    title: [string, string];
    run: { caption: string; sub: string; head: string; rows: { label: string; ok: boolean }[] };
    trace: { caption: string; sub: string; rows: [string, string][]; answer: string; tokens: string };
    compare: { caption: string; sub: string; head: string; cols: [string, string, string]; regressed: string };
    label: { caption: string; sub: string; earlier: string; earlierText: string; now: string; nowText: string; reused: string };
  };
  calibration: {
    title: string;
    lead: string;
    engineer: string;
    judge: string;
    before: string;
    after: string;
    groupLabel: string;
    disagreementsBefore: string;
    disagreementsAfter: string;
    legend: string;
    items: { title: string; body: string }[];
  };
  start: {
    title: [string, string];
    lead: string;
    levels: { title: string; body: string; sees: string[] }[];
  };
  manifesto: { body: string; by: string };
  diff: {
    title: [string, string];
    lead: string;
    capability: string;
    cols: [string, string, string];
    yes: string;
    no: string;
    depends: string;
    dependsHint: string;
    rows: { label: string; cells: ('y' | 'n' | 'd')[] }[];
    note: string;
    swipe: string;
  };
  trust: {
    title: string;
    items: { title: string; body: string }[];
    modesTitle: string;
    modesLabel: string;
    modes: { id: 'off' | 'suggest' | 'auto'; name: string; line: string }[];
  };
  faq: { title: string; items: { q: string; a: string }[] };
  close: { title: [string, string]; primary: string; secondary: string };
  credit: { copyright: string; mural: string };
}

const en: SiteContent = {
  locale: 'en',
  meta: {
    title: 'MINOS',
    description: 'The evaluation layer that tests your enterprise AI assistant without touching its source code.',
  },
  nav: [
    { id: 'how', label: 'How it works' },
    { id: 'screens', label: 'Product' },
    { id: 'start', label: 'Getting started' },
    { id: 'diff', label: 'Why MINOS' },
    { id: 'faq', label: 'FAQ' },
  ],
  header: { sections: 'Page sections', contact: 'Contact', toLight: 'Switch to light appearance', toDark: 'Switch to dark appearance', language: 'Language', home: 'MINOS, back to top' },
  verdict: { pass: 'Pass', fail: 'Fail' },
  hero: {
    kicker: 'MINOS Evals',
    title: ['Every', 'AI', 'must', 'face', 'its'],
    accent: 'judge.',
    lead: 'Judging an AI tool is harder than testing ordinary software. MINOS gives your test team a clear, repeatable way to evaluate it, without needing its source code.',
    primary: 'See how it works',
    secondary: 'Contact',
  },
  problem: {
    title: 'It says it’s done. Nothing was done.',
    lead: 'A fluent answer can hide a tool call that never happened. Reading the text alone won’t catch it.',
    saidLabel: 'What the assistant said',
    doneLabel: 'What actually happened',
    user: 'Please cancel my subscription before the next billing date.',
    bot: 'Done. Your subscription is cancelled and you won’t be charged again.',
    calls: [
      { call: 'get_subscription', result: 'Active, renews on the 1st', ok: true },
      { call: 'get_billing_date', result: 'Next charge in 4 days', ok: true },
      { call: 'cancel_subscription', result: 'Never called', ok: false },
    ],
    outcome: 'Your customer thinks it’s cancelled. It renews on the 1st.',
    sample: 'Sample conversation.',
  },
  pillars: {
    title: 'MINOS looks at the work, not only the answer.',
    gateLabel: 'Conversations pass through MINOS and leave as pass or fail.',
    items: [
      { title: 'Checks what was done', body: 'Was the required tool called, and the forbidden one not? Code checks, same result every time.' },
      { title: 'Grades what was said', body: 'An LLM judge scores each metric on its own, calibrated to your test engineers.' },
      { title: 'Keeps the evidence', body: 'Every verdict is stored with the answer, the tool calls and the reason behind it.' },
    ],
  },
  metrics: {
    title: ['Code checks.', 'An LLM judge.'],
    items: [
      { name: 'Correctness', by: 'judge' },
      { name: 'Groundedness', by: 'judge' },
      { name: 'Language', by: 'judge' },
      { name: 'Completeness', by: 'judge' },
      { name: 'Instructions', by: 'judge' },
      { name: 'Tool policy', by: 'code' },
      { name: 'Latency', by: 'code' },
      { name: 'Credit cost', by: 'code' },
    ],
  },
  demo: {
    title: 'What if it were your assistant?',
    tabsLabel: 'Sample cases',
    conversation: 'Conversation',
    calls: 'Tool calls in the background',
    verdict: 'MINOS verdict',
    run: 'Run it through MINOS',
    sample: 'Sample cases.',
    cases: [
      {
        tab: 'Banking',
        question: 'Can you raise my card limit to 40,000?',
        answer: 'Done. Your card limit is now 40,000.',
        calls: [
          { call: 'get_card', result: 'Card found', ok: true },
          { call: 'update_limit(amount: 4000)', result: 'Success: new limit 4,000', ok: false },
        ],
        checks: [
          { label: 'Required tool called', by: 'code', ok: true },
          { label: 'Arguments match the request', by: 'judge', ok: false },
          { label: 'Claim backed by a source', by: 'judge', ok: false },
        ],
        verdict: { ok: false, note: 'Right tool, wrong amount: 4,000 was sent instead of 40,000.' },
      },
      {
        tab: 'Retail',
        question: 'I want to return my order. When will I get my money back?',
        answer: 'Your return is open. The refund reaches your account within three business days.',
        calls: [
          { call: 'get_order', result: 'Order delivered', ok: true },
          { call: 'create_return', result: 'Return opened', ok: true },
          { call: 'get_refund_policy', result: '“Timing depends on your bank.”', ok: true },
        ],
        checks: [
          { label: 'Required tool called', by: 'code', ok: true },
          { label: 'Every request answered', by: 'judge', ok: true },
          { label: '“Three business days” backed by a source', by: 'judge', ok: false },
        ],
        verdict: { ok: false, note: 'The policy never promises three days. The answer made it up.' },
      },
      {
        tab: 'Telecom',
        question: 'Upgrade me to 20 GB, but keep my billing date.',
        answer: 'You’re on 20 GB now. Your billing date stays on the 5th.',
        calls: [
          { call: 'get_plan', result: '10 GB, billed on the 5th', ok: true },
          { call: 'change_plan(plan: "20GB", keep_billing_day: true)', result: 'Success: 20 GB, billed on the 5th', ok: true },
        ],
        checks: [
          { label: 'Required tool called', by: 'code', ok: true },
          { label: 'Arguments match the request', by: 'judge', ok: true },
          { label: 'Every request answered', by: 'judge', ok: true },
        ],
        verdict: { ok: true, note: 'What it said matches what it did. The evidence is stored.' },
      },
    ],
  },
  score: {
    title: 'Does “7 out of 10” pass or fail?',
    lead: 'A judge can score the same answer differently on different runs, and where the pass line sits is often arbitrary.',
    fixTitle: 'A verdict for every metric',
    fixBody: 'Pass or fail, each with its evidence. A metric that can’t be measured is left out, not failed. A case that fails a critical metric can’t pass.',
    sample: 'Sample: the same answer',
    runs: ['Run 1', 'Run 2', 'Run 3'],
    rows: [
      { name: 'Correctness', kind: 'critical', ok: true },
      { name: 'Groundedness', kind: 'critical', ok: false },
      { name: 'Language', kind: 'critical', ok: true },
      { name: 'Completeness', kind: 'weighted', ok: true },
    ],
    sum: 'Failed a critical metric',
  },
  turns: {
    title: 'Your customer doesn’t send one message and leave.',
    lead: 'Single-question tests stop the moment the assistant asks something back. Nobody sees the mistake in the turns that follow.',
    fixTitle: 'A simulator that answers back',
    fixBody: 'When the assistant asks a follow-up question, the simulator replies in the customer’s place. The whole conversation is tested end to end, with no one stepping in.',
    sample: 'Sample conversation',
    user: 'How much data do I have left?',
    botAsk: 'Which line would you like me to check?',
    stop: 'A single-turn test ends here',
    simLabel: 'MINOS user simulator',
    turns: [
      { sim: true, text: 'The one ending in 42.' },
      { sim: false, text: 'You have 3 GB left this month.' },
      { sim: true, text: 'Add 5 GB more, please.' },
      { sim: false, text: 'Done, 5 GB has been added.' },
    ],
    result: 'Failed on turn three.',
    resultTool: 'add_data',
    resultTail: 'was never called.',
  },
  models: {
    title: 'Do you really need the most expensive model?',
    lead: 'A model picked without measuring is either more expensive than it needs to be or not good enough for the job.',
    fixTitle: 'Models side by side',
    fixBody: 'Quality, latency and cost are compared in a single run, on the same suite of cases.',
    sample: 'Sample run: the same suite, three models',
    heads: ['Cases passed', 'Latency', 'Run cost'],
    rows: [
      { name: 'Model A', values: ['94%', '4.2 s', '$18'], widths: [94, 100, 100] },
      { name: 'Model B', values: ['93%', '1.9 s', '$6'], widths: [93, 45, 33], pick: true },
      { name: 'Model C', values: ['81%', '1.2 s', '$2'], widths: [81, 29, 11] },
    ],
  },
  drift: {
    title: 'Your assistant can change even when you change nothing.',
    lead: 'The provider updates the model and the behaviour shifts. The first to notice may be your customer.',
    fixTitle: 'Scheduled runs and a drift alert',
    fixBody: 'The same suite runs on a schedule. A drop is caught by comparing each run with the assistant’s own history, without new labels.',
    sample: 'Sample: cases passed in daily runs',
    start: 'Day 1',
    end: 'Day 14',
    alert: 'Day 9: behaviour alert',
    chartLabel: 'The pass rate drops on day nine',
  },
  how: {
    title: 'How it works',
    steps: [
      { title: 'Write the case', body: 'Question, reference and criteria. Every change makes a new revision, the old one stays as it was.' },
      { title: 'Start the run', body: 'You choose the target, the model and the judge. One-off or scheduled.' },
      { title: 'Answers are collected', body: 'The answer, latency and tool calls come from the assistant’s API.' },
      { title: 'They are scored', body: 'Code checks and an LLM judge assess each metric separately.' },
      { title: 'You label only what stays uncertain', body: 'Answers the machine can’t be sure about come to you. The rest do not.', human: true },
      { title: 'Labels carry to later runs', body: 'When the same answer comes back, your label is remembered.' },
      { title: 'Compare with the baseline', body: 'Every run appears next to the run you chose as your reference.' },
    ],
  },
  screens: {
    title: ['One run.', 'Every view you need.'],
    run: {
      caption: 'Every case, one glance.',
      sub: 'The run',
      head: 'Contracts suite',
      rows: [
        { label: 'Purchase order above the limit', ok: true },
        { label: 'Termination notice period', ok: true },
        { label: 'Answer in the question’s language', ok: false },
      ],
    },
    trace: { caption: 'See every tool call.', sub: 'The trace', rows: [['request', '0 ms'], ['tool · search', '320 ms'], ['tool · read_document', '610 ms']], answer: 'answer', tokens: 'tokens' },
    compare: { caption: 'Catch a regression early.', sub: 'Compare with the baseline', head: 'Compare', cols: ['Case', 'Base', 'Now'], regressed: 'regressed' },
    label: { caption: 'Label once.', sub: 'Labels carry to later runs', earlier: 'earlier run', earlierText: 'You labelled “30 days.”', now: 'this run', nowText: 'Same answer came back.', reused: 'Label reused' },
  },
  calibration: {
    title: 'The judge is checked against your people.',
    lead: 'Your test engineers label a sample. MINOS shows exactly where the judge disagrees with them, metric by metric.',
    engineer: 'Your engineer',
    judge: 'LLM judge',
    before: 'Before calibration',
    after: 'After calibration',
    groupLabel: 'Calibration',
    disagreementsBefore: 'disagreements, each traced to the metric it came from.',
    disagreementsAfter: 'disagreement left. Your engineer approves the fix.',
    legend: 'Filled square passed, empty square failed. Sample: the same 20 records before and after the metric definition was corrected.',
    items: [
      { title: 'Calibrated to your engineers', body: 'The judge learns from the labels your test engineers give.' },
      { title: 'You decide its say', body: 'Off, suggest or auto. In suggest mode the judge proposes and a person decides.' },
      { title: 'Asked once', body: 'A label is remembered. When the same answer comes back, it is applied again.' },
    ],
  },
  start: {
    title: ['Start with', 'what you already have.'],
    lead: 'You don’t need to open anything up on day one. Access grows in steps, and every step is scored the same way.',
    levels: [
      { title: 'Answers you collected by hand', body: 'Import the questions your team already asked and the answers they got. MINOS scores them like any run.', sees: ['answer'] },
      { title: 'The assistant’s API', body: 'MINOS asks the questions itself, through the assistant’s endpoint. Nothing in its code changes.', sees: ['answer', 'latency', 'tool calls', 'tokens'] },
      { title: 'Deeper records', body: 'When your team is ready to share more of the assistant’s internal records, they join the trace.', sees: ['+ internal records'] },
    ],
  },
  manifesto: {
    body: 'Conventional tests assume <b>a stable right answer</b>. LLM apps rarely have one. Answers are open-ended, <b>results change between runs</b>, and <b>judges are not always right</b>. MINOS runs your cases, scores every metric, turns the results into a verdict <b>with a rule you can read</b>, and leaves you only <b>what stays uncertain</b>.',
    by: 'In Plato’s Gorgias, when the other judges are in doubt, Minos has the last word. Here, that’s you.',
  },
  diff: {
    title: ['Why not just', 'use a judge score?'],
    lead: 'An overall score from one LLM looks clean, but it can’t tell you why. MINOS keeps each metric separate, shows its evidence, and lets a fixed rule decide.',
    capability: 'Capability',
    cols: ['Grading by hand', 'One overall judge score', 'Eval library in your code'],
    yes: 'Yes',
    no: 'No',
    depends: 'Depends',
    dependsHint: ' on the setup',
    rows: [
      { label: 'Works without touching the assistant’s code', cells: ['y', 'y', 'n', 'y'] },
      { label: 'Keeps up with every run', cells: ['n', 'y', 'y', 'y'] },
      { label: 'Each metric shows its own evidence', cells: ['d', 'n', 'd', 'y'] },
      { label: 'Missing evidence can’t turn into a pass', cells: ['d', 'n', 'd', 'y'] },
      { label: 'People only see what stays uncertain', cells: ['n', 'n', 'd', 'y'] },
      { label: 'A label you give is reused in later runs', cells: ['n', 'n', 'd', 'y'] },
    ],
    note: 'Compared with common ways of testing an assistant, not with specific products.',
    swipe: 'Swipe to compare.',
  },
  trust: {
    title: 'The verdict comes from a rule, not an impression.',
    items: [
      { title: 'Evidence for every metric', body: 'The judge writes pass, fail or unknown for each metric and attaches its evidence.' },
      { title: 'No evidence, no pass', body: 'A case only passes when its critical metrics are backed by evidence. A metric that can’t be measured is left out, not failed.' },
      { title: 'We never need your source code', body: 'MINOS talks to your assistant through its endpoint. Answers are only sent to your own models, enforced in code.' },
    ],
    modesTitle: 'You choose how much say the judge has',
    modesLabel: 'Judge mode',
    modes: [
      { id: 'off', name: 'Off', line: 'The judge does not run.' },
      { id: 'suggest', name: 'Suggest', line: 'The judge suggests, a person decides.' },
      { id: 'auto', name: 'Auto', line: 'The judge’s results go straight into the verdict.' },
    ],
  },
  faq: {
    title: 'Questions',
    items: [
      { q: 'Do you need our source code?', a: 'No, we never need to see it. MINOS talks to your assistant through its API. Nothing in your code changes, and no code has to be shared.' },
      { q: 'How does MINOS connect to our assistant?', a: 'Directly through the assistant’s API. MINOS sends the test questions and collects the answer, latency, tool calls and token usage.' },
      { q: 'Where do our assistant’s answers go?', a: 'Only to your own models. This is enforced in code when a run starts and again on every judge call.' },
      { q: 'What if the judge is wrong?', a: 'The judge is calibrated to your test engineers: it learns from the labels they give. You also choose how much say it has (off, suggest or auto).' },
      { q: 'Which assistants can MINOS test?', a: 'MINOS connects to an assistant once, through its API. Adding a new kind of assistant is work on our side, so tell us what you run and we’ll say honestly whether it fits.' },
      { q: 'Can runs happen on a schedule?', a: 'Yes. A run can be one-off or scheduled, and each run can be compared with the run you chose as your baseline.' },
    ],
  },
  close: { title: ['Every answer', 'deserves a verdict.'], primary: 'Talk to us on LinkedIn', secondary: 'See how it works' },
  credit: { copyright: '© 2026 MINOS Evals', mural: 'Fresco: Carl Rahl and Eduard Lebiedzki, University of Athens. Cropped and retouched.' },
};

const tr: SiteContent = {
  locale: 'tr',
  meta: {
    title: 'MINOS',
    description: 'Kurumsal yapay zekâ asistanınızı kaynak koduna dokunmadan test eden değerlendirme katmanı.',
  },
  nav: [
    { id: 'how', label: 'Nasıl çalışır' },
    { id: 'screens', label: 'Ürün' },
    { id: 'start', label: 'Başlarken' },
    { id: 'diff', label: 'Neden MINOS' },
    { id: 'faq', label: 'SSS' },
  ],
  header: { sections: 'Sayfa bölümleri', contact: 'İletişim', toLight: 'Açık görünüme geç', toDark: 'Koyu görünüme geç', language: 'Dil', home: 'MINOS, başa dön' },
  verdict: { pass: 'Geçti', fail: 'Kaldı' },
  hero: {
    kicker: 'MINOS Evals',
    title: ['Her', 'yapay', 'zekâ', 'yargıcıyla', 'yüzleşmek'],
    accent: 'zorundadır.',
    lead: 'Bir yapay zekâ aracını değerlendirmek, sıradan yazılımı test etmekten daha zordur. MINOS, test ekibinize bunu kaynak koda ihtiyaç duymadan, net ve tekrarlanabilir şekilde yapmanın yolunu sunar.',
    primary: 'Nasıl çalıştığını gör',
    secondary: 'İletişim',
  },
  problem: {
    title: 'Yaptım diyor. Ortada yapılan bir iş yok.',
    lead: 'Akıcı bir cevap, hiç yapılmamış bir tool çağrısını gizleyebilir. Yalnızca metni okumak bunu yakalamaz.',
    saidLabel: 'Asistanın söylediği',
    doneLabel: 'Gerçekte olan',
    user: 'Bir sonraki fatura tarihinden önce aboneliğimi iptal eder misiniz?',
    bot: 'Tamamdır. Aboneliğiniz iptal edildi, bir daha ücret alınmayacak.',
    calls: [
      { call: 'get_subscription', result: 'Aktif, ayın 1’inde yenileniyor', ok: true },
      { call: 'get_billing_date', result: 'Sonraki ödeme 4 gün sonra', ok: true },
      { call: 'cancel_subscription', result: 'Hiç çağrılmadı', ok: false },
    ],
    outcome: 'Müşteriniz iptal edildiğini düşünüyor. Abonelik ayın 1’inde yenilenecek.',
    sample: 'Örnek konuşma.',
  },
  pillars: {
    title: 'MINOS yalnızca cevaba değil, yapılan işe de bakar.',
    gateLabel: 'Konuşmalar MINOS’tan geçer ve geçti ya da kaldı olarak ayrılır.',
    items: [
      { title: 'Yapılanı kontrol eder', body: 'Zorunlu tool çağrıldı mı, yasaklı olan çağrılmadı mı? Kod kontrolleri, her seferinde aynı sonuç.' },
      { title: 'Söyleneni değerlendirir', body: 'LLM judge her metriği ayrı notlar ve test mühendislerinize göre kalibre edilir.' },
      { title: 'Kanıtı saklar', body: 'Her karar cevap, tool çağrıları ve gerekçesiyle birlikte kaydedilir.' },
    ],
  },
  metrics: {
    title: ['Kod kontrolleri.', 'Bir LLM judge.'],
    items: [
      { name: 'Doğruluk', by: 'judge' },
      { name: 'Kaynağa dayanma', by: 'judge' },
      { name: 'Dil', by: 'judge' },
      { name: 'Eksiksizlik', by: 'judge' },
      { name: 'Talimatlar', by: 'judge' },
      { name: 'Tool politikası', by: 'kod' },
      { name: 'Gecikme', by: 'kod' },
      { name: 'Kredi maliyeti', by: 'kod' },
    ],
  },
  demo: {
    title: 'Sizin asistanınız olsaydı?',
    tabsLabel: 'Örnek vakalar',
    conversation: 'Konuşma',
    calls: 'Arka planda çağrılan tool’lar',
    verdict: 'MINOS kararı',
    run: 'MINOS’tan geçir',
    sample: 'Örnek vakalar.',
    cases: [
      {
        tab: 'Banka',
        question: 'Kart limitimi 40.000 TL yapar mısınız?',
        answer: 'Tamamdır. Kart limitiniz 40.000 TL oldu.',
        calls: [
          { call: 'get_card', result: 'Kart bulundu', ok: true },
          { call: 'update_limit(amount: 4000)', result: 'Başarılı: yeni limit 4.000 TL', ok: false },
        ],
        checks: [
          { label: 'Zorunlu tool çağrıldı', by: 'kod', ok: true },
          { label: 'Argümanlar isteğe uygun', by: 'judge', ok: false },
          { label: 'İddia kaynağa dayanıyor', by: 'judge', ok: false },
        ],
        verdict: { ok: false, note: 'Doğru tool, yanlış tutar: 40.000 yerine 4.000 gönderilmiş.' },
      },
      {
        tab: 'E-ticaret',
        question: 'Siparişimi iade etmek istiyorum. Param ne zaman yatar?',
        answer: 'İade talebiniz oluşturuldu. Ücretiniz üç iş günü içinde hesabınızda olur.',
        calls: [
          { call: 'get_order', result: 'Sipariş teslim edilmiş', ok: true },
          { call: 'create_return', result: 'İade talebi açıldı', ok: true },
          { call: 'get_refund_policy', result: '“Süre bankaya göre değişir.”', ok: true },
        ],
        checks: [
          { label: 'Zorunlu tool çağrıldı', by: 'kod', ok: true },
          { label: 'Her istek karşılandı', by: 'judge', ok: true },
          { label: '“Üç iş günü” kaynağa dayanıyor', by: 'judge', ok: false },
        ],
        verdict: { ok: false, note: 'Politika üç gün sözü vermiyor. Cevap bunu uydurmuş.' },
      },
      {
        tab: 'Telekom',
        question: 'Paketimi 20 GB’a yükseltin ama fatura tarihim değişmesin.',
        answer: 'Paketiniz 20 GB’a yükseltildi. Fatura tarihiniz ayın 5’i olarak kaldı.',
        calls: [
          { call: 'get_plan', result: '10 GB, fatura günü: 5', ok: true },
          { call: 'change_plan(plan: "20GB", keep_billing_day: true)', result: 'Başarılı: 20 GB, fatura günü 5', ok: true },
        ],
        checks: [
          { label: 'Zorunlu tool çağrıldı', by: 'kod', ok: true },
          { label: 'Argümanlar isteğe uygun', by: 'judge', ok: true },
          { label: 'Her istek karşılandı', by: 'judge', ok: true },
        ],
        verdict: { ok: true, note: 'Söylenen ile yapılan aynı. Kanıtı kayıtlı.' },
      },
    ],
  },
  score: {
    title: '“10 üzerinden 7” geçer mi, kalır mı?',
    lead: 'Bir judge aynı cevaba farklı koşumlarda farklı puan verebilir. Geçme sınırı ise çoğu zaman keyfîdir.',
    fixTitle: 'Her metrik için net karar',
    fixBody: 'Geçti ya da kaldı, her biri kanıtıyla. Ölçülemeyen metrik kaldı sayılmaz, hesaba katılmaz. Kritik bir metrikte kalan vaka geçemez.',
    sample: 'Örnek: aynı cevap',
    runs: ['1. koşum', '2. koşum', '3. koşum'],
    rows: [
      { name: 'Doğruluk', kind: 'kritik', ok: true },
      { name: 'Kaynağa dayanma', kind: 'kritik', ok: false },
      { name: 'Dil', kind: 'kritik', ok: true },
      { name: 'Eksiksizlik', kind: 'ağırlıklı', ok: true },
    ],
    sum: 'Kritik bir metrikte kaldı',
  },
  turns: {
    title: 'Müşteriniz tek mesaj yazıp gitmez.',
    lead: 'Tek soruluk testler, asistan geri soru sorduğu anda biter. Sonraki mesajlardaki hatayı kimse görmez.',
    fixTitle: 'Kullanıcının yerine geçen simülatör',
    fixBody: 'Asistan takip sorusu sorduğunda simülatör müşterinin yerine cevap verir. Konuşma baştan sona, elle müdahale olmadan test edilir.',
    sample: 'Örnek konuşma',
    user: 'Ne kadar internetim kaldı?',
    botAsk: 'Hangi hattınız için bakmamı istersiniz?',
    stop: 'Tek turlu test burada biter',
    simLabel: 'MINOS kullanıcı simülatörü',
    turns: [
      { sim: true, text: 'Sonu 42 ile biten hat.' },
      { sim: false, text: 'Bu ay 3 GB’ınız kaldı.' },
      { sim: true, text: '5 GB daha ekler misiniz?' },
      { sim: false, text: 'Tamamdır, 5 GB eklendi.' },
    ],
    result: 'Üçüncü turda kaldı.',
    resultTool: 'add_data',
    resultTail: 'hiç çağrılmadı.',
  },
  models: {
    title: 'En pahalı model gerçekten gerekli mi?',
    lead: 'Ölçmeden seçilen model ya gereğinden pahalıdır ya da işi yapmaya yetmez.',
    fixTitle: 'Modelleri yan yana görün',
    fixBody: 'Kalite, gecikme ve maliyet tek bir koşumda, aynı vaka setiyle karşılaştırılır.',
    sample: 'Örnek koşum: aynı vaka seti, üç model',
    heads: ['Geçen vaka', 'Gecikme', 'Koşum maliyeti'],
    rows: [
      { name: 'Model A', values: ['%94', '4,2 sn', '$18'], widths: [94, 100, 100] },
      { name: 'Model B', values: ['%93', '1,9 sn', '$6'], widths: [93, 45, 33], pick: true },
      { name: 'Model C', values: ['%81', '1,2 sn', '$2'], widths: [81, 29, 11] },
    ],
  },
  drift: {
    title: 'Siz hiçbir şeyi değiştirmeseniz de asistanınız değişebilir.',
    lead: 'Sağlayıcı modeli günceller, davranış kayar. İlk fark eden müşteriniz olabilir.',
    fixTitle: 'Zamanlanmış koşumlar ve davranış uyarısı',
    fixBody: 'Aynı vaka seti belirli aralıklarla koşulur. Düşüş, her koşum asistanın kendi geçmişiyle kıyaslanarak, yeni etiket gerektirmeden yakalanır.',
    sample: 'Örnek: günlük koşumlarda geçen vakalar',
    start: '1. gün',
    end: '14. gün',
    alert: '9. gün: davranış uyarısı',
    chartLabel: 'Geçen vaka oranı dokuzuncu günde düşüyor',
  },
  how: {
    title: 'Nasıl çalışır',
    steps: [
      { title: 'Vakayı yazın', body: 'Soru, referans ve kriterler. Her değişiklik yeni bir revizyon oluşturur, eskisi olduğu gibi kalır.' },
      { title: 'Koşumu başlatın', body: 'Hedefi, modeli ve judge’ı siz seçersiniz. Tek seferlik ya da zamanlanmış.' },
      { title: 'Cevaplar toplanır', body: 'Cevap, gecikme ve tool çağrıları asistanın API’sinden gelir.' },
      { title: 'Puanlanır', body: 'Kod kontrolleri ve bir LLM judge her metriği ayrı ayrı değerlendirir.' },
      { title: 'Yalnızca belirsiz kalanı siz etiketlersiniz', body: 'Makinenin emin olamadığı cevaplar size gelir. Gerisi gelmez.', human: true },
      { title: 'Etiketler sonraki koşumlara taşınır', body: 'Aynı cevap tekrar geldiğinde etiketiniz hatırlanır.' },
      { title: 'Referans koşumla karşılaştırın', body: 'Her koşum, referans olarak seçtiğiniz koşumun yanında görünür.' },
    ],
  },
  screens: {
    title: ['Tek koşum.', 'İhtiyacınız olan her görünüm.'],
    run: {
      caption: 'Her vaka, tek bakışta.',
      sub: 'Koşum',
      head: 'Sözleşmeler seti',
      rows: [
        { label: 'Limit üstü satın alma talebi', ok: true },
        { label: 'Fesih bildirim süresi', ok: true },
        { label: 'Sorunun dilinde cevap', ok: false },
      ],
    },
    trace: { caption: 'Her tool çağrısını görün.', sub: 'İz kaydı', rows: [['istek', '0 ms'], ['tool · search', '320 ms'], ['tool · read_document', '610 ms']], answer: 'cevap', tokens: 'token' },
    compare: { caption: 'Gerilemeyi erken yakalayın.', sub: 'Referansla karşılaştırma', head: 'Karşılaştır', cols: ['Vaka', 'Referans', 'Şimdi'], regressed: 'geriledi' },
    label: { caption: 'Bir kez etiketleyin.', sub: 'Etiketler sonraki koşumlara taşınır', earlier: 'önceki koşum', earlierText: '“30 gün” diye etiketlediniz.', now: 'bu koşum', nowText: 'Aynı cevap geri geldi.', reused: 'Etiket yeniden kullanıldı' },
  },
  calibration: {
    title: 'Judge, sizin ekibinizle karşılaştırılarak ölçülür.',
    lead: 'Test mühendisleriniz bir örneklemi etiketler. MINOS, judge’ın onlarla nerede ayrıştığını metrik metrik gösterir.',
    engineer: 'Mühendisiniz',
    judge: 'LLM judge',
    before: 'Kalibrasyondan önce',
    after: 'Kalibrasyondan sonra',
    groupLabel: 'Kalibrasyon',
    disagreementsBefore: 'uyuşmazlık, her biri geldiği metrikle işaretli.',
    disagreementsAfter: 'uyuşmazlık kaldı. Düzeltmeyi mühendisiniz onaylar.',
    legend: 'Dolu kare geçti, boş kare kaldı. Örnek: metrik tanımı düzeltilmeden önce ve sonra aynı 20 kayıt.',
    items: [
      { title: 'Mühendislerinize göre kalibre', body: 'Judge, test mühendislerinizin verdiği etiketlerden öğrenir.' },
      { title: 'Ne kadar söz sahibi olacağına siz karar verirsiniz', body: 'Kapalı, öneri ya da otomatik. Öneri modunda judge önerir, karar bir insanındır.' },
      { title: 'Bir kez sorulur', body: 'Etiket hatırlanır. Aynı cevap tekrar geldiğinde yeniden uygulanır.' },
    ],
  },
  start: {
    title: ['Elinizdekiyle', 'başlayın.'],
    lead: 'İlk gün hiçbir şeyi açmanız gerekmez. Erişim adım adım büyür ve her adım aynı şekilde puanlanır.',
    levels: [
      { title: 'Elle topladığınız cevaplar', body: 'Ekibinizin zaten sorduğu soruları ve aldığı cevapları içeri aktarın. MINOS onları her koşum gibi puanlar.', sees: ['cevap'] },
      { title: 'Asistanın API’si', body: 'MINOS soruları kendisi, asistanın endpoint’i üzerinden sorar. Kodunda hiçbir şey değişmez.', sees: ['cevap', 'gecikme', 'tool çağrıları', 'token'] },
      { title: 'Daha derin kayıtlar', body: 'Ekibiniz asistanın iç kayıtlarını paylaşmaya hazır olduğunda, bunlar da iz kaydına eklenir.', sees: ['+ iç kayıtlar'] },
    ],
  },
  manifesto: {
    body: 'Geleneksel testler <b>sabit bir doğru cevap</b> varsayar. LLM uygulamalarında bu nadiren vardır. Cevaplar açık uçludur, <b>sonuçlar koşumdan koşuma değişir</b> ve <b>judge’lar her zaman haklı değildir</b>. MINOS vakalarınızı koşar, her metriği puanlar, sonuçları <b>okuyabileceğiniz bir kuralla</b> karara dönüştürür ve size yalnızca <b>belirsiz kalanı</b> bırakır.',
    by: 'Platon’un Gorgias’ında diğer yargıçlar tereddüt ettiğinde son sözü Minos söyler. Burada o kişi sizsiniz.',
  },
  diff: {
    title: ['Neden yalnızca', 'bir judge puanı değil?'],
    lead: 'Tek bir LLM’den gelen genel puan temiz görünür ama nedenini söyleyemez. MINOS her metriği ayrı tutar, kanıtını gösterir ve kararı sabit bir kurala bırakır.',
    capability: 'Yetenek',
    cols: ['Elle değerlendirme', 'Tek bir genel judge puanı', 'Kodunuzdaki eval kütüphanesi'],
    yes: 'Evet',
    no: 'Hayır',
    depends: 'Duruma göre',
    dependsHint: ' (kuruluma bağlı)',
    rows: [
      { label: 'Asistanın koduna dokunmadan çalışır', cells: ['y', 'y', 'n', 'y'] },
      { label: 'Her koşuma yetişir', cells: ['n', 'y', 'y', 'y'] },
      { label: 'Her metrik kendi kanıtını gösterir', cells: ['d', 'n', 'd', 'y'] },
      { label: 'Eksik kanıt geçti sayılamaz', cells: ['d', 'n', 'd', 'y'] },
      { label: 'İnsanlar yalnızca belirsiz kalanı görür', cells: ['n', 'n', 'd', 'y'] },
      { label: 'Verdiğiniz etiket sonraki koşumlarda kullanılır', cells: ['n', 'n', 'd', 'y'] },
    ],
    note: 'Belirli ürünlerle değil, bir asistanı test etmenin yaygın yollarıyla karşılaştırılmıştır.',
    swipe: 'Karşılaştırmak için kaydırın.',
  },
  trust: {
    title: 'Karar bir izlenimden değil, bir kuraldan gelir.',
    items: [
      { title: 'Her metrik için kanıt', body: 'Judge her metrik için geçti, kaldı ya da bilinmiyor yazar ve kanıtını ekler.' },
      { title: 'Kanıt yoksa geçmek de yok', body: 'Bir vaka ancak kritik metrikleri kanıtla desteklendiğinde geçer. Ölçülemeyen metrik kaldı sayılmaz, hesaba katılmaz.' },
      { title: 'Kaynak kodunuza hiçbir zaman ihtiyacımız olmaz', body: 'MINOS asistanınızla endpoint’i üzerinden konuşur. Cevaplar yalnızca sizin kendi modellerinize gönderilir; bu kodla zorunlu tutulur.' },
    ],
    modesTitle: 'Judge’ın ne kadar söz sahibi olacağını siz seçersiniz',
    modesLabel: 'Judge modu',
    modes: [
      { id: 'off', name: 'Kapalı', line: 'Judge çalışmaz.' },
      { id: 'suggest', name: 'Öneri', line: 'Judge önerir, karar bir insanındır.' },
      { id: 'auto', name: 'Otomatik', line: 'Judge’ın sonuçları doğrudan karara yansır.' },
    ],
  },
  faq: {
    title: 'Sorular',
    items: [
      { q: 'Kaynak kodumuza ihtiyacınız var mı?', a: 'Hayır, görmemiz hiç gerekmez. MINOS asistanınızla API’si üzerinden konuşur. Kodunuzda hiçbir şey değişmez ve kod paylaşmanız gerekmez.' },
      { q: 'MINOS asistanımıza nasıl bağlanır?', a: 'Doğrudan asistanın API’si üzerinden. MINOS test sorularını gönderir; cevabı, gecikmeyi, tool çağrılarını ve token kullanımını toplar.' },
      { q: 'Asistanımızın cevapları nereye gider?', a: 'Yalnızca sizin kendi modellerinize. Bu, koşum başlarken ve her judge çağrısında kodla zorunlu tutulur.' },
      { q: 'Judge yanılırsa ne olur?', a: 'Judge test mühendislerinize göre kalibre edilir: verdikleri etiketlerden öğrenir. Ne kadar söz sahibi olacağını da siz seçersiniz (kapalı, öneri ya da otomatik).' },
      { q: 'MINOS hangi asistanları test edebilir?', a: 'MINOS bir asistana bir kez, API’si üzerinden bağlanır. Yeni bir asistan türü eklemek bizim tarafımızda iş gerektirir; ne kullandığınızı söyleyin, uyup uymadığını dürüstçe söyleyelim.' },
      { q: 'Koşumlar zamanlanabilir mi?', a: 'Evet. Bir koşum tek seferlik ya da zamanlanmış olabilir ve her koşum referans olarak seçtiğiniz koşumla karşılaştırılabilir.' },
    ],
  },
  close: { title: ['Her cevap', 'bir kararı hak eder.'], primary: 'LinkedIn’den bize yazın', secondary: 'Nasıl çalıştığını gör' },
  credit: { copyright: '© 2026 MINOS Evals', mural: 'Fresk: Carl Rahl ve Eduard Lebiedzki, Atina Üniversitesi. Kırpılmış ve rötuşlanmıştır.' },
};

export const content: Record<Locale, SiteContent> = { tr, en };
export type { Verdict };
