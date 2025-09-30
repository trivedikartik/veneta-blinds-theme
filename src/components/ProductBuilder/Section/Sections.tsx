import styled from 'styled-components';
import React, { useEffect, useState } from 'react';

// keen-slider
import 'keen-slider/keen-slider.min.css';
import { useKeenSlider } from 'keen-slider/react';

// @ts-ignore
import { Untabbable } from 'react-tabindex';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getStateKey } from '../../../helpers/getStateKey';
import { getStates } from '../../../helpers/getStates';
import { useDebounce } from '../../../hooks/useDebounce';
import { useWindowSize } from '../../../hooks/useWindowSize';
// import { AddtoCartRibbon } from '../AddtoCartRibbon';
import { Navigation, NavigationNextButton } from '../Navigation';
// import { ToolBar } from '../ToolBar';
import {
  BladeSize,
  BottomRailColour,
  BracketColour,
  CellDesign,
  ChainColour,
  ChainPosition,
  ChainRelease,
  ChainType,
  Colour,
  ColourDay,
  ColourNight,
  CommonValance,
  Complete,
  Configuration,
  DayColour,
  DayFabricPosition,
  DesignerTape,
  DriveControl,
  ExtensionPole,
  Fascia,
  Fitting,
  FrameStyle,
  HoldDownBrackets,
  LiftPosition,
  LightGuards,
  Lining,
  MaterialType,
  MaterialTypeDay,
  MaterialTypeNight,
  MeasureInsurance,
  Measurements,
  MountingSurface,
  NumberOfPanels,
  Operation,
  PanelConfiguration,
  PleatType,
  PowerSupply,
  RailColour,
  RemoteControl,
  RollDirection,
  RoomName,
  Section,
  Shipping,
  SlatSize,
  SmartRelease,
  StackSide,
  TiltControl,
  TiltPosition,
  Track,
  TrackColour,
  VenetianValance,
  WifiHub,
} from './';
import { SectionImage } from './SectionImage';
import { SectionWrapper } from './SectionWrapper';
import { SummaryWrapper } from '../SummaryWrapper';
import { getFormatedPrice } from '../../../helpers/getFormatedPrice';
import { ProductWithMeasurements, TWindow } from '../../../types';
// import { getShippingOptions } from '../../../helpers/shipping';

type SectionSliderWrapper = {
  isLoading: boolean;
};

const SectionSliderWrapper = styled.div<SectionSliderWrapper>`
  width: 100%;
  /* Fixes FOUC */
  height: 74vh;
  position: relative;
  flex-wrap: ${({ isLoading }) => (isLoading ? 'wrap' : 'nowrap')};
  display: flex;

  @media (min-width: 768px) {
    border-bottom: none;
  }

  @media (min-width: 768px) and (max-width: 1023px) {
    height: 100%;
  }

  @media (max-width: 767px) {
    width: 100%;
    height: 100% !important;
    display: flex;
    flex-direction: row;
    align-items: baseline;
    padding-bottom: 0px;
    height: 450px !important;
  }
`;

const SectionContentWrapper = styled.div`
  width: 100%;
  position: relative;
  padding: 36px 0 12px 0;
  border-image: linear-gradient(to right, #26375f 0%, #327388 100%) 1;
  border-bottom: 12px solid transparent;
  height: 450px;

  @media (min-width: 768px) {
    padding: 10px 0 0;
    width: 50%;
    border-bottom: none;
    height: 100%;
    display: flex;
    flex-direction: column;
  }
  @media (min-width: 768px) and (max-width: 1023px) {
    height: 705px;
  }
  @media (max-width: 1023px) { 
    width: 100%;
  }
  
  @media (max-width: 767px) {
    padding: 0;
    height: 100%;
  }
`;

