import React, { ReactChild } from 'react';
// @ts-ignore
import { useTabIndex } from 'react-tabindex';
import styled from 'styled-components';

type Props = {
  children: ReactChild | ReactChild[];
  isLoading?: boolean;
  ref?: React.RefObject<HTMLButtonElement>;
} & React.ButtonHTMLAttributes<HTMLButtonElement>;

const StyledButton = styled.button`
  font-size: 1rem;
  border: none;
  padding: 0.5em 1em;
  background-color: transparent;
  border-radius: 5px;
  cursor: pointer;
  display: block;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);

  &:hover {
    box-shadow: 0 1px 2px rgba(0, 0, 0, 0.2);
  }

  &[disabled] {
    cursor: not-allowed;
  }
`;

const Button = (props: Props) => {
  const { children, ...buttonProps } = props;
  const isDisabled =
    typeof props.disabled === 'boolean'
      ? props.disabled
      : Boolean(props.isLoading);
  const tabIndex: number = useTabIndex();
  return (
    <StyledButton tabIndex={tabIndex} {...buttonProps} disabled={isDisabled}>
      {children}
    </StyledButton>
  );
};

export default Button;
