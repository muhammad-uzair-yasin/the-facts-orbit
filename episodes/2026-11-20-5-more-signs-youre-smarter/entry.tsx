import React from "react";
import { Composition, registerRoot } from "remotion";
import { Smarter2Film } from "./Film";
import { TOTAL } from "./words";
const Root: React.FC = () => (
  <Composition id="Smarter2" component={Smarter2Film} durationInFrames={TOTAL} fps={30} width={1080} height={1920} />
);
registerRoot(Root);
