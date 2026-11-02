import React from "react";
import { Composition, registerRoot } from "remotion";
import { GiveUpFilm } from "./Film";
import { TOTAL } from "./words";
const Root: React.FC = () => (
  <Composition id="GiveUp" component={GiveUpFilm} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
);
registerRoot(Root);
