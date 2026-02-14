import React, { useState, useMemo } from "react";
import { AnimatePresence, LayoutGroup } from "framer-motion";
import Nav from "./Component/Nav";
import Curtain from "./Component/Curtain";
import Fall from "./Component/Fall";
import Assemble from "./Component/Assemble";
import Para from "./Component/Para";

const text = "D-codeverse";

const getRandom = (min, max) => Math.random() * (max - min) + min;

const App = () => {
  const [showCurtain, setShowCurtain] = useState(true);
  const [isAssembled, setIsAssembled] = useState(false);

  // Stable random values
  const charData = useMemo(() => {
    return text.split("").map(() => ({
      randomX: getRandom(-600, 600),
      randomRotate: getRandom(-120, 120),
    }));
  }, []);

  return (
    <div className="w-full bg-zinc-300">
      <Nav />

      <AnimatePresence>
        {showCurtain && <Curtain onOpen={() => setShowCurtain(false)} />}
      </AnimatePresence>

      {!showCurtain && (
        <>
          {/* HERO SECTION */}
          <div className="h-screen overflow-hidden">
            <LayoutGroup>
              {isAssembled ? (
                <Assemble text={text} onToggle={() => setIsAssembled(false)} />
              ) : (
                <Fall
                  text={text}
                  charData={charData}
                  onToggle={() => setIsAssembled(true)}
                />
              )}
            </LayoutGroup>
          </div>

          {/* SCROLL SECTION */}
          <Para />
        </>
      )}
    </div>
  );
};

export default App;
