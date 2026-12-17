import { Link } from "react-router-dom";
import { copy } from "../../data/copy";
import type { DestinationStats } from "../../types";
import { Avatar } from "../ui/Avatar";
import { Icon } from "../ui/Icon";
import { Reveal } from "../ui/Reveal";

export function TipList({ tips }: { tips: DestinationStats["tips"] }) {
  return (
    <section className="section" aria-labelledby="tips-heading">
      <Reveal>
        <header className="section-head">
          <p className="eyebrow">{copy.destination.tipsEyebrow}</p>
          <h2 className="section-head__title" id="tips-heading">
            {copy.destination.tipsHeading}
          </h2>
          <p className="section-head__sub">{copy.destination.tipsSub}</p>
        </header>
      </Reveal>

      {tips.length === 0 ? (
        <p className="muted-note">{copy.destination.noTips}</p>
      ) : (
        <div className="tip-list">
          {tips.map((tip, index) => (
            <Reveal key={`${tip.postId}-${index}`} delay={Math.min(index, 4) * 70}>
              <article className="tip-card">
                <div className="tip-card__top">
                  <span className="skip-chip">
                    <Icon name="close" size={11} strokeWidth={2.8} />
                    {copy.common.skipIt}
                  </span>
                  <span className="tip-card__rank" aria-hidden="true">
                    {String(index + 1).padStart(2, "0")}
                  </span>
                </div>
                <p className="tip-card__text">“{tip.text}”</p>
                <footer className="tip-card__foot">
                  <Avatar author={tip.author} size={28} />
                  <span className="tip-card__author">
                    <strong>{tip.author.name}</strong>
                    <small>{tip.postTitle}</small>
                  </span>
                  <Link
                    to="/"
                    state={{ postId: tip.postId }}
                    className="tip-card__link"
                    aria-label={`${copy.destination.openTale}: ${tip.postTitle}`}
                  >
                    <Icon name="arrowRight" size={17} />
                  </Link>
                </footer>
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}
