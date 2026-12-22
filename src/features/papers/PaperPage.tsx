import { docsUrl } from "@jagger-ui/urls";
import { renderSectionBlock } from "@jagger-ui/components/editorial/PaperBlocks";
import PaperInlineText from "@jagger-ui/components/editorial/PaperInlineText";
import { Fragment, useEffect, useState } from "react";
import { renderInteractiveAfterBlock } from "./interactive/Erdos558InteractiveRegistry";
import { renderErdos273InteractiveAfterBlock } from "./interactive/Erdos273InteractiveRegistry";
import { renderErdos195InteractiveAfterBlock } from "./interactive/erdos195/Erdos195InteractiveRegistry";
import {
  Link,
  Navigate,
  useNavigate,
  useParams,
  useLocation,
} from "react-router-dom";
import { getPaperBySlug, sourceDocuments } from "../../content/papers";
import { docHref } from "../../content/editorial";
import ImageViewer from "@jagger-ui/components/editorial/ImageViewer";
import EditorialHeader from "@jagger-ui/components/editorial/EditorialHeader";
import { usePapersTheme } from "@jagger-ui/hooks/usePapersTheme";
import { usePapersScrollTop } from "@jagger-ui/hooks/usePapersScrollTop";
function PaperPage() {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { hash } = useLocation();
  const [searchQuery, setSearchQuery] = useState("");
  const [openImage, setOpenImage] = useState<null | {
    alt: string;
    caption: string;
    image: string;
  }>(null);
  const paper = getPaperBySlug(slug);
  const { theme, toggleTheme } = usePapersTheme();
  usePapersScrollTop();
  useEffect(() => {
    if (!paper || !hash) return;
    const id = decodeURIComponent(hash.slice(1));
    if (paper.sections.some((section) => section.id === id)) {
      requestAnimationFrame(() =>
        document.getElementById(id)?.scrollIntoView(),
      );
    } else if (
      sourceDocuments
        .find((source) => source.slug === slug)
        ?.sections.some((section) => section.id === id)
    ) {
      window.location.replace(docHref(paper.slug, id));
    }
  }, [hash, paper, slug, navigate]);
  if (!paper) {
    return <Navigate to="/" replace />;
  }
  return (
    <div className={`papers-page papers-page--${theme}`}>
      <EditorialHeader
        mode="papers"
        projectSlug={paper.slug}
        hasDocs={paper.hasDocs !== false}
        query={searchQuery}
        onQueryChange={setSearchQuery}
        onSearchSubmit={(query) => {
          const trimmedQuery = query.trim();
          navigate(
            trimmedQuery
              ? `/?q=${encodeURIComponent(trimmedQuery)}`
              : "/",
          );
        }}
        theme={theme}
        onThemeToggle={toggleTheme}
      />

      <main className="paper-main">
        <article className="paper-document">
          <header className="paper-title-block">
            <Link to="/" className="paper-back-link">
              Jagger Papers
            </Link>
            <p className="papers-kicker">{paper.categories.join(" / ")}</p>
            <h1>{paper.title}</h1>
            <p className="paper-subtitle">
              <PaperInlineText text={paper.subtitle} />
            </p>
            <div className="paper-byline">
              <span>{paper.authors.join(", ")}</span>
              <span>{paper.date}</span>
              {paper.hasDocs !== false ? (
                <a href={docsUrl(`/${paper.slug}`)}>Project documentation</a>
              ) : null}
              <a href={paper.repoUrl} target="_blank" rel="noreferrer">
                Source repository
              </a>
            </div>
            <div className="paper-tag-row paper-tag-row--title">
              {paper.tags.map((tag) => (
                <span key={tag}>{tag}</span>
              ))}
            </div>
          </header>

          <section
            className="paper-abstract"
            aria-labelledby="paper-abstract-title"
          >
            <h2 id="paper-abstract-title">Abstract</h2>
            <p>
              <PaperInlineText text={paper.abstract} />
            </p>
          </section>

          {paper.previewImage ? (
            <figure className="paper-device-figure">
              <button
                type="button"
                className="paper-device-figure__image-button"
                onClick={() => {
                  setOpenImage({
                    alt: paper.previewAlt ?? "Paper preview",
                    caption: paper.previewCaption ?? paper.title,
                    image: paper.previewImage ?? "",
                  });
                }}
              >
                <img src={paper.previewImage} alt={paper.previewAlt} />
              </button>
              <figcaption>
                <PaperInlineText
                  text={paper.previewCaption ?? paper.previewAlt}
                />
              </figcaption>
            </figure>
          ) : null}

          <div className="paper-layout">
            <aside className="paper-toc" aria-label="Paper sections">
              <strong>Contents</strong>
              {paper.sections.map((section) => (
                <a key={section.id} href={`#${section.id}`}>
                  {section.eyebrow ? `${section.eyebrow}. ` : null}
                  {section.title}
                </a>
              ))}
              {paper.actionLinks?.length ? (
                <div className="paper-action-links">
                  {paper.actionLinks.map((link) => (
                    <a
                      key={link.href}
                      href={link.href}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <strong>{link.label}</strong>
                      {link.description ? (
                        <span>{link.description}</span>
                      ) : null}
                    </a>
                  ))}
                </div>
              ) : null}
            </aside>

            <div className="paper-body">
              {paper.sections.map((section) => (
                <section
                  key={section.id}
                  id={section.id}
                  className="paper-section"
                >
                  {section.eyebrow ? (
                    <p className="paper-section__eyebrow">{section.eyebrow}</p>
                  ) : null}
                  <h2>{section.title}</h2>
                  {section.blocks.map((block, index) => (
                    <Fragment key={`block-wrap-${section.id}-${index}`}>
                      {renderSectionBlock(
                        block,
                        index,
                        paper.audioSamples,
                        setOpenImage,
                      )}
                      {renderInteractiveAfterBlock(paper.slug, section.id, index)}
                      {renderErdos273InteractiveAfterBlock(paper.slug, section.id, index)}
                      {renderErdos195InteractiveAfterBlock(paper.slug, section.id, index)}
                    </Fragment>
                  ))}
                </section>
              ))}
            </div>
          </div>
        </article>
      </main>
      {openImage ? (
        <ImageViewer
          alt={openImage.alt}
          caption={openImage.caption}
          image={openImage.image}
          onClose={() => setOpenImage(null)}
        />
      ) : null}
    </div>
  );
}
export default PaperPage;
