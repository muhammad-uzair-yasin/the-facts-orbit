import React from "react";
import { Composition, registerRoot } from "remotion";
import { KindStrongFilm } from "./Film";
import { TOTAL } from "./words";
const Root: React.FC = () => (
  <Composition id="KindStrong" component={KindStrongFilm} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
);
registerRoot(Root);
