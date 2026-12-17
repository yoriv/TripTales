import { useMemo, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BudgetPicker } from "../components/share/BudgetPicker";
import { FormField } from "../components/share/FormField";
import { MoodPicker } from "../components/share/MoodPicker";
import { PhotoUploader } from "../components/share/PhotoUploader";
import { TagPicker } from "../components/share/TagPicker";
import { Icon } from "../components/ui/Icon";
import { ThemeToggle } from "../components/ui/ThemeToggle";
import { useToast } from "../context/ToastProvider";
import { useTrips } from "../context/TripStore";
import { copy } from "../data/copy";
import {
  MAX_PHOTOS,
  OPINION_MAX,
  SKIP_TIP_MAX,
  TITLE_MAX,
  firstErrorField,
  validateDraft,
} from "../lib/validation";
import type { ShareDraft } from "../types";

const EMPTY_DRAFT: ShareDraft = {
  destination: "",
  title: "",
  name: "",
  photos: [],
  opinion: "",
  mood: null,
  tags: [],
  skipTip: "",
  budget: null,
};

/** Shared markup wrapper for each numbered form section. */
function FormSection({
  number,
  id,
  title,
  children,
}: {
  number: string;
  id: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="form-card" aria-labelledby={id}>
      <header className="form-card__head">
        <span className="step-chip" aria-hidden="true">
          {number}
        </span>
        <h2 className="form-card__title" id={id}>
          {title}
        </h2>
      </header>
      <div className="form-card__body">{children}</div>
    </section>
  );
}

function counterClass(length: number, max: number): string {
  if (length >= max) return "char-counter is-full";
  if (length > max * 0.9) return "char-counter is-near";
  return "char-counter";
}

