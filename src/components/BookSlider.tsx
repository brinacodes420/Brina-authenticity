
import { useEffect, useRef } from "react";
import HTMLFlipBook from "react-pageflip";
import "../styles/bookslider.css";

const stages = [
  {
    number: "01",
    name: "Discovery & Planning",
    kicker: "STAGE ONE",
    category: "DISCOVER",
    description:
      "We start by understanding your idea, your goals and the people you want to reach. We define the product requirements, identify its essential features and establish a clear direction for the project.",
    artwork: "discovery",
  },
  {
    number: "02",
    name: "Design & Prototyping",
    kicker: "STAGE TWO",
    category: "DESIGN",
    description:
      "We turn the project direction into a considered digital experience. Through user journeys, wireframes, visual interfaces and interactive prototypes, we shape how the product will look, feel and work.",
    artwork: "design",
  },
  {
    number: "03",
    name: "Development",
    kicker: "STAGE THREE",
    category: "BUILD",
    description:
      "We bring the design to life through thoughtful engineering, responsive interfaces and reliable functionality. Every interaction is built with purpose and attention to detail.",
    artwork: "development",
  },
  {
    number: "04",
    name: "Testing & Launch",
    kicker: "STAGE FOUR",
    category: "REFINE",
    description:
      "We test, refine and polish the experience before it meets the world. The result is a purposeful digital product designed to work smoothly and stand the test of time.",
    artwork: "launch",
  },
];

type BookSliderProps = {
  activeIndex: number;
};

function BookSlider({ activeIndex }: BookSliderProps) {
  const bookRef = useRef<any>(null);

useEffect(() => {
  const pageFlip = bookRef.current?.pageFlip();

  if (!pageFlip) return;

  const targetPage = activeIndex + 1;
  const currentPage = pageFlip.getCurrentPageIndex();

  if (targetPage === currentPage) return;

  if (targetPage > currentPage) {
    pageFlip.flipNext();
  } else {
    pageFlip.flipPrev();
  }
}, [activeIndex]);

  return (
    <div className="brina-flipbook">
      <HTMLFlipBook
        ref={bookRef}
        width={520}
        height={700}
        size="stretch"
        minWidth={260}
        maxWidth={370}
        minHeight={351}
        maxHeight={500}
        maxShadowOpacity={0.5}
        drawShadow={true}
        showCover={true}
        showPageCorners={true}
        flippingTime={700}
        usePortrait={true}
        startPage={0}
        autoSize={false}
        mobileScrollSupport={true}
        clickEventForward={true}
        useMouseEvents={true}
        swipeDistance={30}
        disableFlipByClick={false}
        startZIndex={0}
        style={{}}
        className="brina-flipbook__book"
      >
        {/* Front cover */}
        <div className="page">
          <div className="page-content brina-book-cover">
            <div className="brina-book-cover__art">
              <div className="brina-cover-orbit brina-cover-orbit--one" />
              <div className="brina-cover-orbit brina-cover-orbit--two" />
              <span className="brina-cover-mark">b.</span>
            </div>

            <div className="brina-book-cover__info">
              <p className="brina-book-label">BRINA AUTHENTICITY</p>

              <h2>
                From concept
                <br />
                to <em>creation.</em>
              </h2>

              <p className="brina-book-cover__subtitle">
                The process behind purposeful digital experiences.
              </p>

              <span className="brina-book-cover__hint">
                Turn the page ↗
              </span>
            </div>
          </div>
        </div>

        {/* Process stages */}
        {stages.map((stage) => (
          <div className="page" key={stage.number}>
            <div className="page-content brina-book-page">
              <div
                className={`brina-book-art brina-book-art--${stage.artwork}`}
              >
                <span className="brina-book-art__number">
                  {stage.number}
                </span>

                <div className="brina-book-art__shape brina-book-art__shape--one" />
                <div className="brina-book-art__shape brina-book-art__shape--two" />
                <div className="brina-book-art__shape brina-book-art__shape--three" />
              </div>

              <div className="brina-book-info">
                <p className="brina-book-label">
                  {stage.kicker} <span>/ {stage.category}</span>
                </p>

                <h2 className="brina-book-title">
                  {stage.name}
                </h2>

                <p className="brina-book-description">
                  {stage.description}
                </p>

                <div className="brina-book-footer">
                  <span>BRINA AUTHENTICITY</span>
                  <span>{stage.number} — 04</span>
                </div>
              </div>
            </div>
          </div>
        ))}

        {/* Back cover */}
        <div className="page">
          <div className="page-content brina-book-cover brina-book-cover--back">
            <div className="brina-book-cover__art">
              <div className="brina-cover-orbit brina-cover-orbit--one" />
              <div className="brina-cover-orbit brina-cover-orbit--two" />
              <span className="brina-cover-mark">b.</span>
            </div>

            <div className="brina-book-cover__info">
              <p className="brina-book-label">BRINA AUTHENTICITY</p>

              <h2>
                Built to solve.
                <br />
                <em>Designed to last.</em>
              </h2>

              <p className="brina-book-cover__subtitle">
                Curiosity. Intention. Authenticity.
              </p>
            </div>
          </div>
        </div>
      </HTMLFlipBook>
    </div>
  );
}

export default BookSlider;
