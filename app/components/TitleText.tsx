import { Fragment } from "react";

/* Az „AI-birodalom” típusú, rövid előtagú szavak ne törjenek el a kötőjelnél. */
const SHORT_PREFIX = /((?<=^|[\s-])\p{L}{1,4}-\p{L}+)/gu;

export function TitleText({ children }: { children: string }) {
  return children.split(SHORT_PREFIX).map((part, index) =>
    index % 2 === 1 ? (
      <span className="no-break" key={index}>{part}</span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
