import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/layout/Container";
import { site } from "@/lib/site";
import type { AnswerHub } from "./hubs";
import styles from "./blog.module.css";

const LINKED_COPY = /(Tax Disputes, Investigations & Litigation service|\bContact\b|02 97394837|0410 588536)/g;

function ArticleCopy({ text }: { text: string }) {
  return text.split(LINKED_COPY).map((part, index) => {
    if (part === "Tax Disputes, Investigations & Litigation service") {
      return <Link key={`${part}-${index}`} href="/services/tax-disputes-ato">{part}</Link>;
    }
    if (part === "Contact") {
      return <Link key={`${part}-${index}`} href="/contact">{part}</Link>;
    }
    if (part === "02 97394837") {
      return <a key={`${part}-${index}`} href={site.contact.phoneHref}>{part}</a>;
    }
    if (part === "0410 588536") {
      return <a key={`${part}-${index}`} href={site.contact.mobileHref}>{part}</a>;
    }
    return part;
  });
}

export function HubArticle({ hub }: { hub: AnswerHub }) {
  const contents = [
    ...hub.sections.map(({ id, heading }) => ({ id, label: heading })),
    { id: "comparison", label: hub.table.caption },
    { id: "common-questions", label: "Common questions" },
    { id: "sources", label: "Official sources" },
  ];

  return (
    <>
      <section className={`scheme-espresso ${styles.hero}`}>
        <Container>
          <nav aria-label="Breadcrumb" className={styles.breadcrumb}>
            <Link href="/">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/blog">Blog</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page">{hub.breadcrumb}</span>
          </nav>
          <p className={styles.kicker}>{hub.kicker}</p>
          <h1 className={styles.articleTitle}>{hub.title}</h1>
          <p className={styles.heroMeta}>
            By {hub.author}
            <span aria-hidden="true"> · </span>
            Published <time dateTime={hub.published}>20 December 2026</time>
            <span aria-hidden="true"> · </span>
            Approx. {hub.readingMinutes} min read
          </p>
        </Container>
      </section>
      <section className={`scheme-cream ${styles.readingSection}`}>
        <Container>
          <div className={styles.readingGrid}>
            <aside className={styles.contents}>
              <nav aria-label="In this guide">
                <h2>In this guide</h2>
                <ol>
                  {contents.map(({ id, label }) => (
                    <li key={id}>
                      <a href={`#${id}`}>{label}</a>
                    </li>
                  ))}
                </ol>
              </nav>
              <Link href="/blog" className={styles.backLink}>
                ← All guides
              </Link>
              <Link href="/services" className={styles.backLink}>
                All services
              </Link>
            </aside>
            <article className={styles.article}>
              <div className={styles.answer} aria-labelledby="first-answer">
                <p className={styles.topic} id="first-answer">
                  Direct answer
                </p>
                <p>{hub.lead}</p>
              </div>
              <details className={styles.mobileContents}>
                <summary>
                  In this guide <span aria-hidden="true">＋</span>
                </summary>
                <nav aria-label="Article sections">
                  <ol>
                    {contents.map(({ id, label }) => (
                      <li key={id}>
                        <a href={`#${id}`}>{label}</a>
                      </li>
                    ))}
                  </ol>
                </nav>
              </details>
              <p>
                This guide is general information for readers in Australia. It is
                not tax, legal, superannuation or financial advice for your
                circumstances.
              </p>
              {hub.sections.map((section) => (
                <section key={section.id}>
                  <h2 id={section.id}>{section.heading}</h2>
                  <p><ArticleCopy text={section.answer} /></p>
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}><ArticleCopy text={paragraph} /></p>
                  ))}
                </section>
              ))}
              <h2 id="comparison">{hub.table.caption}</h2>
              <div className={styles.tableWrap}>
                <table>
                  <thead>
                    <tr>
                      {hub.table.headers.map((header) => (
                        <th key={header} scope="col">
                          {header}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {hub.table.rows.map((row) => (
                      <tr key={row[0]}>
                        {row.map((cell, index) =>
                          index === 0 ? (
                            <th key={cell} scope="row">
                              {cell}
                            </th>
                          ) : (
                            <td key={cell}>{cell}</td>
                          ),
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <h2 id="common-questions">Common questions</h2>
              {hub.faqs.map((item) => (
                <div key={item.question}>
                  <h3>{item.question}</h3>
                  <p>{item.answer}</p>
                </div>
              ))}
              <h2 id="next-step">Need help understanding the next step?</h2>
              <p>
                If you would like help reviewing the documents in front of you,{" "}
                <Link href="/contact">book a conversation with MS Accountants</Link>
                . Start with the notice or fund records and the relevant dates.
              </p>
              <p>
                General information only. Tax, superannuation and legal outcomes
                depend on the facts, the applicable law and the documents
                involved. Obtain advice for your circumstances before acting.
              </p>
              <p>
                {hub.related.map((item, index) => (
                  <span key={item.href}>
                    {index > 0 ? " · " : null}
                    <Link href={item.href}>{item.label}</Link>
                  </span>
                ))}
              </p>
              <section id="sources" className={styles.sources} aria-labelledby="sources-heading">
                <h2 id="sources-heading">Official sources</h2>
                <p>
                  Australian Taxation Office guidance supporting this article.
                  Read the current source and check the document or fund records
                  before relying on a deadline.
                </p>
                <ul>
                  {hub.sources.map(({ title, href }) => (
                    <li key={href}>
                      <a href={href}>
                        {title}
                        <span className={styles.sourceLabel}>Australian Taxation Office</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </section>
              <figure className={styles.editorialImage}>
                <Image
                  src={hub.image}
                  width={1600}
                  height={900}
                  sizes="(max-width: 767px) 100vw, 700px"
                  alt={hub.imageAlt}
                />
                <figcaption>Editorial illustration.</figcaption>
              </figure>
              <Link href="/blog" className={styles.readLink}>
                Explore all guides <span aria-hidden="true">←</span>
              </Link>
            </article>
          </div>
        </Container>
      </section>
    </>
  );
}
