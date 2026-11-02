import React from "react";
import { Composition, registerRoot } from "remotion";
import { DrainFilm } from "./Film";
import { TOTAL } from "./words";
const Root: React.FC = () => (
  <Composition id="Drain" component={DrainFilm} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
);
registerRoot(Root);
