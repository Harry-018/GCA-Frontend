import { Link } from "react-router-dom";
import { FAQ_LANDING_PAGE_PATHS } from "../lib/faqLinks.js";

const LINK_PATTERN = /\[([^\]\n]+)\]\(([^)\s]+)\)/g;

const FaqAnswer = ({ answer = "", interactive = true }) => {
  const text = String(answer ?? "");
  const nodes = [];
  let lastIndex = 0;

  for (const match of text.matchAll(LINK_PATTERN)) {
    const [marker, label, path] = match;

    if (!FAQ_LANDING_PAGE_PATHS.has(path)) continue;
    if (match.index > lastIndex) {
      nodes.push(text.slice(lastIndex, match.index));
    }

    nodes.push(
      <Link
        key={`${path}-${match.index}`}
        to={path}
        onClick={(event) => {
          if (!interactive) {
            event.preventDefault();
            return;
          }

          window.scrollTo({ top: 0, behavior: "smooth" });
        }}
        className="font-[PoppinsBold] text-parent-green underline underline-offset-2 hover:text-parent-accent"
      >
        {label}
      </Link>,
    );

    lastIndex = match.index + marker.length;
  }

  if (lastIndex < text.length) {
    nodes.push(text.slice(lastIndex));
  }

  return <>{nodes}</>;
};

export default FaqAnswer;
