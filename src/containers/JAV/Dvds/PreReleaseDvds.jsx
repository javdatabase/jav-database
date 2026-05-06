import React, { Fragment, useState, useMemo, useCallback } from "react";
import styled from "styled-components";

import {
  ALL_DVDS_PRE_RELEASE_BY_PAGE,
  SIZE_PRE_RELEASE_DVDS,
} from "../../../services/jav/dvds.service";
import Pagination from "../../../components/UI/Pagination/Pagination";
import DvdCard from "../../../components/Dvds/DvdCard";
import DvdDetail from "../../../components/Dvds/DvdDetail";

import { Pink, Orange, White } from "../../../themes/colors";
import { center, fadeIn } from "../../../themes/styled";

const Container = styled.div`
  position: relative;
  width: 100%;
  height: calc(var(--full-h) - var(--header-h));
  overflow: auto;
  box-sizing: border-box;

  &::-webkit-scrollbar {
    width: 6px;
    background: transparent;
    border-radius: 12px;
  }

  &::-webkit-scrollbar-thumb {
    background: linear-gradient(${Orange}, ${Pink});
    border-radius: 10px;
  }
`;

const DvdGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
  padding: 30px 20px;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    padding: 16px 12px;
  }
`;

const DvdItem = styled.div`
  ${center}
  width: 100%;
  animation: ${fadeIn} 1s linear;
`;

const PaginationContainer = styled.div`
  ${center}
  margin-bottom: 5px;
`;

const NotFound = styled.div`
  width: 100%;
  height: 200px;
  color: ${White};
  ${center};
  font-style: italic;
`;

function PreReleaseDvds() {
  const [page, setPage] = useState(1);
  const [show, setShow] = useState(false);
  const [data, setData] = useState(null);

  const dvds = useMemo(() => {
    return ALL_DVDS_PRE_RELEASE_BY_PAGE(page, 60);
  }, [page]);


  const handleChangePage = useCallback((page) => {
    setPage(page);
  }, []);

  const toggleModal = useCallback(() => {
    setShow(!show);
  }, [show]);

  const handleChangeData = useCallback(
    (value) => {
      if (value) {
        setData(value);
      } else {
        setData(null);
      }
      toggleModal();
    },
    [toggleModal]
  );

  return (
    <Fragment>
      <Container>
        {SIZE_PRE_RELEASE_DVDS === 0 ? (
          <NotFound>Not Found</NotFound>
        ) : (
          <DvdGrid>
            {dvds.map((dvd) => (
              <DvdItem key={dvd.code}>
                <DvdCard
                  data={dvd}
                  click={() => handleChangeData(dvd)}
                />
              </DvdItem>
            ))}
          </DvdGrid>
        )}
        <PaginationContainer>
          <Pagination
            count={SIZE_PRE_RELEASE_DVDS}
            page={page}
            size={60}
            handleChangePage={handleChangePage}
          />
        </PaginationContainer>
      </Container>
      <DvdDetail show={show} toggleModal={toggleModal} data={data} />
    </Fragment>
  );
}

export default PreReleaseDvds;
