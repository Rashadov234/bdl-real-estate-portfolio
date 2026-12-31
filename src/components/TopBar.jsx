import { OTHER_LANGUAGE, OTHER_LANGUAGE_NAME, getOtherLanguageUrl } from '../i18n/language.js';
import './TopBar.css';

/** Navy strip across the top of the page, with the link to the other language. */
export default function TopBar() {
  return (
    <div className="top-bar">
      <div className="top-bar__content">
        <a
          href={getOtherLanguageUrl()}
          lang={OTHER_LANGUAGE}
          // The hash may have changed since the first render.
          onClick={(event) => {
            event.currentTarget.href = getOtherLanguageUrl();
          }}
        >
          {OTHER_LANGUAGE_NAME}
        </a>
      </div>
    </div>
  );
}
