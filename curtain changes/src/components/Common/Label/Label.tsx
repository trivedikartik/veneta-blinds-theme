import React, { ReactChild } from 'react';
import styled from 'styled-components';

type Props = {
  htmlFor: string;
  children: ReactChild | ReactChild[];
};

const StyledLabel = styled.label`
  display: inline-block;
  margin-top: 20px;
  margin-bottom: 5px;
`;

const Label = ({ htmlFor, children }: Props) => {
  return <StyledLabel htmlFor={htmlFor}>{children}</StyledLabel>;
};

export default Label;
