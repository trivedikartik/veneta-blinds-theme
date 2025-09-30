import React from 'react';
import styled from 'styled-components';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getBaseProductType } from '../../../helpers/getBaseProductType';
import { getFormatedPrice } from '../../../helpers/getFormatedPrice';
import { getProductHelpTextConfig } from '../../../helpers/getProductHelpTextConfig';
import { getProductType } from '../../../helpers/getProductType';
import { getStateKey } from '../../../helpers/getStateKey';
import { isRollerDayNight } from '../../../helpers/isRollerDayNight';
import { getShippingOptions } from '../../../helpers/shipping';
import { useDebounce } from '../../../hooks/useDebounce';
import { useWindowSize } from '../../../hooks/useWindowSize';
import { ProductWithMeasurements } from '../../../types';
import { HelpTooltip, ProductSummary } from '../../Icon';
import { HelpTextModal } from '../HelpTextModal/HelpTextModal';
import { ProductSummaryModel } from '../ProductSummaryModal/ProductSummaryModal';

const StyledWrapper = styled.div`
  width: 100%;
  display: flex;
  flex-direction: row;
  position: absolute;
  padding: 0 12px;
  top: -24px;
  align-items: center;

  @media (min-width: 768px) {
    width: 200px;
    flex-direction: column;
    height: 100%;
    top: 0;
    left: -100px;
    padding: 8% 0;
  }
`;

const StyledProductSummary = styled.span`
  flex: 0 1 44px;
  width: 44px;
  height: 44px;
  z-index: 999;
  padding: 0;
  border: none;
  cursor: pointer;

  @media (min-width: 768px) {
    margin: 0.5rem 0;
    width: 48px;
    position: relative;
  }
`;

const StyledProductSummaryText = styled.span`
  position: absolute;
  text-transform: uppercase;
  vertical-align: middle;
  line-height: 48px;
  padding-left: 5px;
  font-size: 14px;
  color: #327388;
`;

const StyledProductPriceWrapper = styled.div<{ price: string }>`
  width: calc(100% - 120px);
  margin: 0 1rem;
  z-index: 999;
  span {
    width: auto;
    background-color: #fbd402;
    border-radius: 40px;
    border: 5px solid #ffffff;
    padding: 6px 1rem;
    font: normal normal bold 18px/22px Lato;
  }

  visibility: ${({ price }) => (price ? 'visible' : 'hidden')};

  @media (min-width: 768px) {
    height: calc(100% - 136px);
    width: auto;
    order: 2;

    span {
      top: 100%;
      position: relative;
    }
  }
`;

export const ToolBar = () => {
  const [state] = useService(productBuilderMachine);
  const [isProductSummaryModel, setIsProductSummaryModel] = React.useState(
    false,
  );
  const [isHelpTextModal, setIsHelpTextModal] = React.useState(false);
  const windowSize = useWindowSize();
  const { width: windowWidth } = useDebounce(windowSize, 200);

  const { custom, productWithMeasurements, wandblack, wandwhite } = state.context;
  const stateKey = getStateKey(state.value);
  const summaryProductType = getProductType(state.context);
  const productType = getBaseProductType(state.context);
  const description = getProductHelpTextConfig(productType, stateKey);

  const openProductSummaryModel = () => {
    setIsProductSummaryModel(true);
  };

  const closeProductSummaryModel = () => {
    setIsProductSummaryModel(false);
  };

  const openHelpTextModal = () => {
    if (description) setIsHelpTextModal(true);
  };

  const closeHelpTextModal = () => {
    setIsHelpTextModal(false);
  };

  let displayPrice = 0;
  let measureInsurancePrice = (custom.measureInsurancePrice || 0) as number;
  let fasciaPrice = (custom.fasciaPrice || 0) as number;
  let smartReleasePrice = (custom.smartReleasePrice || 0) as number;
  let lightGuardPrice = (custom.lightGuardPrice || 0) as number;
  let honeycombVerticalCentreOpeningSurchargePrice = (custom.honeycombVerticalCentreOpeningSurchargePrice ||
    0) as number;
  let venetianValancePrice = (custom.venetianValancePrice || 0) as number;
  // Calculate wand colour price dynamically from variant data
  const getWandColourPrice = () => {
    // Use stored price if available, otherwise calculate from variant data
    if (custom.wand_colour_price && custom.wand_colour_price > 0) {
      console.log(`🔧 ToolBar Using stored wand price: ${custom.wand_colour_price}`);
      return custom.wand_colour_price;
    }
    
    if (!custom.wand_colour || custom.wand_colour === 'no') return 0;
    
    const selectedWand = custom.wand_colour === 'white' ? wandwhite : wandblack;
    if (selectedWand?.[0]?.variants?.[0]) {
      console.log(`🔧 ToolBar Calculating wand price from variant data: ${selectedWand[0].variants[0].price}`);
      return selectedWand[0].variants[0].price;
    }
    return 0;
  };
  
  let wandColourPrice = getWandColourPrice();
  let trackColourPrice = (custom.track_colour_price || 0) as number;
  let trackPrice = (custom.trackPrice || 0) as number;
  
  // Fix dual track pricing: Use track colour price if available, otherwise use basic track price
  if (trackColourPrice > 0) {
    console.log(`🔧 ToolBar Track pricing fix: trackPrice=${trackPrice}, trackColourPrice=${trackColourPrice}`);
    trackPrice = 0; // Zero out basic track price since track colour price includes it
    console.log(`✅ ToolBar After fix: trackPrice=${trackPrice}, trackColourPrice=${trackColourPrice}`);
  }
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
    const shippingOptions = getShippingOptions(state.context);

    let airPrice: number = 1000,
      seaPrice: number = 1000;

    shippingOptions.forEach(option => {
      if (option.freight === 'air')
        airPrice = airPrice + parseFloat(option.price) * 100;
      if (option.freight === 'sea')
        seaPrice = seaPrice + parseFloat(option.price) * 100;
    });
    if (airPrice > 0) {
      highestPrice = airPrice;
    } else {
      highestPrice = seaPrice;
    }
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
    wandColourPrice +
    trackColourPrice +
    blindPrice;

  // Do not display price in complete step.
  const price =
    displayPrice > 0 === true && !state.matches('complete')
      ? displayPrice.toString()
      : '';

  return (
    <StyledWrapper>
      <StyledProductSummary onClick={openProductSummaryModel}>
        <ProductSummary /> {/* svg */}
        {windowWidth > 1200 && (
          <StyledProductSummaryText>Summary</StyledProductSummaryText>
        )}
      </StyledProductSummary>
      <StyledProductPriceWrapper price={price}>
        <span>{getFormatedPrice((displayPrice / 100).toString())}</span>
      </StyledProductPriceWrapper>
      {description && windowWidth < 768 && (
        <StyledProductSummary onClick={openHelpTextModal}>
          <HelpTooltip />
        </StyledProductSummary>
      )}
      <ProductSummaryModel
        modalIsOpen={isProductSummaryModel}
        openModal={openProductSummaryModel}
        closeModal={closeProductSummaryModel}
        productType={
          summaryProductType
            ? summaryProductType
            : productType
            ? productType
            : ''
        }
      />
      <HelpTextModal
        modalIsOpen={isHelpTextModal}
        openModal={openHelpTextModal}
        closeModal={closeHelpTextModal}
        description={description}
      />
    </StyledWrapper>
  );
};
