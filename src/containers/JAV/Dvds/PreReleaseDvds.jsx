import React, { Fragment, useState, useMemo, useCallback } from "react";
import {
  ALL_DVDS_PRE_RELEASE_BY_PAGE,
  SIZE_PRE_RELEASE_DVDS,
} from "../../../services/jav/dvds/pre-release.service";
import Pagination from "../../../components/UI/Pagination/Pagination";
import DvdCard from "../../../components/Dvds/DvdCard";
import DvdDetail from "../../../components/Dvds/DvdDetail";

import {
  DvdGrid,
  DvdItem,
  PaginationContainer,
  NotFoundMessage as NotFound,
  SimpleContainer as Container,
} from "../../../themes/components";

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
