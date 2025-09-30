import { useService } from '@xstate/react';
import React, { ReactNode } from 'react';
// @ts-ignore
import { useTabIndex } from 'react-tabindex';
import styled from 'styled-components';
import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { getStateKey } from '../../../helpers/getStateKey';

import { SelectedIcon } from './SelectedIcon';

type Props = {
  children?: ReactNode;
  Icon?: any;
  title?: string;
  description?: string;
  showIcon?: boolean;
  isSelected: boolean;
  onClick: () => void;
};

const StyledButton = styled.div<{
  isSelected: boolean;
  currentState: string;
}>`
  background-color: white;
  text-align: center;

  ${({ isSelected }) => {
    if (isSelected) {
      return `border : 1px solid #26375F; box-shadow: 0 0 0 1px #26375F`;
    }
    return `border : 1px solid rgba(0, 0, 0, 0.05); box-shadow: 0 0 0 1px rgba(0, 0, 0, 0.05)`;
  }};

  border-radius: 10px;
  cursor: pointer;
  padding: 9px;
  position: relative;
  width: 139px;
  margin: 8px 10px;
  max-width: 139px !important;
  min-width: 139px !important;

  ${({ currentState }) => {
    if (
      currentState === 'numberOfPanels' ||
      currentState === 'panelConfiguration'
    )
      return ' width: auto;max-width: initial !important;min-width: initial !important;';
  }}

  &:hover {
    background-color: rgba(0, 0, 0, 0.05);
    border: 1px solid #26375f;
    box-shadow: 0 0 0 1px #26375f;
  }

  &:focus {
    outline: 0;
  }

  @media (max-width: 768px) {
    margin: 8px 5px;
    &:first-child {
      margin-left: 30px;
    }
    &:last-child {
      margin-right: 30px;
    }
  }
`;

const StyledIconWrapper = styled.div<{
  currentState: string;
}>`
  margin: 0 auto;
  padding-top: 24px;
  width: 88px;

  @media (max-width: 768px) {
    width: 70px;
    padding-top: 5px;
    ${({ currentState }) => {
      if (
        currentState === 'numberOfPanels' ||
        currentState === 'panelConfiguration'
      )
        return ' width: auto;';
    }}
  }

  ${({ currentState }) => {
    if (
      currentState === 'numberOfPanels' ||
      currentState === 'panelConfiguration'
    )
      return ' width: auto;';
  }}
`;

const StyledTitle = styled.div`
  text-align: center;
  font: normal normal normal 14px/17px Lato;
  letter-spacing: 0px;
  color: #242325;
  margin-top: 12px;
`;

const StyledDescription = styled.div`
  text-align: center;
  font: normal normal 300 12px/15px Lato;
  letter-spacing: 0px;
  color: #242325;
  margin-top: 10px;
`;

const SelectorImageItem = ({
  children,
  Icon,
  showIcon,
  title,
  description,
  isSelected,
  onClick = () => {},
}: Props) => {
  const tabIndex: number = useTabIndex();
  const [state] = useService(productBuilderMachine);
  const stateKey = getStateKey(state.value);
  return (
    <StyledButton
      tabIndex={tabIndex}
      currentState={stateKey}
      isSelected={isSelected}
      onClick={onClick}
      className="keen-slider-selector__slide"
    >
      {isSelected && <SelectedIcon />}
      {showIcon && (
        <StyledIconWrapper currentState={stateKey}>
          <Icon />
        </StyledIconWrapper>
      )}
      <StyledTitle>{title}</StyledTitle>
      {description && <StyledDescription>{description}</StyledDescription>}
      {children}
    </StyledButton>
  );
};

export default SelectorImageItem;
