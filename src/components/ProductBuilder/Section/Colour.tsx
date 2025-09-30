import React from 'react';

import { useService } from '@xstate/react';
import styled from 'styled-components';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import {
  getColourFromColourTag,
  getColourOptions,
} from '../../../helpers/colour';
import { getBaseProductType } from '../../../helpers/getBaseProductType';
import { isCurrentState } from '../../../helpers/isCurrentState';
import { productHasVariantWithMaterialType } from '../../../helpers/material';
import { throwError } from '../../../helpers/throwError';
import { BaseProduct, ProductBuilderMachineEvent } from '../../../types';
import { Heading } from '../../Common/Heading';
import { Selector, SelectorColour } from '../../Common/Selector';
import { AddFreeSample } from './AddFreeSample';
// import { SectionContent } from './SectionContent';
import { getMaxHeight, getMaxWidth, getMinWidth } from '../../../helpers/metafields';
import { getBaseProduct } from '../../../helpers/getBaseProduct';
import { getAllowedValue } from '../../../helpers/measurements';

const hexSorter = require('hexsorter');

type OnClick = (
  colour: string,
  send: (event: ProductBuilderMachineEvent) => void,
  materialType: string,
  products: BaseProduct[],
) => () => void;

const onClick: OnClick = (colour, send, materialType, products) => () => {
  let rollerPremiumCorded = products && products.filter(ele =>
    ele.title?.toLowerCase()?.includes(`Material: ${materialType}`?.toLowerCase()) &&
    ele.title?.toLowerCase()?.replace("-", " ")?.includes(`${colour}`?.toLowerCase()) &&
    ele?.metafields?.supplier != undefined
  )
  if (window.location.pathname?.includes("/roller-premium") ||
    window.location.pathname?.includes("/roller-single") ||
    window.location.pathname?.includes("/roller-blind-essentials")
) {
    send({
      type: 'UPDATE_CUSTOM',
      custom: {
        colour,
        bracketColour: rollerPremiumCorded?.[0]?.metafields?.bracket_colour?.[0],
        componentsColour: rollerPremiumCorded?.[0]?.metafields?.components_colour?.[0],
        chainColour: rollerPremiumCorded?.[0]?.metafields?.chain_colour?.[0],
        bottomBarColour: rollerPremiumCorded?.[0]?.metafields?.bottom_bar_colour?.[0],
      },
    });
  } else {
    send({
      type: 'UPDATE_CUSTOM',
      custom: {
        colour,
      },
    });
  }
}

const Wrapper = styled.div`
  min-width: 300px;
  max-width: 100%;
  text-align: center;

  .keen-slider-selector__slide {
    // margin: 0 5px;
    min-width: 45px !important; 
    max-width: 45px !important;
  }

  @media (min-width: 1441px) {
    padding: 0px 52px;
    width: 100%;
  }

  @media (max-width: 1440px) {
    padding: 0px 25px;
  }

  @media (max-width: 767px) {
    .keen-slider-selector__slide {
       margin: 0px;
       min-width: 45px !important;
       max-width: 45px !important;
    } 
  }
`;

const Caption = styled.div`
  text-align: center;
  font: 300 14px / 20px Lato;
  letter-spacing: 0.28px;
  color: rgb(38, 55, 95);
  max-width: 100%;
  margin: 7px auto 7px;
  min-height: 20px;
`;

// const SaleWrapper = styled.span`
//   // "@media (min-width: 768px)": {
//     font-size: 12px;
//     color: #fff;
//     background: #ff007f;
//     width: 40px;
//     height: 40px;
//     display: inline-flex;
//     align-items: center;
//     justify-content: center;
//     // zIndex: 4;
//     position: relative;
//     border-radius: 50%;
//     transform: rotate(-40deg);
//     margin-right: 2px;
//   // }
// `;

// type OnMouseOver = (
//   colour: string,
//   send: (event: ProductBuilderMachineEvent) => void,
// ) => () => void;

