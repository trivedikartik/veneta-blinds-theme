import React from 'react';
import styled from 'styled-components';

type Props = {
  values: { value: string; display?: string }[];
};

type SelectElementProps = React.SelectHTMLAttributes<HTMLSelectElement>;

const Wrapper = styled.div`
  position: relative;
  &:after {
  }
`;

const StyledSelect = styled.select`
  display: block;
  margin: 0.5em;
  cursor: pointer;
  border: 1px solid rgba(0, 0, 0, 0.2);
  background-color: white;
`;

const Select = (props: Props & SelectElementProps) => {
  const { values, ...selectProps } = props;
  return (
    <Wrapper>
      <StyledSelect {...selectProps}>
        {values.map(({ value, display }) => {
          return (
            <option key={value} value={value}>
              {display ? display : value}
            </option>
          );
        })}
      </StyledSelect>
    </Wrapper>
  );
};

export default Select;
