import React, { memo } from "react";
import styled from "styled-components";
import { Link, useLocation } from "react-router-dom";

import { getIdolRank, checkBestIdol } from "../../services/jav/common.service";
import Image from "../Image/Image";
import IdolTag from "./IdolTag";

import {
  Yellow,
  Pink,
  LightBlue,
  Orange,
  Red,
  White,
} from "../../themes/colors";
import { center } from "../../themes/styled";
import { BadgeIdol, SortBadge } from "../../themes/components";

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

const AvatarIdol = styled(Image)`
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

const TagIdol = styled(IdolTag)`
  margin-top: 15px;
  background: ${(props) =>
    props.$queen
      ? `linear-gradient(to right, ${Yellow}, ${Red})`
      : props.$runnerUp
      ? `linear-gradient(to right, ${LightBlue}, ${Pink})`
      : `linear-gradient(to right,  ${Orange}, ${Pink})`};
`;

function IdolCard({ data, click, sortField }) {
  const location = useLocation();

  return (
    <Container onClick={click}>
      <AvatarContainer>
        {checkBestIdol(data?.idIdol ?? "") && (
          <BadgeIdol
            to="/jav/idols"
            state={{ ...location.state, best: true, page: 1 }}
          >
            ☿
          </BadgeIdol>
        )}
        {sortField && !["name", "idIdol"].includes(sortField) && (
          <SortBadge $background={Pink} $color={White}>
            {data?.[sortField] ?? ""}
          </SortBadge>
        )}
        <AvatarIdol src={data?.avatar ?? ""} />
      </AvatarContainer>
      <TagIdol
        $queen={getIdolRank(data?.idIdol ?? "") === 1}
        $runnerUp={getIdolRank(data?.idIdol ?? "") === 2}
        name={data?.name ?? ""}
      />
    </Container>
  );
}

const MemoIdolCard = memo(IdolCard);

export default MemoIdolCard;
