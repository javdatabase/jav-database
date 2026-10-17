import React, { memo } from "react";
import styled from "styled-components";

import Image from "../../Image/Image";

import { White } from "../../../themes/colors";
import { center } from "../../../themes/styled";
import { Regular } from "../../../themes/font";

const Container = styled.div`
  ${center}
  flex-direction: column;
  width: clamp(120px, 15vw, 200px);
  border-radius: 18px;
  overflow: hidden;
  background: ${(props) => props.$color};
  padding: 4px;
  box-sizing: border-box;
`;

const AvatarContainer = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 8 / 11;
  border-radius: 14px;
  overflow: hidden;
`;

const Avatar = styled(Image)`
  width: 100%;
  height: 100%;
  border-radius: 14px;
  object-fit: cover;

  div& {
    position: absolute;
    inset: 0;
    width: auto;
    height: auto;
  }
`;

const Name = styled.div`
  width: 100%;
  padding: 8px 4px 4px;
  box-sizing: border-box;
  font-size: ${Regular};
  color: ${White};
  text-align: center;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
`;

function SpinTile({ avatar, name, color }) {
  return (
    <Container $color={color}>
      <AvatarContainer>
        <Avatar src={avatar} />
      </AvatarContainer>
      <Name>{name}</Name>
    </Container>
  );
}

const MemoSpinTile = memo(SpinTile);

export default MemoSpinTile;
