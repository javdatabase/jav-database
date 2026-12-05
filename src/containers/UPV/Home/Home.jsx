import React, { useMemo, useCallback } from "react";
import styled from "styled-components";
import { Link, useNavigate, useLocation } from "react-router-dom";

import { SIZE_VIDEOS, ALL_VIDEOS } from "../../../services/upv/videos.service";
import Pagination from "../../../components/UI/Pagination/Pagination";
import StarTag from "../../../components/Stars/StarTag";
import RollingIcon from "../../../assets/images/ic_rolling/ic_rolling.svg";
import { getSafeEmbedUrl } from "../../../helpers/video-embed";

import { White, Black, Grey, Orange, Blue } from "../../../themes/colors";
import { center, fadeIn } from "../../../themes/styled";
import { XLarge, Large } from "../../../themes/font";
import { PaginationContainer } from "../../../themes/components";

const Container = styled.div`
  position: relative;
  width: 100%;
  height: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 10px 0px;
  box-sizing: border-box;
  overflow-y: auto;
  animation: ${fadeIn} 0.8s ease-in-out;
`;

const ButtonRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  padding: 0 clamp(8px, 3vw, 45px);
  box-sizing: border-box;
  margin-bottom: 20px;
`;

const ButtonLeft = styled.div`
  ${center}
  padding: 5px;
  border-radius: 6px;
  background: linear-gradient(to right, ${Blue}, ${Grey});
  cursor: pointer;
  font-size: ${Large};
  color: ${Black};

  &:hover {
    background: linear-gradient(to right, ${Blue}, ${Grey});
    color: ${Black};
  }
`;

const ButtonRight = styled(Link)`
  ${center}
  padding: 5px;
  border-radius: 6px;
  background: transparent;
  cursor: pointer;
  font-size: ${Large};
  text-decoration: none;
  color: ${White};

  &:hover {
    background: linear-gradient(to right, ${Blue}, ${Grey});
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
  }
`;

const VideoContainer = styled.div`
  width: 100%;
  max-width: 943px;
  margin-bottom: 30px;
  padding: 0 16px;
  box-sizing: border-box;
`;

const Title = styled.div`
  color: ${White};
  font-size: ${XLarge};
  margin-bottom: 5px;
`;

const Type = styled.span`
  color: ${Orange};
`;

const StarsContainer = styled.div`
  display: flex;
  flex-wrap: wrap;
  margin-bottom: 30px;
`;

const TagStar = styled(StarTag)`
  cursor: pointer;
  margin-top: 10px;
`;

const VideoContent = styled.div`
  width: 100%;
  aspect-ratio: 16 / 9;
  border: solid 1px ${White};
  background: url(${RollingIcon}) center center no-repeat;
  overflow: hidden;

  iframe {
    width: 100% !important;
    height: 100% !important;
    display: block;
  }
`;

function Home() {
  const navigate = useNavigate();
  const location = useLocation();

  const highlight = useMemo(() => {
    return (location.state?.page ?? 1) - 1;
  }, [location.state]);

  const embedUrl = useMemo(
    () => getSafeEmbedUrl(ALL_VIDEOS[highlight]?.content),
    [highlight],
  );

  const handleChangePage = useCallback(
    (page) => {
      const state = { ...location.state, page: page };
      navigate(location.pathname, { state });
    },
    [navigate, location]
  );

  return (
    <Container>
      <ButtonRow>
        <ButtonLeft>NEW ADDED</ButtonLeft>
        <ButtonRight to={"/upv/lucky-box"}>LUCKY BOX</ButtonRight>
      </ButtonRow>
      <VideoContainer>
        <Title>
          {ALL_VIDEOS[highlight]?.title ?? ""}{" "}
          <Type>[{ALL_VIDEOS[highlight]?.type ?? ""}]</Type>
        </Title>
        <StarsContainer>
          {(ALL_VIDEOS[highlight]?.stars ?? []).map((item) =>
            item.idStar === "ups000" ? (
              <TagStar
                key={item.idStar}
                name={item.name}
                style={{ cursor: "auto", background: Grey }}
              />
            ) : (
              <Link
                key={item.idStar}
                to={`/upv/star/${item.idStar}`}
                style={{ textDecoration: "none", color: Black }}
              >
                <TagStar name={item.name} />
              </Link>
            )
          )}
        </StarsContainer>
        <VideoContent>
          {embedUrl && (
            <iframe
              key={embedUrl}
              src={embedUrl}
              title={ALL_VIDEOS[highlight]?.title ?? "video"}
              frameBorder="0"
              allowFullScreen
            />
          )}
        </VideoContent>
      </VideoContainer>
      <PaginationContainer>
        <Pagination
          count={SIZE_VIDEOS}
          page={location.state?.page ?? 1}
          size={1}
          handleChangePage={handleChangePage}
        />
      </PaginationContainer>
    </Container>
  );
}

export default Home;
