import React from 'react';

import { useService } from '@xstate/react';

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
import { Caption } from '../../Common/Caption';
import { Heading } from '../../Common/Heading';
import { Selector, SelectorColour } from '../../Common/Selector';
import { SectionContent } from './SectionContent';
import { AddFreeSample } from './AddFreeSample';

const hexSorter = require('hexsorter');

type OnClick = (
  colourNight: string,
  send: (event: ProductBuilderMachineEvent) => void,
) => () => void;

const onClick: OnClick = (colourNight, send) => () =>
  send({
    type: 'UPDATE_CUSTOM',
    custom: {
      colourNight,
    },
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
      <Heading>Colour: night</Heading>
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
      <Caption>{getColourFromColourTag(colourNight || '')}</Caption>
      <AddFreeSample title={getColourFromColourTag(colourNight || '')} />
    </SectionContent>
  );
};
