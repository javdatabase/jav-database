import React, { memo } from "react";
import styled from "styled-components";

import Image from "../Image/Image";
import StarTag from "./StarTag";

import { Blue, Black } from "../../themes/colors";
import { center } from "../../themes/styled";
import { SortBadge } from "../../themes/components";

const Container = styled.div`
  ${center}
  flex-direction: column;
  cursor: pointer;
  width: 100%;
  transform: translateY(0px);
  transition: transform 0.3s ease-in-out;

  &:hover {
    transform: translateY(-20px);
  }

  @media (max-width: 768px) {
    &:hover {
      transform: translateY(0);
    }
  }
`;

const AvatarContainer = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 8 / 11;
  border-radius: 18px;
  overflow: hidden;
`;

const AvatarStar = styled(Image)`
  width: 100%;
  height: 100%;
  border-radius: 18px;
  object-fit: cover;

  div& {
    position: absolute;
    inset: 0;
    width: auto;
    height: auto;
  }
`;

const TagStar = styled(StarTag)`
  margin-top: 15px;
`;

function StarCard({ data, click, sortField }) {
  return (
    <Container onClick={click}>
      <AvatarContainer>
        {sortField && !["name", "idStar"].includes(sortField) && (
          <SortBadge $background={Blue} $color={Black}>
            {data?.[sortField] ?? ""}
          </SortBadge>
        )}
        <AvatarStar src={data?.avatar ?? ""} />
      </AvatarContainer>
      <TagStar name={data?.name ?? ""} />
    </Container>
  );
}

const MemoStarCard = memo(StarCard);

export default MemoStarCard;
