import React from "react";
import { Composition, registerRoot } from "remotion";
import { MorningFilm } from "./Film";
import { TOTAL } from "./words";
const Root: React.FC = () => (
  <Composition id="Morning" component={MorningFilm} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
);
registerRoot(Root);
