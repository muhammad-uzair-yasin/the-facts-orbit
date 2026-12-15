import React from "react";
import { Composition, registerRoot } from "remotion";
import { SleepFilm } from "./Film";
import { TOTAL } from "./words";
const Root: React.FC = () => (
  <Composition id="Sleep3AM" component={SleepFilm} durationInFrames={TOTAL} fps={30} width={1920} height={1080} />
);
registerRoot(Root);
