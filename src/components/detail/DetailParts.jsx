// Building blocks shared by every detail page (case studies and the internship
// page), so they all follow the same structure and the home page design system:
// back link, header (status, title, summary, main links, visual), key facts,
// sections, then the previous/next navigation.
import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { FaArrowLeft, FaArrowUpRightFromSquare } from 'react-icons/fa6';
import useReveal from '../../hooks/useReveal';
import '../../pages/detail.css';

export function DetailPage({ children }) {
  const rootRef = useRef(null);
  useReveal(rootRef);
  return <div className="detail" ref={rootRef}>{children}</div>;
}

export function BackLink({ to, atEnd = false, children }) {
  return (
    <div className={atEnd ? 'wrap detail-back detail-end' : 'wrap detail-back'}>
      <Link className="back-link" to={to}>
        <FaArrowLeft aria-hidden="true" />
        {children}
      </Link>
    </div>
  );
}

// Button-styled link to another site or a PDF. `label` is the accessible name
// and must say that it opens in a new tab.
export function ExternalButton({ href, label, primary = false, children }) {
  return (
    <a
      className={`btn ${primary ? 'btn-primary' : 'btn-secondary'}`}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
    >
      {children}
      <FaArrowUpRightFromSquare aria-hidden="true" />
    </a>
  );
}

export function Facts({ items }) {
  return (
    <dl className="facts">
      {items.map((item) => (
        <div key={item.label} className="fact">
          <dt>{item.label}</dt>
          <dd>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}

export function DetailHeader({ status, live = false, title, meta, context, summary = [], actions, visual, facts }) {
  return (
    <section className="detail-header" aria-labelledby="detail-title">
      <div className={visual ? 'wrap detail-header-grid detail-header-grid--visual' : 'wrap detail-header-grid'}>
        <div className="detail-copy">
          {status && (
            <p className="chip" data-enter style={{ '--d': '0ms' }}>
              <span className={live ? 'dot dot-accent' : 'dot'} aria-hidden="true" />
              {status}
            </p>
          )}
          <h1 id="detail-title" className="detail-title" data-enter style={{ '--d': '60ms' }}>{title}</h1>
          {meta && <p className="detail-meta" data-enter style={{ '--d': '100ms' }}>{meta}</p>}
          {context && <p className="detail-context" data-enter style={{ '--d': '130ms' }}>{context}</p>}
          {summary.length > 0 && (
            <div className="detail-summary" data-enter style={{ '--d': '160ms' }}>
              {summary.map((paragraph) => <p key={paragraph.slice(0, 40)}>{paragraph}</p>)}
            </div>
          )}
          {actions && <div className="action-row" data-enter style={{ '--d': '220ms' }}>{actions}</div>}
        </div>
        {visual && <div className="detail-visual" data-enter style={{ '--d': '140ms' }}>{visual}</div>}
      </div>
      {facts && <div className="wrap"><Facts items={facts} /></div>}
    </section>
  );
}

// Wrap all Sections of a page in <Sections> so their grounds alternate.
export function Sections({ children }) {
  return <div className="detail-sections">{children}</div>;
}

export function Section({ id, kicker, title, lead, hiddenTitle = false, children }) {
  return (
    <section className="detail-section" aria-labelledby={id}>
      <div className="wrap">
        {hiddenTitle ? (
          <h2 id={id} className="visually-hidden">{title}</h2>
        ) : (
          <header className="section-head">
            {kicker && <p className="section-kicker">{kicker}</p>}
            <h2 id={id}>{title}</h2>
            {lead && <p className="section-lead">{lead}</p>}
          </header>
        )}
        {children}
      </div>
    </section>
  );
}

// Closing box (callout or links) as its own section.
export function Callout({ id, kicker, title, children }) {
  return (
    <section className="detail-section" aria-labelledby={id}>
      <div className="wrap">
        <div className="callout-box">
          {kicker && <p className="section-kicker">{kicker}</p>}
          <h2 id={id}>{title}</h2>
          {children}
        </div>
      </div>
    </section>
  );
}

export function CardGrid({ columns, children }) {
  return <div className={columns ? `card-grid card-grid--${columns}` : 'card-grid'}>{children}</div>;
}

export function Card({ label, title, featured = false, children }) {
  return (
    <article className={featured ? 'card card--featured' : 'card'}>
      {label && <p className="card-label">{label}</p>}
      <h3>{title}</h3>
      {children}
    </article>
  );
}

export function Points({ items, columns = false }) {
  return (
    <ul className={columns ? 'point-list point-list--columns' : 'point-list'}>
      {items.map((item) => <li key={item}>{item}</li>)}
    </ul>
  );
}

export function Tags({ items, label }) {
  return (
    <ul className="tag-list" aria-label={label}>
      {items.map((item) => <li key={item} className="tag">{item}</li>)}
    </ul>
  );
}

export function TagGroups({ groups }) {
  return (
    <div className="tag-groups">
      {groups.map((group) => (
        <div key={group.label} className="tag-group">
          <h3>{group.label}</h3>
          <Tags items={group.items} />
        </div>
      ))}
    </div>
  );
}

// A real step-by-step sequence: the only place numbers are shown.
export function Steps({ items }) {
  return (
    <ol className="steps">
      {items.map((step, index) => (
        <li key={step.title} className="step">
          <span className="step-number" aria-hidden="true">{index + 1}</span>
          <h3>{step.title}</h3>
          <p>{step.text}</p>
        </li>
      ))}
    </ol>
  );
}

// A chain of stages joined by arrows. Items are strings or
// { title, detail, text, tags }. `row` lays short chains out left to right on wide screens.
export function Flow({ label, items, row = false }) {
  return (
    <ol className={row ? 'flow flow--row' : 'flow'} aria-label={label}>
      {items.map((item) => {
        const stage = typeof item === 'string' ? { title: item } : item;
        return (
          <li key={stage.title} className="flow-item">
            <div>
              <span className="flow-title">{stage.title}</span>
              {stage.detail && <span className="flow-detail">{stage.detail}</span>}
              {stage.text && <span className="flow-text">{stage.text}</span>}
              {stage.tags && <Tags items={stage.tags} />}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