const StyledProductPriceWrapper = styled.div<{ price: string }>`
   width: calc(100% - 120px);
   margin: 0 1rem;
   z-index: 4;

   span {
    width: auto;
    background-color: #fbd402;
    border-radius: 40px;
    border: 5px solid #ffffff;
    padding: 6px 1rem;
    font-size: var(--bs-h4);
    line-height: 22px;
    font-weight: var(--heading-font-weight);
    font-family: var(--bs-font);
    display: flex;
    flex-direction: column;
    align-items: center;
   }

   visibility: ${({ price }) => (price ? 'visible' : 'hidden')};

   @media (min-width: 768px) {
     height: calc(100% - 225px);
     width: auto;
     order: 2;

     span {
      top: 100%;
      position: relative;
     }
   }

   @media (min-width: 1024px){
    position: absolute;
    left: 48.7%;
    transform: translateX(-50%);
    visibility: visible;
    
    span {
      top: 46%;
      position: relative;
    }
  }

  @media (max-width: 1440px){    
    span {
      top: 75%;
      position: relative;
    }
  }

  @media (max-width: 1199px){    
    span {
      top: 110%;
      position: relative;
    }
  }

  @media (max-width: 1023px) {
    height: auto;
    width: auto;
    order: unset;
    
    span {
      top: -10px;
      font-size: var(--bs-h6);
    }
  }
  @media (max-width: 767px) {
    height: 0;
  }
`;

const ProgressbarWrapper = styled.div`
  display: flex;
  flex-direction: column;
  position: absolute;
  bottom: -15px;
  left: 50%;
  transform: translateX(-50%);

  @media (max-width: 767px) {
    bottom: 60px;
  }
`;

const Dots = styled.div`
  display: flex;
  padding: 10px 0 5px;
  justify-content: center;

  .dot {
    border: none;
    width: 10px;
    height: 10px;
    background: #c5c5c5;
    border-radius: 50%;
    margin: 0 5px;
    padding: 5px;
    cursor: pointer;
  }

  .dot:focus {
    outline: none;
  }

  .dot.active {
    background: #000;
  }
`;

const PageIndex = styled.span`
  display: flex;
  padding: 0 0 10px;
  justify-content: center;
`;

