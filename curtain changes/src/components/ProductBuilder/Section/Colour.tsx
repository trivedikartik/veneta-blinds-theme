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
import { productHasVariantWithMaterialType, productHasVariantWithTransparencyType } from '../../../helpers/material';
import { throwError } from '../../../helpers/throwError';
import { ProductBuilderMachineEvent, BaseProduct } from '../../../types';
import { Caption } from '../../Common/Caption';
import { Heading } from '../../Common/Heading';
import { Selector, SelectorColour } from '../../Common/Selector';
import { AddFreeSample } from './AddFreeSample';
import { SectionContent } from './SectionContent';

const hexSorter = require('hexsorter');
interface Color {
  name: string;
  code: string;
  "25mm_swatch_url": string;
  "45mm_swatch_url": string;
  featured_image: string;
  colour_discount_code: string;
}

interface ColorDiscountCodes {
  [discount: string]: Color[];
}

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
  margin: 0 auto;
  min-width: 300px;
  max-width: 100%;

  @media (min-width: 768px) {
    margin: 0px 50px;
    width: 100%;
  }
`;

const SaleWrapper = styled("span")({
  "@media (min-width: 768px)": {
    fontSize: "12px",
    color: "#fff",
    background: "#ff007f",
    width: "40px",
    height: "40px",
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    // zIndex: 4,
    position: "relative",
    borderRadius: "50%",
    transform: "rotate(-40deg)",
    marginRight: "2px",
  }
});

const DiscountLabel = styled("div")({
  "@media (min-width: 768px)": {
    padding: "0 40px",
    // marginTop: "10px",
  }
});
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

  const blindType =
    typeof productType === 'string' ? productType.toLowerCase() : 'blind';

  const captionProductType: string = blindType.includes('shutter')
    ? 'shutter'
    : blindType.includes('curtain')
    ? 'curtain'
    : 'blind';

  const {
    products,
    custom: { materialType, colour, transparency },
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
    colour_discount_code: string;
  }[] = getColourOptions(
    useProductWithVariantMaterialType
      ? products.filter(productHasVariantWithMaterialType(materialType))
      : productTypes[0] == "Curtain"
      ? products.filter(productHasVariantWithTransparencyType(transparency))
      : products,
  );
  let colorDiscountCodes: ColorDiscountCodes = {};
  
  colourOptions.forEach((item) => {
      const discountCode = item.colour_discount_code;
      if (!colorDiscountCodes[discountCode]) {
        colorDiscountCodes[discountCode] = [];
      }
      colorDiscountCodes[discountCode].push({
        ...item,
      });
  });
  const sortedColorDiscountCodes = Object.entries(colorDiscountCodes)
  .sort((a, b) => {
    const discountA = parseInt(a[0]);
    const discountB = parseInt(b[0]);
    return discountB - discountA;
  })
  .reduce((obj, [key, value]) => {
    obj[key] = value;
    return obj;
  }, {} as ColorDiscountCodes);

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
    productTypes[0].includes("Honeycomb Standard")
      ?
      <Wrapper>
        <Heading>Colour</Heading>
        <Caption>Choose a colour for your {captionProductType}</Caption>
        {Object.entries(sortedColorDiscountCodes).map(([discount, data]) => (
          <div key={discount}>
            {discount != "0%" 
            ? <DiscountLabel>
              <SaleWrapper>SALE</SaleWrapper> {discount} Off</DiscountLabel> 
              : <div style={{ marginTop: "10px" }} />}
            <Selector isSlider={true} isColorPicker={true} isColorArrow={true}>
              {data && data.map((item) => {
                const isSelected = item.name === colour;
                return (
                  <SelectorColour
                    isSelected={isSelected}
                    onClick={onClick(item.name, send, materialType, products)}
                    key={item.name}
                    colourName={item.name}
                    colourCode={item.code}
                    colourSwatch={item.featured_image}
                    colour_discount_code={item.colour_discount_code}
                    isHoneyComb={productTypes[0].includes("Honeycomb Standard")}
                  />
                );
              })}
            </Selector>
          </div>
        ))}

        <Caption>{getColourFromColourTag(colour || '')}</Caption>
        <AddFreeSample title={getColourFromColourTag(colour || '')} />

      </Wrapper>
      :
      <SectionContent>
        <Heading>Colour</Heading>
        <Caption>Choose a colour for your {captionProductType}</Caption>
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

      </SectionContent>
  );
};
