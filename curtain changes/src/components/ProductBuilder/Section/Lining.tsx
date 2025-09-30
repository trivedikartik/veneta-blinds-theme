import React from 'react';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getBaseProduct } from '../../../helpers/getBaseProduct';
import { getBaseProductType } from '../../../helpers/getBaseProductType';
import { getCurtainTrack } from '../../../helpers/getCurtainTrack';
import { getProductStateConfig } from '../../../helpers/getProductStateConfig';
import { isCurrentState } from '../../../helpers/isCurrentState';
import { throwError } from '../../../helpers/throwError';
import {
    ProductBuilderMachineContext,
    ProductBuilderMachineEvent,
} from '../../../types';
import { Caption } from '../../Common/Caption';
import { Heading } from '../../Common/Heading';
import { Selector, SelectorImageItem } from '../../Common/Selector';
import { SectionContent } from './SectionContent';

type OnClick = (
    option: string,
    send: (event: ProductBuilderMachineEvent) => void,
) => () => void;

const onClick: OnClick = (option, send) => () => {
    const lining = `${option}`;

    send({
        type: 'UPDATE_CUSTOM',
        custom: {
            lining,
        },
    });
};

export const Lining = () => {
    const [state, send] = useService(productBuilderMachine);
    const baseProduct = getBaseProduct(state.context);
    const liningTypes = baseProduct ? baseProduct.metafields.lining || [] : [];
    const {
        custom: { lining },
    } = state.context;
    const productType = getBaseProductType(state.context);

    if (!Array.isArray(liningTypes) || liningTypes.length === 0) {
        if (isCurrentState('lining', state)) {
            throwError(state);
        }
    }

    return (
        <SectionContent>
            <Heading>Lining</Heading>
            <Selector isSlider={true}>
                {liningTypes.map(option => {
                    const { showIcon, Icon, description } = getProductStateConfig(
                        productType,
                        'lining',
                        option,
                    );
                    return (
                        <SelectorImageItem
                            isSelected={
                                option ===
                                (typeof lining !== 'undefined' ? lining.split(':')[0] : '')
                            }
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
