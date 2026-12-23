import type { CSSProperties, ReactNode } from 'react';
import { CONTACT_EMAIL, LINKEDIN_URL, localePath, locales, type SiteContent } from '@/content/site';
import { withBase } from '@/lib/base-path';
import { Calibration, Demo, GateCanvas, JudgeModes, PageEffects, ThemeButton } from './interactive';
import { SPRITE } from './sprite';

const v = (n: number | string, k = '--d') => ({ [k]: n }) as CSSProperties;
const Icon = ({ id }: { id: string }) => (
  <svg aria-hidden="true">
    <use href={`#${id}`} />
  </svg>
);

/** A heading whose words rise in one by one; screen readers get the plain sentence. */
function Split({ text, className = 'display h2s' }: { text: string; className?: string }) {
  return (
    <h2 className={className} aria-label={text}>
      {text.split(' ').map((word, i) => (
        <span key={i}>
          <span className="w" aria-hidden="true">
            <span style={v(i, '--i')}>{word}</span>
          </span>{' '}
        </span>
      ))}
    </h2>
  );
}

function Chip({ ok, label }: { ok: boolean; label: string }) {
  return (
    <span className={`v ${ok ? 'pass' : 'fail'}`}>
      <Icon id={ok ? 'i-pass' : 'i-fail'} />
      {label}
    </span>
  );
}

function Stagger({ lines, center }: { lines: [string, string]; center?: boolean }) {
  return (
    <h2 className={`display stagger${center ? ' center' : ''}`}>
      <span>{lines[0]}</span>
      <span>{lines[1]}</span>
    </h2>
  );
}

