import React from 'react';
import styled from 'styled-components';
import { SelectIcon } from '../../../components/Icon';

type Props = {
  isAltStyle?: boolean;
};

const StyledSelectIconWrapper = styled.div<{
  isAltStyle: boolean;
}>`
  width: 16px;
  position: absolute;
  right: auto;
  left: 6px;

  ${({ isAltStyle }) => {
    if (isAltStyle) {
      return ` bottom: 8px;`;
    }
    return ` top: 13px;`;
  }};
`;

export const SelectedIcon = ({ isAltStyle = false }: Props) => {
  return (
    <StyledSelectIconWrapper isAltStyle={isAltStyle}>
      <SelectIcon />
    </StyledSelectIconWrapper>
  );
};
