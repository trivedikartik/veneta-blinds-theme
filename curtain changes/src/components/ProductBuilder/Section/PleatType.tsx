import React from 'react';
import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getPleatType } from '../../../helpers/pleatType';
import { isCurrentState } from '../../../helpers/isCurrentState';
import { throwError } from '../../../helpers/throwError';
import { ProductBuilderMachineEvent } from '../../../types';
import {
  Selector,
  SelectorImageItem,
  SelectorItem,
} from '../../Common/Selector';
import { SectionContent } from './SectionContent';
import { Heading } from '../../Common/Heading';
import { Caption } from '../../Common/Caption';
import { getProductStateConfig } from '../../../helpers/getProductStateConfig';
import { getBaseProductType } from '../../../helpers/getBaseProductType';

type OnClick = (
  pleatType: string,
  send: (event: ProductBuilderMachineEvent) => void,
) => () => void;

const onClick: OnClick = (pleatType, send) => () =>
  send({
    type: 'UPDATE_CUSTOM',
    custom: {
      pleatType,
    },
  });

export const PleatType = () => {
  const [state, send] = useService(productBuilderMachine);
  const { pleatType } = state.context.custom;
  const productType = getBaseProductType(state.context);
  const pleatTypeOptions = getPleatType(state.context);

  if (isCurrentState('pleatType', state) && pleatTypeOptions.length === 0) {
    throwError(state);
  }

  return (
    <SectionContent>
      <Heading>Pleat Type</Heading>
      <Selector isSlider={true}>
        {pleatTypeOptions.map(option => {
          const isSelected = option === pleatType;
          const { showIcon, Icon, description } = getProductStateConfig(
            productType,
            'pleatType',
            option,
          );
          return (
            <SelectorImageItem
              isSelected={isSelected}
              onClick={onClick(option, send)}
              showIcon={showIcon}
              Icon={Icon}
              title={option}
              key={option}
              description={description}
            />
          );
        })}
      </Selector>
    </SectionContent>
  );
};