function Feature({ id, f, children }: { id: string; f: { title: string; lead: string; fixTitle: string; fixBody: string; sample: string }; children: ReactNode }) {
  return (
    <section className="sv" id={id}>
      <div className="stick">
        <div className="col stage2">
          <div>
            <h2 className="display h2s">{f.title}</h2>
            <p className="lead2">{f.lead}</p>
            <div className="fix js-fix">
              <h3>{f.fixTitle}</h3>
              <p>{f.fixBody}</p>
            </div>
          </div>
          <div className="vis">
            <small>{f.sample}</small>
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}

const TILES = ['t-target', 't-quote', 't-globe', 't-list', 't-steps', 't-tool', 't-clock', 't-coin'];

export function Landing({ c }: { c: SiteContent }) {
  const other = locales.find((l) => l !== c.locale)!;
  const contactHref = CONTACT_EMAIL ? `mailto:${CONTACT_EMAIL}` : LINKEDIN_URL;
  return (
    <>
      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" dangerouslySetInnerHTML={{ __html: SPRITE }} />
      <PageEffects />

      <header className="top">
        <div className="col">
          <a className="brand" href="#top" aria-label={c.header.home}>
            <img src={withBase('/logo.png')} alt="" />
            MINOS
          </a>
          <nav aria-label={c.header.sections}>
            {c.nav.map((n) => (
              <a key={n.id} href={`#${n.id}`}>
                {n.label}
              </a>
            ))}
          </nav>
          <a className="lang" href={withBase(localePath[other])} hrefLang={other} lang={other} aria-label={`${other.toUpperCase()}, ${other === 'tr' ? 'Türkçe' : 'English'}`}>
            {other.toUpperCase()}
          </a>
          <a className="contactpill" href="#contact">
            {c.header.contact}
          </a>
          <ThemeButton toLight={c.header.toLight} toDark={c.header.toDark} />
        </div>
      </header>

      <main id="top">
        {/* Hero: the deck's cover */}
        <section className="hero2 cover">
          <div className="col cgrid">
            <div className="ctext">
              <h1 className="display" aria-label={`${c.hero.title.join(' ')} ${c.hero.accent}`}>
                {[...c.hero.title, c.hero.accent].map((word, i, all) => (
                  <span key={i} aria-hidden="true">
                    <span className="w">
                      <span style={v(i, '--i')}>{i === all.length - 1 ? <em>{word}</em> : word}</span>
                    </span>{' '}
                  </span>
                ))}
              </h1>
              <p className="motto rv0" style={v(6)}>
                {c.hero.motto.slice(0, c.hero.motto.lastIndexOf(' ') + 1)}
                <em>{c.hero.motto.slice(c.hero.motto.lastIndexOf(' ') + 1)}</em>
              </p>
              <div className="hbtns rv0" style={v(8)}>
                <a className="cta-main" href="#how">
                  {c.hero.primary}
                </a>
                <a className="ghostbtn" href="#contact">
                  {c.hero.secondary}
                </a>
              </div>
            </div>
            <div className="axewrap" aria-hidden="true">
              <div className="pole" />
              <svg className="axe" viewBox="-70 -60 140 120">
                <g className="l">
                  <use href="#bl" transform="scale(-1 1)" />
                </g>
                <g className="r">
                  <use href="#bl" />
                </g>
              </svg>
            </div>
          </div>
        </section>

        <section className="gate" data-reveal>
          <div className="col">
            <Split text={c.pillars.title} />
            <GateCanvas label={c.pillars.gateLabel} pass={c.verdict.pass} fail={c.verdict.fail} />
            <ul className="cols3">
              {c.pillars.items.map((it, i) => (
                <li key={it.title} className="rv" style={v(4 + i * 2)}>
                  <h3>{it.title}</h3>
                  <p>{it.body}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Problem: what it said vs what happened */}
        <section className="prob" id="problem" data-reveal>
          <div className="col">
            <Split text={c.problem.title} />
            <p className="lead2 rv" style={v(3)}>
              {c.problem.lead}
            </p>
            <div className="pair">
              <div className="half said">
                <h3>{c.problem.saidLabel}</h3>
                <div className="chat">
                  <p className="bub rv" style={v(4)}>
                    {c.problem.user}
                  </p>
                  <p className="bub bot rv" style={v(7)}>
                    {c.problem.bot}
                  </p>
                </div>
              </div>
              <div className="half done">
                <h3>{c.problem.doneLabel}</h3>
                <div className="calls">
                  {c.problem.calls.map((call, k) => (
                    <div key={call.call} className={`call${call.ok ? '' : ' miss'}`} style={v(k, '--k')}>
                      <Icon id={call.ok ? 't-check' : 't-x'} />
                      <code>{call.call}</code>
                      <span>{call.result}</span>
                    </div>
                  ))}
                </div>
                <p className="big" style={v(3, '--k')}>
                  {c.problem.outcome}
                </p>
              </div>
            </div>
            <p className="sample" style={{ marginTop: '1rem' }}>
              {c.problem.sample}
            </p>
          </div>
        </section>

        <section className="metrics">
          <div className="col">
            <Stagger lines={c.metrics.title} />
            <ul className="row">
              {c.metrics.items.map((m, i) => (
                <li key={m.name} style={v(i % 2, '--o')}>
                  <span className="tile">
                    <Icon id={TILES[i]} />
                  </span>
                  <b>{m.name}</b>
                  <small>{m.by}</small>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Demo d={c.demo} verdict={c.verdict} />

        <Feature id="sv" f={c.score}>
          <div className="v0">
            <div className="score">
              {['7', '5', '8'].map((n, i) => (
                <div key={i}>
                  <b>{n}</b>
                  {c.score.runs[i]}
                </div>
              ))}
            </div>
          </div>
          <div className="v1">
            {c.score.rows.map((r) => (
              <div className="met" key={r.name}>
                <span>{r.name}</span>
                <small>{r.kind}</small>
                <Chip ok={r.ok} label={r.ok ? c.verdict.pass : c.verdict.fail} />
              </div>
            ))}
            <div className="sum">
              <span>{c.score.sum}</span>
              <b>{c.verdict.fail}</b>
            </div>
          </div>
        </Feature>

        <Feature id="sv-turn" f={c.turns}>
          <div className="chat">
            <p className="bub">{c.turns.user}</p>
            <p className="bub bot">{c.turns.botAsk}</p>
            <p className="stop">{c.turns.stop}</p>
            <p className="tag2 r t" style={v(0, '--k')}>
              {c.turns.simLabel}
            </p>
            {c.turns.turns.map((t, k) => (
              <p key={k} className={`bub ${t.sim ? 'sim' : 'bot'} t`} style={v(k, '--k')}>
                {t.text}
              </p>
            ))}
            <p className="tag2 t" style={v(4, '--k')}>
              <b>{c.turns.result}</b> <code>{c.turns.resultTool}</code> {c.turns.resultTail}
            </p>
          </div>
        </Feature>

        <Feature id="sv-model" f={c.models}>
          <div style={{ marginTop: '2.5rem' }}>
            <div className="mod h">
              <div />
              {c.models.heads.map((h) => (
                <div key={h}>{h}</div>
              ))}
            </div>
            {c.models.rows.map((r) => (
              <div key={r.name} className={`mod${r.pick ? ' pick' : ''}`}>
                <div>{r.name}</div>
                {r.values.map((val, i) => (
                  <span key={i} style={v(`${r.widths[i]}%`, '--w')}>
                    <b>{val}</b>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </Feature>

        <Feature id="sv-drift" f={c.drift}>
          <svg className="ch" viewBox="0 0 560 440" role="img" aria-label={c.drift.chartLabel}>
            <path className="ax" d="M0 400H560" />
            <text x="0" y="430">
              {c.drift.start}
            </text>
            <text x="560" y="430" textAnchor="end">
              {c.drift.end}
            </text>
            <g className="al">
              <rect x="322" y="20" width="238" height="380" />
              <path d="M322 20V400" />
              <text x="336" y="48">
                {c.drift.alert}
              </text>
            </g>
            <path className="ln" pathLength={1} d="M0 116 40 108 80 121 120 110 160 119 200 105 240 116 280 110 320 207 360 257 400 246 440 270 480 259 520 276 560 268" />
          </svg>
        </Feature>

        <section className="flow" id="how">
          <div className="col stage">
            <h2 className="display">{c.how.title}</h2>
            <p className="counter" aria-hidden="true">
              <b id="cnt">01</b> / {String(c.how.steps.length).padStart(2, '0')}
            </p>
            <ol className="steps" id="steps">
              {c.how.steps.map((s, i) => (
                <li key={s.title} className={`step${s.human ? ' human' : ''}`} data-human={s.human ? '' : undefined}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <strong>{s.title}</strong>
                  <span className="b">{s.body}</span>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="screens" id="screens">
          <div className="col">
            <Stagger lines={c.screens.title} />
            <div className="row">
              <figure>
                <figcaption>
                  {c.screens.run.caption}
                  <span>{c.screens.run.sub}</span>
                </figcaption>
                <div className="phone" style={v('-2deg', '--r')}>
                  <div className="ph">{c.screens.run.head}</div>
                  {c.screens.run.rows.map((r) => (
                    <div className="it" key={r.label}>
                      <span>{r.label}</span>
                      <span style={{ justifySelf: 'start' }}>
                        <Chip ok={r.ok} label={r.ok ? c.verdict.pass : c.verdict.fail} />
                      </span>
                    </div>
                  ))}
                </div>
              </figure>
              <figure>
                <figcaption>
                  {c.screens.trace.caption}
                  <span>{c.screens.trace.sub}</span>
                </figcaption>
                <div className="phone trace" style={v('1.5deg', '--r')}>
                  <div className="ph" style={{ display: 'flex' }}>
                    {c.screens.trace.sub}{' '}
                    <small className="mono" style={{ color: 'var(--label-2)' }}>
                      case-021
                    </small>
                  </div>
                  {c.screens.trace.rows.map(([a, b]) => (
                    <div key={a}>
                      <span>{a}</span>
                      <span>{b}</span>
                    </div>
                  ))}
                  <div className="ans">
                    <span>{c.screens.trace.answer}</span>
                    <span>1.8 s</span>
                  </div>
                  <div>
                    <span>{c.screens.trace.tokens}</span>
                    <span>1,240</span>
                  </div>
                </div>
              </figure>
              <figure>
                <figcaption>
                  {c.screens.compare.caption}
                  <span>{c.screens.compare.sub}</span>
                </figcaption>
                <div className="phone" style={v('-1deg', '--r')}>
                  <div className="ph">{c.screens.compare.head}</div>
                  <div className="cmp">
                    {c.screens.compare.cols.map((h) => (
                      <span className="h" key={h}>
                        {h}
                      </span>
                    ))}
                    {(
                      [
                        ['case-014', true, true],
                        ['case-030', true, false],
                        ['case-031', false, true],
                        ['case-033', true, true],
                      ] as const
                    ).map(([id, a, b]) => (
                      <CompareRow key={id} id={id} a={a} b={b} c={c} />
                    ))}
                  </div>
                </div>
              </figure>
              <figure>
                <figcaption>
                  {c.screens.label.caption}
                  <span>{c.screens.label.sub}</span>
                </figcaption>
                <div className="phone" style={v('2deg', '--r')}>
                  <div className="ph">case-021</div>
                  <div className="it">
                    <small>{c.screens.label.earlier}</small>
                    <span>{c.screens.label.earlierText}</span>
                    <span style={{ justifySelf: 'start' }}>
                      <Chip ok label={c.verdict.pass} />
                    </span>
                  </div>
                  <div className="it">
                    <small>{c.screens.label.now}</small>
                    <span>{c.screens.label.nowText}</span>
                    <span style={{ justifySelf: 'start' }}>
                      <Chip ok label={c.screens.label.reused} />
                    </span>
                  </div>
                </div>
              </figure>
            </div>
          </div>
        </section>

        <Calibration k={c.calibration} />

        <section className="start" id="start">
          <div className="col">
            <Stagger lines={c.start.title} />
            <p className="lede">{c.start.lead}</p>
            <ol className="levels">
              {c.start.levels.map((l, i) => (
                <li key={l.title} className={`level${i === 0 ? ' first' : ''}`}>
                  <span className="tile">
                    <Icon id={['t-table', 't-plug', 't-layers'][i]} />
                    <b>{i + 1}</b>
                  </span>
                  <h3>{l.title}</h3>
                  <p>{l.body}</p>
                  <div className="sees">
                    {l.sees.map((s) => (
                      <span key={s}>{s}</span>
                    ))}
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="manifesto" id="minos">
          <div className="col">
            <p dangerouslySetInnerHTML={{ __html: c.manifesto.body }} />
            <p className="by">
              <img src={withBase('/art/minos-clean.webp')} alt="" />
              {c.manifesto.by}
            </p>
          </div>
        </section>

        <section className="diff" id="diff">
          <div className="col">
            <Stagger lines={c.diff.title} />
            <p className="lede">{c.diff.lead}</p>
            <div className="tablewrap" tabIndex={0} role="region" aria-label={c.diff.title.join(' ')}>
              <table>
                <thead>
                  <tr>
                    <th scope="col">
                      <span className="sr">{c.diff.capability}</span>
                    </th>
                    {c.diff.cols.map((h) => (
                      <th scope="col" key={h}>
                        {h}
                      </th>
                    ))}
                    <th scope="col" className="m">
                      <span className="mhead">
                        <img src={withBase('/logo.png')} alt="" />
                        MINOS
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {c.diff.rows.map((r) => (
                    <tr key={r.label}>
                      <th scope="row">{r.label}</th>
                      {r.cells.map((cell, i) => (
                        <td key={i} className={cell} data-m={i === 3 ? '' : undefined}>
                          {cell === 'd' ? (
                            <>
                              {c.diff.depends}
                              <span className="sr">{c.diff.dependsHint}</span>
                            </>
                          ) : (
                            <>
                              <Icon id={cell === 'y' ? 'i-pass' : 'i-fail'} />
                              <span className="sr">{cell === 'y' ? c.diff.yes : c.diff.no}</span>
                            </>
                          )}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="note" data-swipe={c.diff.swipe}>
              {c.diff.note}
            </p>
          </div>
        </section>

        <section className="trust" id="trust">
          <div className="col">
            <h2 className="display">{c.trust.title}</h2>
            <dl>
              {c.trust.items.slice(0, 2).map((it) => (
                <div key={it.title}>
                  <dt>{it.title}</dt>
                  <dd>{it.body}</dd>
                </div>
              ))}
              <div>
                <dt>{c.trust.modesTitle}</dt>
                <dd>
                  <JudgeModes label={c.trust.modesLabel} modes={c.trust.modes} />
                </dd>
              </div>
              {c.trust.items.slice(2).map((it) => (
                <div key={it.title}>
                  <dt>{it.title}</dt>
                  <dd>{it.body}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        <section className="faq" id="faq">
          <div className="col">
            <h2 className="display">{c.faq.title}</h2>
            <div className="qs">
              {c.faq.items.map((q) => (
                <details key={q.q}>
                  <summary>
                    {q.q}
                    <svg viewBox="0 0 16 16" aria-hidden="true">
                      <path d="M4 6l4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </summary>
                  <p>{q.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="closing" id="contact">
          <div className="col">
            <Stagger lines={c.close.title} center />
            <div className="ctas">
              <a className="cta-main" href={contactHref}>
                {c.close.primary}
              </a>
              <a className="ghostbtn" href="#how">
                {c.close.secondary}
              </a>
            </div>
            <div className="cluster" aria-hidden="true">
              <span className="tile float" style={{ '--x': '22%', '--y': '30%', '--r': '-9deg', '--d': '-1s' } as CSSProperties}>
                <Icon id="t-check" />
              </span>
              <span className="tile red float" style={{ '--x': '34%', '--y': '0%', '--r': '6deg', '--d': '-3s' } as CSSProperties}>
                <Icon id="t-x" />
              </span>
              <span className="tile brandtile float" style={{ '--x': '46%', '--y': '38%', '--r': '-4deg', '--d': '0s' } as CSSProperties}>
                <img src={withBase('/logo.png')} alt="" />
              </span>
              <span className="tile float" style={{ '--x': '58%', '--y': '4%', '--r': '8deg', '--d': '-2s' } as CSSProperties}>
                <Icon id="t-target" />
              </span>
              <span className="tile float" style={{ '--x': '70%', '--y': '34%', '--r': '-7deg', '--d': '-5s' } as CSSProperties}>
                <Icon id="t-scale" />
              </span>
            </div>
          </div>
        </section>
      </main>

      <footer>
        <div className="col">
          <span>{c.credit.copyright}</span>
          <span>{c.credit.mural}</span>
        </div>
      </footer>
    </>
  );
}

function CompareRow({ id, a, b, c }: { id: string; a: boolean; b: boolean; c: SiteContent }) {
  return (
    <>
      <span>
        {id}
        {a && !b ? <span className="regress">{c.screens.compare.regressed}</span> : null}
      </span>
      <span className={`v ${a ? 'pass' : 'fail'}`}>{a ? c.verdict.pass : c.verdict.fail}</span>
      <span className={`v ${b ? 'pass' : 'fail'}`}>{b ? c.verdict.pass : c.verdict.fail}</span>
    </>
  );
}
