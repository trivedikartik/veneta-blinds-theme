import { useKeenSlider } from 'keen-slider/react';
import React, { ReactNode, useEffect, useState } from 'react';
import styled from 'styled-components';

import { useDebounce } from '../../../hooks/useDebounce';
import { useWindowSize } from '../../../hooks/useWindowSize';
import { ArrowLeft, ArrowRight } from '../../Icon';

type Props = {
  children: ReactNode;
  isSlider?: boolean;
  isSingleOption?: boolean;
  isColorPicker?: boolean;
  isPanel?: boolean;
  isColorArrow?: boolean;
  isBracketOption?: boolean;
};

const Wrapper = styled.div<{
  isSlider?: boolean;
  isPanel?: boolean;
  isSingleOption?: boolean;
  isBracketOption?: boolean;
}>`
  display: flex;
  overflow: hidden;
  margin: 1rem auto;
  padding: 4px;
  width: 100%;

  ${({ isSlider }) => {
    if (isSlider) {
      return `
      max-width: 100%;
    `;
    }
    return `
        min-width: 300px;
        max-width: 65%;
        flex-wrap: wrap
      `;
  }};

  ${({ isSingleOption }) => {
    if (isSingleOption) {
      return `
      justify-content: center;
    `;
    }
  }};

  ${({ isPanel }) => {
    if (isPanel) {
      return `
      overflow-x: scroll;
      -webkit-overflow-scrolling: touch;
      max-width: 100%;
      flex-wrap: initial;
      &::-webkit-scrollbar {
        display: none;
      }
    `;
    }
  }};

  ${({ isBracketOption }) => {
    if (isBracketOption) return `
      min-width: 100% !important;
      justify-content: flex-start !important;
      gap: 10px !important;
    `
  }}

  @media (min-width: 768px) {
    justify-content: center;
    flex-wrap: wrap;
    width: 100%;
  }
`;

const StyledButtonsWrpper = styled.div`
  @media (min-width: 768px) {
    display: none;
  }
`;

const StyledLeftButton = styled.div<{ disabled?: boolean }>`
  width: 44px;
  z-index: 9;
  padding: 0;
  border: none;
  background: rgba(255, 255, 255, 0.7);
  position: absolute;
  left: 0;
  top: 13%;
  display: block;
  cursor: ${({ disabled }) => {
    return disabled ? `not-allowed; opacity: 0.5;` : `pointer`;
  }};
`;

const StyledRightButton = styled.div<{ disabled?: boolean }>`
  width: 44px;
  z-index: 9;
  padding: 0;
  border: none;
  background: rgba(255, 255, 255, 0.7);
  position: absolute;
  right: 0;
  top: 13%;
  display: block;
  cursor: ${({ disabled }) => {
    return disabled ? `not-allowed; opacity: 0.5;` : `pointer`;
  }};
`;

// This can potentially change to be a slider too
const Selector = ({
  children,
  isSlider,
  isPanel = false,
  isColorPicker,
  isColorArrow = false,
  isSingleOption,
  isBracketOption,
}: Props) => {
  const windowSize = useWindowSize();
  const [currentSlide, setCurrentSlide] = useState(0);
  const { width: windowWidth, height: windowHeight } = useDebounce(
    windowSize,
    200,
  );

  let slidesPerView: number;
  if (isColorPicker) {
    slidesPerView =
      windowWidth > 767
        ? Math.floor((windowWidth * 0.45) / 76)
        : Math.floor(windowWidth / 60);
  } else {
    slidesPerView = Math.max(Math.floor((windowWidth - 56) / 159), 2);
  }

  const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
    spacing: 4,
    slidesPerView: slidesPerView,
    loop: false,
    controls: true,
    mode: 'free',
    vertical: false,
    slides: '.keen-slider-selector__slide',
    breakpoints: {
      '(min-width: 768px)': {
        controls: false,
      },
    },
    slideChanged(s) {
      setCurrentSlide(s.details().relativeSlide);
    },
  });

  // Re-jig slider if window size changes
  useEffect(() => {
    if (slider === null || !sliderRef.current) return;
    slider.resize();

    if (windowWidth < 768) return;
    slider.destroy();
  }, [windowWidth, windowHeight, children, slider, sliderRef]);

  if (isSlider) {
    return (
      <Wrapper
        isSlider={true}
        ref={sliderRef}
        isSingleOption={isSingleOption}
        className="keen-slider"
        style={{ width: "100%", 
        justifyContent: "flex-start",
        padding: "0 50px", margin : 0}}
      >
        {children}
        {isColorArrow && slider !== null && (
          <StyledButtonsWrpper>
            <StyledLeftButton
              onClick={e => slider.prev()}
              disabled={currentSlide === 0}
            >
              <ArrowLeft />
            </StyledLeftButton>
            <StyledRightButton
              onClick={e => slider.next()}
              disabled={currentSlide === slider.details().size - slidesPerView}
            >
              <ArrowRight />
            </StyledRightButton>
          </StyledButtonsWrpper>
        )}
      </Wrapper>
    );
  }

  if (isPanel) {
    return (
      <Wrapper isPanel={true} isSlider={false} isSingleOption={isSingleOption}>
        {children}
      </Wrapper>
    );
  }

  return (
    <Wrapper isSlider={false} isSingleOption={isSingleOption} isBracketOption={isBracketOption}>
      {children}
    </Wrapper>
  );
};

export default Selector;
