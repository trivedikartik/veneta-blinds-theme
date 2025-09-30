// NavigationLarge.tsx
import React from 'react';
import styled from 'styled-components';

import { useService } from '@xstate/react';

import { productBuilderMachine } from '../../../context/ProductBuilder/machine';
import { goToNextState } from '../../../helpers/goToNextState';
import { goToPreviousState } from '../../../helpers/goToPreviousState';
import { isFinalState } from '../../../helpers/isFinalState';
import { isInitialState } from '../../../helpers/isInitialState';
import { stateHasValue } from '../../../helpers/stateHasValue';
import { ArrowDown, ArrowUp } from '../../Icon';
import { isCurrentState } from '../../../helpers/isCurrentState';

const StyledButtonsWrpper = styled.div`
  width: 100%;
  display: none;
  justify-content: space-between;
  position: absolute;
  align-items: center;
  overflow: hidden;
  > * {
    margin-left: 5px;
    margin-right: 5px;
  }

  @media (min-width: 768px) {
    display: flex;
    flex-direction: column;
    height: 100%;
    padding: 2rem 0;
  }
  @media (min-width: 1400px) {
    padding: 5rem 0;
  }
`;

const StyledButton = styled.button`
  z-index: 9;
  color: #1b3155;
  cursor: pointer;
  background: transparent;
  font: normal normal bold 16px/22px Lato;
  letter-spacing: 1.65px;
  height: 49px;
  min-width: 300px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border: 2px solid #1b3155;
  border-radius: 10px;
  text-transform: uppercase;
  padding: 0px 40px;

  svg {
    width: 12px;
    margin: 0px 0px 0px 15px;
    path {
      fill: #1b3155;
    }
  }

  &:active,
  *:active,
  &:focus,
  *:focus {
    outline: 0;
  }

  &[disabled] {
    * {
      opacity: 0.6;
    }
    cursor: not-allowed;
    border: 2px solid #dddcda;
    color: #dddcda;
  }
`;

interface NavigationLargeProps {
  onBackClick?: () => void;
}

export const NavigationLarge: React.FC<NavigationLargeProps> = ({ onBackClick }) => {
  const [state, send] = useService(productBuilderMachine);

  const smartReleaseStateStatus =
    isCurrentState('smartRelease', state) &&
    typeof state.context.custom.smartRelease === 'string' &&
    state.context.custom.smartRelease !== 'no';

  const handleBackClick = () => {
    // Call the parent callback if provided
    if (onBackClick) {
      onBackClick();
    }
    // Execute the original back navigation
    goToPreviousState(state, send)();
  };

  return (
    <StyledButtonsWrpper>
      <StyledButton
        onClick={handleBackClick}
        disabled={isInitialState(state)}
      >
        <span>
          Back
          <ArrowUp />
        </span>
      </StyledButton>
      {!isFinalState(state) && (
        <StyledButton
          onClick={goToNextState(state, send)}
          disabled={
            !stateHasValue(state) ||
            smartReleaseStateStatus ||
            state.matches('measurements.loading') ||
            state.matches('measurements.failure')
          }
        >
          <span>
            Continue
            <ArrowDown />
          </span>
        </StyledButton>
      )}
    </StyledButtonsWrpper>
  );
};