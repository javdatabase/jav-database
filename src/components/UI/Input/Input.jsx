import React, { memo } from "react";
import styled from "styled-components";

import { Grey, White } from "../../../themes/colors";
import { Large } from "../../../themes/font";

const InputCustom = styled.input`
  width: min(300px, 100%);
  min-width: 0;
  height: 40px;
  border-radius: 6px;
  border: none;
  padding: 2px 10px;
  box-sizing: border-box;
  font-family: Fredoka One;
  font-size: ${Large};
  outline: none;

  @media (max-width: 768px) {
    font-size: 16px;
  }

  &::placeholder {
    color: ${Grey};
    opacity: 1;
  }

  &:disabled {
    background: ${White};
    opacity: 0.5;
    cursor: not-allowed;
  }
`;

function Input(props) {
  return <InputCustom {...props} />;
}

const MemoInput = memo(Input);

export default MemoInput;
