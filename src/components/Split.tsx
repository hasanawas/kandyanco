import { Fragment } from "react";

// Renders a heading's words in masks so Motion can slide them up.
export function Split({ text }: { text: string }) {
  const lines = text.split("\n");
  return (
    <>
      {lines.map((line, li) => (
        <Fragment key={li}>
          {li > 0 && <br />}
          {line.split(" ").filter(Boolean).map((w, i) => (
            <Fragment key={i}>
              {i > 0 && " "}
              <span className="sw"><span>{w}</span></span>
            </Fragment>
          ))}
        </Fragment>
      ))}
    </>
  );
}
