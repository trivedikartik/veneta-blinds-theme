  // Sections.tsx
  import 'keen-slider/keen-slider.min.css';

  import { useKeenSlider } from 'keen-slider/react';
  import React, { useEffect, useState } from 'react';
  // @ts-ignore
  import { Untabbable } from 'react-tabindex';
  import styled from 'styled-components';

  import { useService } from '@xstate/react';

  import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
  import { getStateKey } from '../../../helpers/getStateKey';
  import { getStates } from '../../../helpers/getStates';
  import { useDebounce } from '../../../hooks/useDebounce';
  import { useWindowSize } from '../../../hooks/useWindowSize';
  import { AddtoCartRibbon } from '../AddtoCartRibbon';
  import { Navigation, NavigationNextButton } from '../Navigation';
  import { ToolBar } from '../ToolBar';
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
    Transparency,
    Lining,
    LiningColour,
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
    PleatFinish,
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
    PullRod,
    PullRodColour,
    VenetianValance,
    WifiHub,
  } from './';
  import { SectionImage } from './SectionImage';
  import { SectionWrapper } from './SectionWrapper';
  import { getColourSample } from '../../../helpers/getColourSample';
  import {
    getPatternImages,
    getRollerDayNightPatternImages,
  } from '../../../helpers/getPatternImages';
  import { getDayColourSwatchUrl } from '../../../helpers/getDayColourSwatchUrl';
  import { BaseLiningImg } from '../../Icon/BaseLiningImg';
  import { BasePleatImg } from '../../Icon/BasePleatImg';
  import { BaseTransparencyImage } from '../../Icon/BaseTransparencyImage';
  import { BaseColourImage } from '../../Icon/BaseColourImage';
  import { BaseTransparency } from '../../Icon/Transperncy';
  import { Basecolour } from '../../Icon/Basecolour';
  import { BasePleat } from '../../Icon/BasePleat';
  import { BaseLining } from '../../Icon/BaseLining';
  import { WandOption } from './WandOption';
  import { WandColour } from './WandColour';

  type SectionSliderWrapperProps = {
    isLoading: boolean;
  };

  const SectionSliderWrapper = styled.div<SectionSliderWrapperProps>`
    width: 100%;
    /* Fixes FOUC */
    flex-wrap: ${({ isLoading }) => (isLoading ? 'wrap' : 'nowrap')};
    height: calc(70vh - 116);
    @media (min-width: 768px) {
      height: calc(100vh - 129px);
      border-bottom: none;
    }
  `;

  const SectionContentWrapper = styled.div`
    width: 100%;
    position: relative;
    padding: 36px 0 12px 0;
    border-image: linear-gradient(to right, #26375f 0%, #327388 100%) 1;
    border-bottom: 12px solid transparent;
    height: calc(100vh - 116px);

    @media (min-width: 768px) {
      padding: 0;
      border-bottom: none;
      height: calc(100vh - 129px);
    }
  `;

  const StyledProductSwatchImage = styled.div`
    position: relative;
    svg.zoom {
      position: absolute;
      top: 0px;
      width: 30px;
      right: 3px;
    }
  `;

  const StyledProductSwatch = styled.div`
    cursor: pointer;
    :not(:first-child) {
      border-top: 5px solid #d9d9d9;
    }

    img {
      // box-shadow: 0px 3px 6px #00000029;
      // border: 5px solid #D9D9D9;
      // background: #F4F4F4;
      // border-radius: 100%;
    }

    @media (max-width: 767px) {
      bottom: 10px;
      right: 15px;
    }
  `;

  interface CompletedStates {
    transparency: boolean;
    colour: boolean;
    pleatType: boolean;
    lining: boolean;
    liningColour: boolean;
  }

  interface CompletedStates1 {
    transparency: string;
    colour: string;
    pleatType: string;
    lining: string;
    liningColour: string;
  }

  export const Sections: React.FC = () => {
    const [state, send] = useService(productBuilderMachine);
    const stateKey = getStateKey(state.value);
    const states = getStates(state.context);
    const slideIndex = states.indexOf(stateKey);
    const [isLoading, setIsLoading] = useState<boolean>(true);
    const { productWithMeasurements } = state.context;
    const [pageLoading, setPageLoading] = useState<boolean>(true);

    // OLD SEARCH PARAMS LOGIC - restored from second document
    const [params, setParams] = useState({
      color: "",
      transparency: "",
      pleat: "",
      lining: ""
    });

    useEffect(() => {
      const searchParams = new URLSearchParams(window.location.search);
      setParams({
        color: searchParams.get("colour") || "",
        transparency: searchParams.get("transparency") || "",
        pleat: searchParams.get("pleatType") || "",
        lining: searchParams.get("lining") || "",
      });
    }, [state]);

    // Track completed states for interface only - CURTAIN ONLY (NEW LOGIC)
    const [completedStates, setCompletedStates] = useState<CompletedStates1>();

    const getCurrentSelection = (stateType: keyof CompletedStates): string => {
      if (state.context.products[0].type !== 'Curtain') {
        return '';
      }

      switch (stateType) {
        case 'transparency':
          return state.context.custom.transparency || '';
        case 'colour':
          return state.context.custom.colour
            ? state.context.custom.colour.split(': ')[1] ||
                state.context.custom.colour
            : '';
        case 'pleatType':
          return state.context.custom.pleatType || '';
        case 'lining':
          return state.context.custom.lining || '';
        case 'liningColour':
          return state.context.custom.liningColour
            ? state.context.custom.liningColour.split(': ')[1] ||
                state.context.custom.liningColour
            : '';
        default:
          return '';
      }
    };

    // Helper function to check if a step has a selection
    const hasSelection = (stateType: keyof CompletedStates): boolean => {
      const selection = getCurrentSelection(stateType);
      return selection !== '' && selection !== undefined && selection !== null;
    };

    useEffect(() => {
      if (state.context.products[0].type === 'Curtain') {
        console.log('Configuration Step - Full Context:', {
          currentStep: stateKey,
          customContext: state.context.custom,
          transparency: state.context.custom.transparency,
          colour: state.context.custom.colour,
          configuration: state.context.custom.configuration, // Add this for debugging
        });

        const selections = {
          transparency: getCurrentSelection('transparency'),
          colour: getCurrentSelection('colour'),
          pleatType: getCurrentSelection('pleatType'),
          lining: getCurrentSelection('lining'),
          liningColour: getCurrentSelection('liningColour'),
          currentStep: stateKey,
        };
        setCompletedStates(selections);
        console.log('Current Step Selections:', selections);
      }
    }, [
      state.context.custom.transparency,
      state.context.custom.colour,
      state.context.custom.pleatType,
      state.context.custom.lining,
      state.context.custom.liningColour,
      state.context.custom.configuration, // ✅ Add this
      state.context.custom.pullRod, // ✅ Add this
      stateKey,
      state.context.products[0].type,
    ]);

    // Function to determine if icon should be filled - CURTAIN ONLY (NEW LOGIC)
 const getIconState = (
  stateType: keyof CompletedStates,
  stateKey: string,
): boolean => {
  if (state.context.products[0].type !== 'Curtain') {
    return false;
  }

  const currentStateKey = getStateKey(state.value);

  // Updated step order to include liningColour
  const stepOrder = [
    'transparency',
    'colour', 
    'pleatType',
    'lining',
    'liningColour',
  ];
  
  const currentStepIndex = stepOrder.indexOf(currentStateKey);
  const targetStepIndex = stepOrder.indexOf(stateKey);

  // Special case for configuration step - show all completed selections
  if (currentStateKey === 'configuration') {
    return hasSelection(stateType);
  }

  // If current step index is not found, show completed selections
  if (currentStepIndex === -1) {
    return hasSelection(stateType);
  }

  // Key fix: If we're on the current step, show selection if it exists
  if (currentStateKey === stateKey) {
    return hasSelection(stateType);
  }

  // Key fix: Only show filled icons for steps that come BEFORE the current step AND have selections
  // This ensures that when you go back to transparency, color icon shows as default
  if (targetStepIndex < currentStepIndex && hasSelection(stateType)) {
    return true;
  }

  // Don't show filled icons for future steps or current step without selection
  return false;
};

    // Reset visited states when going back (but keep completed states)
    const handleBackClick = (): void => {
      if (state.context.products[0].type === 'Curtain') {
        // The actual state change will be handled in the useEffect above
        // This is just for triggering the back navigation
      }
    };

    if (pageLoading && slideIndex === 0 && productWithMeasurements != null) {
      send({ type: 'MEASURE_INSURANCE' });
      setPageLoading(false);
    }

    const [sliderRef, slider] = useKeenSlider<HTMLDivElement>({
      controls: false,
      vertical: false,
      breakpoints: {
        '(min-width: 768px)': {
          vertical: true,
        },
      },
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

    let currentColourName =
      typeof state.context.custom.colourNight !== 'undefined' &&
      stateKey === 'colourNight'
        ? state.context.custom.colourNight.split(': ')[1]
        : typeof state.context.custom.dayColour !== 'undefined' &&
          stateKey === 'dayColour'
        ? state.context.custom.dayColour.split(' (').shift() || ''
        : typeof state.context.custom.colourDay !== 'undefined' &&
          stateKey === 'colourDay'
        ? state.context.custom.colourDay.split(': ')[1]
        : typeof state.context.custom.colour !== 'undefined' &&
          stateKey === 'colour'
        ? state.context.custom.colour.split(': ')[1]
        : '';

    const colourSample = getColourSample(state.context, currentColourName);
    const patternUrl = getPatternImages(state);
    const nightPatternUrl = getRollerDayNightPatternImages(state);
    const dayHoneycombPatternUrl = getDayColourSwatchUrl(state);

    const currentColourSwatch = stateKey.includes('colourNight')
      ? nightPatternUrl
      : stateKey.includes('dayColour')
      ? dayHoneycombPatternUrl
      : patternUrl;

    const colourSwatchImage =
      colourSample && colourSample.featured_image
        ? colourSample.featured_image.src
        : currentColourSwatch;

    return (
      <SectionWrapper>
        <div
          style={{
            flex: windowWidth >= 768 ? '0 0 50%' : '0 0 auto',
            display: 'flex',
            flexWrap: 'wrap',
          }}
        >
          <SectionImage>
            <p>Image</p>
          </SectionImage>
          {state.context.products[0].type === 'Curtain' && (
            <div
              style={{
                textAlign: 'center',
                display: 'flex',
                flexDirection: 'column',
                flex:
                  windowWidth > 991
                    ? '0 0 auto'
                    : windowWidth < 768
                    ? '0 0 20%'
                    : '0 0 auto',
                width:
                  windowWidth > 991
                    ? windowHeight < 650
                      ? '20%'
                      : '185px'
                    : '90px',
                maxWidth: windowWidth > 991 ? '185px' : '90px',
                alignSelf: windowWidth > 991 ? 'baseline' : 'baseline',
              }}
            >
              <StyledProductSwatch>
                <StyledProductSwatchImage>
                  <div>
                    {/* Enhanced logic: URL params OR state logic with debug info */}
                    {(() => {
                      const hasUrlParam = params?.transparency?.length > 0;
                      const hasStateSelection = getIconState('transparency', 'transparency');
                      const shouldShow = hasUrlParam && hasStateSelection;
                      console.log('Transparency icon:', { hasUrlParam, hasStateSelection, shouldShow, paramValue: params?.transparency });
                      return shouldShow ? (
                        <BaseTransparency type={completedStates?.transparency || params?.transparency} />
                      ) : (
                        <BaseTransparencyImage />
                      );
                    })()}
                  </div>
                </StyledProductSwatchImage>
              </StyledProductSwatch>
              <StyledProductSwatch>
                <StyledProductSwatchImage>
                  {(() => {
                    const hasUrlParam = params?.color?.length > 0;
                    const hasStateSelection = getIconState('colour', 'colour');
                    const shouldShow = hasUrlParam && hasStateSelection;
                    
                    // Get the proper color value - prioritize state over URL params
                    let colorValue = completedStates?.colour;
                    if (!colorValue && params?.color) {
                      // If URL param has the format "Colour: Name", extract just the name
                      colorValue = params.color.includes(': ') ? params.color.split(': ')[1] : params.color;
                    }
                    
                    console.log('Color icon:', { 
                      hasUrlParam, 
                      hasStateSelection, 
                      shouldShow, 
                      rawParamValue: params?.color,
                      completedStateValue: completedStates?.colour,
                      finalColorValue: colorValue,
                      fullColorForComponent: completedStates?.colour || params?.color
                    });
                    
                    return shouldShow ? (
                      <Basecolour color={colorValue} />
                    ) : (
                      <BaseColourImage />
                    );
                  })()}
                </StyledProductSwatchImage>
              </StyledProductSwatch>
              <StyledProductSwatch>
                <StyledProductSwatchImage>
                  {(() => {
                    const hasUrlParam = params?.pleat?.length > 0;
                    const hasStateSelection = getIconState('pleatType', 'pleatType');
                    const shouldShow = hasUrlParam && hasStateSelection;
                    console.log('Pleat icon:', { hasUrlParam, hasStateSelection, shouldShow, paramValue: params?.pleat });
                    return shouldShow ? (
                      <BasePleat type={completedStates?.pleatType || params?.pleat} />
                    ) : (
                      <BasePleatImg />
                    );
                  })()}
                </StyledProductSwatchImage>
              </StyledProductSwatch>
              <StyledProductSwatch>
                <StyledProductSwatchImage>
                  {(() => {
                    const hasUrlParam = params?.lining?.length > 0;
                    const hasStateSelection = getIconState('lining', 'lining');
                    const shouldShow = hasUrlParam && hasStateSelection;
                    console.log('Lining icon:', { hasUrlParam, hasStateSelection, shouldShow, paramValue: params?.lining });
                    return shouldShow ? (
                      <BaseLining
                        type={completedStates?.pleatType || params?.pleat}
                        format={completedStates?.lining || params?.lining}
                        color={completedStates?.liningColour}
                      />
                    ) : (
                      <BaseLiningImg />
                    );
                  })()}
                </StyledProductSwatchImage>
              </StyledProductSwatch>
            </div>
          )}
        </div>
        <div style={{ flex: windowWidth >= 768 ? '0 0 50%' : '0 0 auto' }}>
          <SectionContentWrapper>
            <Navigation onBackClick={handleBackClick} />
            <ToolBar />
            <SectionSliderWrapper
              ref={sliderRef}
              className="keen-slider"
              isLoading={isLoading}
            >
              {states.map((value, index) => {
                const isCurrent =
                  typeof state.value === 'string'
                    ? state.matches(value)
                    : Object.keys(state.value).some(
                        stateValue => stateValue === value,
                      );

                console.log(states, isCurrent + '===' + index, 'value', value);
                return (
                  <Untabbable active={!isCurrent} key={value}>
                    <Section className="keen-slider__slide">
                      {isLoading && <p>Loading</p>}
                      {value === 'materialType' && <MaterialType />}
                      {value === 'frameStyle' && <FrameStyle />}
                      {value === 'colour' && <Colour />}
                      {value === 'pleatFinish' && <PleatFinish />}
                      {value === 'transparency' && <Transparency />}
                      {value === 'lining' && <Lining />}
                      {value === 'liningColour' && <LiningColour />}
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
                      {value === 'pullRod' && <PullRod />}
                      {value === 'pullRodColour' && <PullRodColour />}
                      {value === 'operation' && <Operation />}
                      {value === 'smartRelease' && <SmartRelease />}
                      {value === 'dayColour' && <DayColour />}
                      {value === 'fascia' && <Fascia />}
                      {value === 'wand_option' && <WandOption/>}
                      {value === 'wand_colour' && <WandColour />}
                    </Section>
                  </Untabbable>
                );
              })}
            </SectionSliderWrapper>
            <NavigationNextButton />
            <AddtoCartRibbon />
          </SectionContentWrapper>
        </div>
      </SectionWrapper>
    );
  };