// const onMouseOver: OnMouseOver = (colour, send) => () =>
//   send({
//     type: 'UPDATE_CUSTOM',
//     custom: {
//       colour,
//     },
//   });

export const Colour = () => {
  const [state, send] = useService(productBuilderMachine);
  const productType = getBaseProductType(state.context);
  const {
    custom: { measurements },
  } = state.context;

  const [width, height] = measurements
    ? (measurements as string).split('x').map(value => parseInt(value))
    : ['', ''];

  const baseProduct = getBaseProduct(state.context)
    ? getBaseProduct(state.context)
    : state.context.products[0];

  const minWidth = getMinWidth(baseProduct);
  const maxWidth = getMaxWidth(baseProduct);
  const maxHeight = getMaxHeight(
    baseProduct,
    getAllowedValue(width, minWidth, maxWidth),
  );

  const blindType =
    typeof productType === 'string' ? productType.toLowerCase() : 'blind';

  const captionProductType: string = blindType.includes('shutter')
    ? 'shutter'
    : blindType.includes('curtain')
      ? 'curtain'
      : 'blind';

  const {
    products,
    custom: { materialType, colour, lining },
  } = state.context;

  const productTypes = Array.from(
    new Set(
      products.map(product => {
        return product.type;
      }),
    ),
  );

  const productTypesWithoutMaterialType = [
    'Tecwood Plantation Shutter',
    'Venetian PVC Corded',
    'Venetian PVC Cordless',
    'Venetian Timber',
    'Venetian Timber Corded',
    'Venetian Timber Cordless',
    'Venetian Aluminium',
    'Roman Blinds Chain',
    'Roman Blinds Chainless',
    'Curtain',
    'Sheer Curtain',
  ];

  const useProductWithVariantMaterialType = !productTypesWithoutMaterialType.includes(
    productTypes[0],
  );

  const colourOptions: {
    name: string;
    code: string;
    featured_image: string;
    '25mm_swatch_url': string;
    '45mm_swatch_url': string;
  }[] = getColourOptions(
    useProductWithVariantMaterialType
      ? products.filter(productHasVariantWithMaterialType(materialType))
      : products,
  );

  let colourHexValues: string[] = colourOptions.map(colour => colour.code);
  var mostBright = hexSorter.sortColors(colourHexValues, 'mostBrightColor');

  let sortedOptions;
  /**
   * Sort array of objects based on another array
   */

  const mapOrder = (
    array: {
      name: string;
      code: string;
      featured_image: string;
      '25mm_swatch_url': string;
      '45mm_swatch_url': string;
    }[],
    order: string[],
    key: string,
  ) => {
    array.sort((a: any, b: any) => {
      const A = a[key];
      const B = b[key];
      return order.indexOf(A) > order.indexOf(B) ? 1 : -1;
    });
    return array;
  };

  sortedOptions = mapOrder(colourOptions, mostBright, 'code');

  if (isCurrentState('colour', state) && colourOptions.length === 0) {
    throwError(state);
  }

  return (
      <Wrapper>
        {/* <SectionContent> */}
        <Heading>Colour</Heading>
        <Caption>Choose colour of your {captionProductType}</Caption>
        <Selector isSlider={true} isColorPicker={true} isColorArrow={true}>
          {sortedOptions.map(option => {
            const isSelected = option.name === colour;
            return (
              <SelectorColour
                isSelected={isSelected}
                onClick={onClick(option.name, send, materialType, products)}
                key={option.name}
                colourName={option.name}
                colourCode={option.code}
                colourSwatch={option.featured_image}
              />
            );
          })}
        </Selector>

        <Caption>{getColourFromColourTag(colour || '')}</Caption>
        <AddFreeSample title={getColourFromColourTag(colour || '')} />
        {/* </SectionContent> */}
      </Wrapper>
  );
};