export const Sections = () => {
  const [state, send] = useService(productBuilderMachine);
  const stateKey = getStateKey(state.value);
  const states = getStates(state.context);
  const slideIndex = states.indexOf(stateKey);
  const [isLoading, setIsLoading] = useState(true);
  const { custom, productWithMeasurements } = state.context;
  const [pageLoading, setPageLoading] = useState(true);
  const [currentSlide, setCurrentSlide] = useState(0);

  if (pageLoading && slideIndex === 0 && productWithMeasurements != null) {
    send({ type: 'MEASURE_INSURANCE' });
    setPageLoading(false);
  }

  const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
    initial: 0,
    slideChanged(s) {
      setCurrentSlide(s.details().relativeSlide)
    },
    controls: false,
    vertical: false,
    // breakpoints: {
    //   '(min-width: 768px)': {
    //     vertical: true,
    //   },
    // },
    mounted: slider => setIsLoading(false),
  });

  const windowSize = useWindowSize();
  const { width: windowWidth, height: windowHeight } = useDebounce(
    windowSize,
    200,
  );

  // Re-jig slider if window size changes
  useEffect(() => {
    if (slider === null || !sliderRef.current) return;
    slider.resize();
  }, [windowWidth, windowHeight, slider, sliderRef]);

  // Move to slide if slideIndex changes
  useEffect(() => {
    if (slider === null || !sliderRef.current) return;
    slider.resize();
    slider.moveToSlide(slideIndex);
    setPageLoading(false);
  }, [slideIndex, slider, sliderRef]);

  let displayPrice = 0;
  let measureInsurancePrice = (custom.measureInsurancePrice || 0) as number;
  let fasciaPrice = (custom.fasciaPrice || 0) as number;
  let smartReleasePrice = (custom.smartReleasePrice || 0) as number;
  let lightGuardPrice = (custom.lightGuardPrice || 0) as number;
  let honeycombVerticalCentreOpeningSurchargePrice = (custom.honeycombVerticalCentreOpeningSurchargePrice ||
    0) as number;
  let venetianValancePrice = (custom.venetianValancePrice || 0) as number;
  let trackPrice = (custom.trackPrice || 0) as number;
  let extensionPolePrice = (custom.extensionPolePrice || 0) as number;
  let stainlessSteelChainPrice = (custom.stainlessSteelChainPrice ||
    0) as number;
  let highestPrice = 0;

  if (
    productWithMeasurements !== null &&
    productWithMeasurements.data &&
    productWithMeasurements.data.length > 1 &&
    window.location.pathname.includes('roller-day-night') === false
  ) {
    const airFreight = productWithMeasurements.data.filter(
      (product: ProductWithMeasurements) =>
        product.attributes.freight === 'air',
    );
    highestPrice = parseFloat(airFreight[0].attributes.price) * 100;
    highestPrice =
      custom.configuration && custom.configuration.includes('Centre Opening')
        ? highestPrice * 2
        : highestPrice;
  } else if (
    productWithMeasurements !== null &&
    productWithMeasurements.data &&
    productWithMeasurements.data.length === 1 &&
    window.location.pathname.includes('roller-day-night') === false
  ) {
    highestPrice =
      parseFloat(productWithMeasurements.data[0].attributes.price) * 100;
    highestPrice =
      custom.configuration && custom.configuration.includes('Centre Opening')
        ? highestPrice * 2
        : highestPrice;
  } else if (
    productWithMeasurements !== null &&
    productWithMeasurements.data &&
    window.location.pathname.includes('roller-day-night') === true
  ) {
    // old code 15 apr display price show with extra 10$
    // const shippingOptions = getShippingOptions(state.context);

    // let airPrice: number = 1000,
    //   seaPrice: number = 1000;

    // shippingOptions.forEach(option => {
    //   if (option.freight === 'air')
    //     airPrice = airPrice + parseFloat(option.price) * 100;
    //   if (option.freight === 'sea')
    //     seaPrice = seaPrice + parseFloat(option.price) * 100;
    // });
    // if (airPrice > 0) {
    //   highestPrice = airPrice;
    // } else {
    //   highestPrice = seaPrice;
    // }
    let dayNightBracketsPrice = 0;
    const _window = window as TWindow;
    if (_window.dayNightBrackets !== undefined && window.location.pathname.includes('roller-day-night')) {
      dayNightBracketsPrice = _window.dayNightBrackets[0].first_available_variant.price;
    }
    const airFreight = productWithMeasurements.data.filter(
      (product: ProductWithMeasurements) =>
        product.attributes.freight === 'air',
    );
    highestPrice = parseFloat(airFreight[0].attributes.price) * 100;
    highestPrice =
      custom.configuration && custom.configuration.includes('Centre Opening')
        ? highestPrice * 2
        : highestPrice;
    highestPrice =
      window.location.pathname.includes('roller-day-night')
        ? highestPrice + (parseFloat(airFreight[1].attributes.price) * 100) + dayNightBracketsPrice
        : highestPrice;
  }

  let blindPrice =
    custom.dynamicPrice > 0
      ? ((custom.dynamicPrice * 100) as number)
      : highestPrice;

  displayPrice =
    measureInsurancePrice +
    fasciaPrice +
    smartReleasePrice +
    lightGuardPrice +
    venetianValancePrice +
    extensionPolePrice +
    trackPrice +
    stainlessSteelChainPrice +
    honeycombVerticalCentreOpeningSurchargePrice +
    blindPrice;

  const price =
    displayPrice > 0 === true && !state.matches('complete')
      ? displayPrice.toString()
      : '';

  return (
    <SectionWrapper>
      <SectionImage>
        <p>Image</p>
      </SectionImage>
      {displayPrice > 0 && state?.event?.type !== 'COMPLETE' && state?.event?.type !== 'ADD_TO_CART'
        && state?.event?.type !== 'done.invoke.productBuilder.complete.loading:invocation[0]'
        ? <StyledProductPriceWrapper price={price}>
          <span>{getFormatedPrice((displayPrice / 100).toString())}</span>
        </StyledProductPriceWrapper>
        : <></>}
      <SectionContentWrapper>
        {/* <ToolBar /> */}
        {/* <NavigationNextButton /> */}
        <SectionSliderWrapper
          ref={sliderRef}
          className="keen-slider"
          isLoading={isLoading}
          style={{ overflow: 'hidden' }}
        >
          {slider &&
            <ProgressbarWrapper>
              <Dots>
                {[...Array(slider.details().size).keys()].map((id) => {
                  return (
                    <button
                      key={id}
                      // onClick={() => {
                      //   slider.moveToSlideRelative(id)
                      // }}
                      className={"dot" + (currentSlide === id ? " active" : "")}
                    />
                  )
                })}
              </Dots>
              <PageIndex>{`${currentSlide + 1} of ${slider.details().size}`}</PageIndex>
            </ProgressbarWrapper>
          }
          <NavigationNextButton />
          {states.map(value => {
            const isCurrent =
              typeof state.value === 'string'
                ? state.matches(value)
                : Object.keys(state.value).some(
                  stateValue => stateValue === value,
                );
            return (
              <Untabbable active={!isCurrent} key={value}>
                <Section className="keen-slider__slide">
                  {isLoading && <p>Loading</p>}
                  {value === 'materialType' && <MaterialType />}
                  {value === 'frameStyle' && <FrameStyle />}
                  {value === 'colour' && <Colour />}
                  {value === 'lining' && <Lining />}
                  {value === 'cellDesign' && <CellDesign />}
                  {value === 'driveControl' && <DriveControl />}
                  {value === 'fitting' && <Fitting />}
                  {value === 'measurements' && <Measurements />}
                  {value === 'colourDay' && <ColourDay />}
                  {value === 'colourNight' && <ColourNight />}
                  {value === 'dayFabricPosition' && <DayFabricPosition />}
                  {value === 'stackSide' && <StackSide />}
                  {value === 'measureInsurance' && <MeasureInsurance />}
                  {value === 'powerSupply' && <PowerSupply />}
                  {value === 'remoteControl' && <RemoteControl />}
                  {value === 'liftPosition' && <LiftPosition />}
                  {value === 'railColour' && <RailColour />}
                  {value === 'mountingSurface' && <MountingSurface />}
                  {value === 'extensionPole' && <ExtensionPole />}
                  {value === 'roomName' && <RoomName />}
                  {value === 'shipping' && <Shipping />}
                  {value === 'complete' && <Complete />}
                  {value === 'numberOfPanels' && <NumberOfPanels />}
                  {value === 'panelConfiguration' && <PanelConfiguration />}
                  {value === 'bladeSize' && <BladeSize />}
                  {value === 'slatSize' && <SlatSize />}
                  {value === 'tiltControl' && <TiltControl />}
                  {value === 'tiltPosition' && <TiltPosition />}
                  {value === 'designerTape' && <DesignerTape />}
                  {value === 'materialTypeDay' && <MaterialTypeDay />}
                  {value === 'materialTypeNight' && <MaterialTypeNight />}
                  {value === 'rollDirection' && <RollDirection />}
                  {value === 'wifiHub' && <WifiHub />}
                  {value === 'chainPosition' && <ChainPosition />}
                  {value === 'chainRelease' && <ChainRelease />}
                  {value === 'chainType' && <ChainType />}
                  {value === 'chainColour' && <ChainColour />}
                  {value === 'lightGuards' && <LightGuards />}
                  {value === 'venetianValance' && <VenetianValance />}
                  {value === 'commonValance' && <CommonValance />}
                  {value === 'bracketColour' && <BracketColour />}
                  {value === 'bottomRailColour' && <BottomRailColour />}
                  {value === 'holdDownBrackets' && <HoldDownBrackets />}
                  {value === 'pleatType' && <PleatType />}
                  {value === 'configuration' && <Configuration />}
                  {value === 'track' && <Track />}
                  {value === 'trackColour' && <TrackColour />}
                  {value === 'operation' && <Operation />}
                  {value === 'smartRelease' && <SmartRelease />}
                  {value === 'dayColour' && <DayColour />}
                  {value === 'fascia' && <Fascia />}
                </Section>
              </Untabbable>
            );
          })}
        </SectionSliderWrapper>
        {/* <AddtoCartRibbon /> */}
        <Navigation />
        {state.matches('complete') ? <></> : <SummaryWrapper />}
        {/* <ToolBar /> */}
      </SectionContentWrapper>
    </SectionWrapper>
  );
};
