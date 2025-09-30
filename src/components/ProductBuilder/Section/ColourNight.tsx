import React from 'react';

import { useService } from '@xstate/react';
import styled from 'styled-components'

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import {
  getColourFromColourTag,
  getColourOptions,
} from '../../../helpers/colour';
import { isCurrentState } from '../../../helpers/isCurrentState';
import { isRollerDayNight } from '../../../helpers/isRollerDayNight';
import { productHasVariantWithMaterialType } from '../../../helpers/material';
import { productHasVariantWithMaterialTypeDayNight } from '../../../helpers/materialTypeDayNight';
import { throwError } from '../../../helpers/throwError';
import { ProductBuilderMachineEvent } from '../../../types';
// import { Caption } from '../../Common/Caption';
import { Heading } from '../../Common/Heading';
import { Selector, SelectorColour } from '../../Common/Selector';
import { SectionContent } from './SectionContent';
import { AddFreeSample } from './AddFreeSample';
// import { getBaseProduct } from '../../../helpers/getBaseProduct';
// import { getMaxHeight, getMaxWidth, getMinWidth } from '../../../helpers/metafields';
// import { getAllowedValue } from '../../../helpers/measurements';

const hexSorter = require('hexsorter');

type OnClick = (
  colourNight: string,
  send: (event: ProductBuilderMachineEvent) => void,
) => () => void;

const onClick: OnClick = (colourNight, send) => () => {
  send({
    type: 'UPDATE_CUSTOM',
    custom: {
      colourNight,
    },
  });
}

const Caption = styled.div`
  text-align: center;
  font: 300 14px / 20px Lato;
  letter-spacing: 0.28px;
  color: rgb(38, 55, 95);
  max-width: 100%;
  margin: 7px auto 7px;
  min-height: 20px;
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

export const ColourNight = () => {
  const [state, send] = useService(productBuilderMachine);

  const {
    products,
    custom: { materialType, materialTypeDay, materialTypeNight, colourNight },
  } = state.context;
  const singleMaterialTypeFilter = productHasVariantWithMaterialType(
    materialType,
  );

  const filterByMaterial = isRollerDayNight(state.context)
    ? productHasVariantWithMaterialTypeDayNight(materialTypeNight)
    : singleMaterialTypeFilter;

  const colourOptions = getColourOptions(products.filter(filterByMaterial));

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

  if (isCurrentState('colourNight', state) && colourOptions.length === 0) {
    throwError(state);
  }

  return (
    <SectionContent>  
      <Heading>Colour: Night</Heading>
      <Selector isSlider={true} isColorPicker={true} isColorArrow={true}>
        {sortedOptions.map(option => {
          const isSelected = option.name === colourNight;
          return (
            <SelectorColour
              isSelected={isSelected}
              onClick={onClick(option.name, send)}
              key={option.name}
              colourName={option.name}
              colourCode={option.code}
              colourSwatch={option.featured_image}
            />
          );
        })}
      </Selector>
      {/* <Caption>{getColourFromColourTag(colourNight || '')}</Caption> */}
      {colourNight && window.location.pathname == '/collections/roller-day-night' ? <Caption>Available Maximum Size for this colour {getColourFromColourTag(colourNight || '')} <br /> (W) * (H) : 2438mm X 2438mm</Caption> : <Caption>{getColourFromColourTag(colourNight || '')}</Caption>}

      <AddFreeSample title={getColourFromColourTag(colourNight || '')} />
    </SectionContent>
  );
};
