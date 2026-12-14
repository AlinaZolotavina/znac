import { useId } from "react";
import GetInTouchIcon from "./GetInTouchIcon";

function GetInTouch({ onContactClick, theme = "main" }) {
  const titleId = useId();

  return (
    <section
      className={`get-in-touch-card get-in-touch-card_theme_${theme}`}
      aria-labelledby={titleId}
    >
      <div className="get-in-touch-card__content">
        <h2 className="section-title get-in-touch-card__title" id={titleId}>
          Have something to ask, share, or build together?
        </h2>
        <p className="get-in-touch-card__description">
          Whether it’s an idea, a question, or a project,{" "}
          <br className="get-in-touch-card__description-break" />
          feel free to reach out.
        </p>
        <button
          className="get-in-touch-card__button"
          type="button"
          aria-haspopup="dialog"
          onClick={onContactClick}
        >
          Get in touch <span aria-hidden="true">&#8594;</span>
        </button>
      </div>
      <GetInTouchIcon theme={theme} className="get-in-touch-card__image" />
    </section>
  );
}

export default GetInTouch;