export function SharePage() {
  const { destinations, publish } = useTrips();
  const { pushToast } = useToast();
  const navigate = useNavigate();

  const [draft, setDraft] = useState<ShareDraft>(EMPTY_DRAFT);
  const [submitted, setSubmitted] = useState(false);
  const [publishing, setPublishing] = useState(false);

  const errors = useMemo(() => (submitted ? validateDraft(draft) : {}), [submitted, draft]);
  const errorMessages = useMemo(
    () => Array.from(new Set(Object.values(errors).filter((message): message is string => Boolean(message)))),
    [errors]
  );

  function setField<K extends keyof ShareDraft>(key: K, value: ShareDraft[K]) {
    setDraft((previous) => ({ ...previous, [key]: value }));
  }

  const describedBy = (field: keyof ShareDraft, withHint = false) => {
    const ids: string[] = [];
    if (withHint) ids.push(`field-${field}-hint`);
    if (errors[field]) ids.push(`field-${field}-error`);
    return ids.length ? ids.join(" ") : undefined;
  };

  const focusFirstError = (field: string) => {
    window.requestAnimationFrame(() => {
      const container = document.getElementById(`field-${field}`);
      if (!container) return;
      container.scrollIntoView({ behavior: "smooth", block: "center" });
      const target = container.querySelector<HTMLElement>(
        "input:not([type='file']), textarea, button, [tabindex='0']"
      );
      window.setTimeout(() => target?.focus({ preventScroll: true }), 340);
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (publishing) return;

    setSubmitted(true);
    const nextErrors = validateDraft(draft);
    const firstError = firstErrorField(nextErrors);
    if (firstError) {
      focusFirstError(firstError);
      return;
    }
    if (!draft.mood || !draft.budget) return;

    setPublishing(true);
    // A small beat so publishing feels deliberate (no backend yet).
    await new Promise((resolve) => window.setTimeout(resolve, 650));

    publish({
      destinationName: draft.destination,
      title: draft.title,
      name: draft.name,
      photos: draft.photos.map((photo, index) => ({
        src: photo.src,
        alt:
          photo.alt.trim() ||
          `${draft.title.trim() || "Trip photo"} — photo ${index + 1} from ${draft.destination.trim()}`,
      })),
      opinion: draft.opinion,
      mood: draft.mood,
      tags: draft.tags,
      skipTip: draft.skipTip,
      budget: draft.budget,
    });

    pushToast(copy.share.success);
    navigate("/");
  };

  const handleReset = () => {
    if (!window.confirm(copy.share.resetConfirm)) return;
    setDraft(EMPTY_DRAFT);
    setSubmitted(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <div className="page share-page page-enter">
      <header className="share-topbar">
        <Link to="/" className="icon-btn" aria-label={copy.common.back}>
          <Icon name="arrowLeft" size={20} />
        </Link>
        <ThemeToggle />
      </header>

      <div className="share-intro">
        <p className="eyebrow">{copy.share.eyebrow}</p>
        <h1 className="display-title display-title--xl">{copy.share.heading}</h1>
        <p className="lede">{copy.share.intro}</p>
      </div>

      {submitted && errorMessages.length > 0 && (
        <div className="form-alert" role="alert">
          <Icon name="alert" size={19} />
          <div>
            <strong>{copy.share.errorSummary}</strong>
            <ul>
              {errorMessages.map((message) => (
                <li key={message}>{message}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <form className="share-form" onSubmit={handleSubmit} noValidate>
        <FormSection number="01" id="section-place" title={copy.share.sections.place}>
          <FormField
            anchorId="field-destination"
            htmlFor="destination"
            label={copy.share.destination.label}
            hint={copy.share.destination.hint}
            error={errors.destination}
          >
            <input
              id="destination"
              className="input"
              type="text"
              list="destination-list"
              value={draft.destination}
              onChange={(event) => setField("destination", event.target.value)}
              placeholder={copy.share.destination.placeholder}
              maxLength={48}
              autoComplete="off"
              aria-invalid={Boolean(errors.destination)}
              aria-describedby={describedBy("destination", true)}
            />
            <datalist id="destination-list">
              {destinations.map((destination) => (
                <option key={destination.id} value={destination.name} />
              ))}
            </datalist>
            <div className="quick-picks">
              <p className="quick-picks__label">{copy.share.destination.quickLabel}</p>
              <div className="quick-picks__row">
                {destinations.map((destination) => {
                  const active =
                    draft.destination.trim().toLowerCase() === destination.name.toLowerCase();
                  return (
                    <button
                      key={destination.id}
                      type="button"
                      className={`quick-chip${active ? " is-active" : ""}`}
                      aria-pressed={active}
                      onClick={() => setField("destination", active ? "" : destination.name)}
                    >
                      <Icon name="mapPin" size={12} strokeWidth={2.2} />
                      {destination.name}
                    </button>
                  );
                })}
              </div>
            </div>
          </FormField>

          <FormField
            anchorId="field-name"
            htmlFor="name"
            label={copy.share.name.label}
            hint={copy.share.name.hint}
            error={errors.name}
          >
            <input
              id="name"
              className="input"
              type="text"
              value={draft.name}
              onChange={(event) => setField("name", event.target.value)}
              placeholder={copy.share.name.placeholder}
              maxLength={40}
              autoComplete="name"
              aria-invalid={Boolean(errors.name)}
              aria-describedby={describedBy("name", true)}
            />
          </FormField>
        </FormSection>

        <FormSection number="02" id="section-story" title={copy.share.sections.story}>
          <FormField
            anchorId="field-title"
            htmlFor="title"
            label={copy.share.title.label}
            error={errors.title}
            aside={
              <span className={counterClass(draft.title.length, TITLE_MAX)}>
                {draft.title.length}
                <span> / {TITLE_MAX}</span>
              </span>
            }
          >
            <input
              id="title"
              className="input"
              type="text"
              value={draft.title}
              onChange={(event) => setField("title", event.target.value)}
              placeholder={copy.share.title.placeholder}
              maxLength={TITLE_MAX}
              aria-invalid={Boolean(errors.title)}
              aria-describedby={describedBy("title")}
            />
          </FormField>

          <FormField
            anchorId="field-photos"
            label={copy.share.photos.label}
            error={errors.photos}
            aside={
              <span className={counterClass(draft.photos.length, MAX_PHOTOS)}>
                {copy.share.photos.counter(draft.photos.length)}
              </span>
            }
          >
            <PhotoUploader
              photos={draft.photos}
              onChange={(photos) => setField("photos", photos)}
              error={errors.photos}
            />
          </FormField>

          <FormField
            anchorId="field-opinion"
            htmlFor="opinion"
            label={copy.share.opinion.label}
            error={errors.opinion}
            aside={
              <span className={counterClass(draft.opinion.length, OPINION_MAX)} aria-live="polite">
                {draft.opinion.length}
                <span> / {OPINION_MAX}</span>
              </span>
            }
          >
            <textarea
              id="opinion"
              className="input textarea"
              rows={6}
              value={draft.opinion}
              onChange={(event) => setField("opinion", event.target.value)}
              placeholder={copy.share.opinion.placeholder}
              maxLength={OPINION_MAX}
              aria-invalid={Boolean(errors.opinion)}
              aria-describedby={describedBy("opinion")}
            />
          </FormField>
        </FormSection>

        <FormSection number="03" id="section-vibe" title={copy.share.sections.vibe}>
          <FormField
            anchorId="field-mood"
            label={copy.share.mood.label}
            hint={copy.share.mood.hint}
            error={errors.mood}
          >
            <MoodPicker value={draft.mood} onChange={(mood) => setField("mood", mood)} />
          </FormField>

          <FormField
            anchorId="field-tags"
            label={copy.share.tags.label}
            hint={copy.share.tags.hint}
            error={errors.tags}
          >
            <TagPicker value={draft.tags} onChange={(tags) => setField("tags", tags)} />
          </FormField>

          <FormField
            anchorId="field-skipTip"
            htmlFor="skipTip"
            label={copy.share.skipTip.label}
            hint={copy.share.skipTip.hint}
            error={errors.skipTip}
            optional
            aside={
              <span className={counterClass(draft.skipTip.length, SKIP_TIP_MAX)}>
                {draft.skipTip.length}
                <span> / {SKIP_TIP_MAX}</span>
              </span>
            }
          >
            <textarea
              id="skipTip"
              className="input textarea"
              rows={3}
              value={draft.skipTip}
              onChange={(event) => setField("skipTip", event.target.value)}
              placeholder={copy.share.skipTip.placeholder}
              maxLength={SKIP_TIP_MAX}
              aria-invalid={Boolean(errors.skipTip)}
              aria-describedby={describedBy("skipTip", true)}
            />
          </FormField>
        </FormSection>

        <FormSection number="04" id="section-money" title={copy.share.sections.money}>
          <FormField
            anchorId="field-budget"
            label={copy.share.budget.label}
            hint={copy.share.budget.hint}
            error={errors.budget}
          >
            <BudgetPicker value={draft.budget} onChange={(budget) => setField("budget", budget)} />
          </FormField>
        </FormSection>

        <div className="share-submit">
          <button
            type="submit"
            className="btn btn--primary btn--lg btn--block"
            disabled={publishing}
            aria-busy={publishing}
          >
            {publishing ? (
              <>
                <span className="spinner" aria-hidden="true" />
                {copy.share.submitting}
              </>
            ) : (
              <>
                <Icon name="sparkle" size={19} />
                {copy.share.submit}
              </>
            )}
          </button>
          <button
            type="button"
            className="btn btn--ghost btn--sm"
            onClick={handleReset}
            disabled={publishing}
          >
            {copy.share.reset}
          </button>
        </div>
      </form>
    </div>
  );
}
