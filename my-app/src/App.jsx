import { useEffect, useRef } from "react";
import gsap from "gsap";
import "./App.css";

function App() {
  const fsRef = useRef(null);
  const elemRef = useRef(null);

  useEffect(() => {
    const tl = gsap.timeline();

    // Black slides up
    tl.to(
      fsRef.current,
      {
        y: "-100%", // move up completely
        duration: 2,
        ease: "expo.inOut",
      },
      0
    ); // start at same time

    // Green grows with black
    tl.to(
      elemRef.current,
      {
        height: "100%",
        duration: 2,
        ease: "expo.inOut",
      },
      0
    ); // start at same time
  }, []);

  return (
    <div className="main">
      <div ref={fsRef} className="fs"></div>
      <div ref={elemRef} className="elem"></div>
    </div>
  );
}

export default App;
