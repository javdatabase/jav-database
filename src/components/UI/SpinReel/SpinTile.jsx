import React, { memo } from "react";
import styled from "styled-components";

import Image from "../../Image/Image";

import { White, Green, LightBlue } from "../../../themes/colors";
import { center } from "../../../themes/styled";
import { Large } from "../../../themes/font";

export const SpinSelectedColor = `linear-gradient(to right, ${Green}, ${LightBlue})`;

const Container = styled.div`
  ${center}
  flex-direction: column;
  width: clamp(200px, 22vw, 280px);
  border-radius: 18px;
  overflow: hidden;
  background: ${(props) => props.$color};
  padding: 4px;
  transition: background 0.3s ease-in-out;
  box-sizing: border-box;

  @media (max-width: 640px) {
    width: max(172px, 45vw);
  }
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
  padding: 10px 6px 6px;
  box-sizing: border-box;
  font-size: ${Large};
  color: ${White};
  text-align: center;
  overflow-wrap: break-word;
`;

function SpinTile({ avatar, name, color, selected = false }) {
  return (
    <Container $color={selected ? SpinSelectedColor : color}>
      <AvatarContainer>
        <Avatar src={avatar} />
      </AvatarContainer>
      <Name>{name}</Name>
    </Container>
  );
}

const MemoSpinTile = memo(SpinTile);

export default MemoSpinTile;
