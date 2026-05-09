import React, {
  Fragment,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from "react";
import { get } from "lodash";
import styled from "styled-components";
import { useNavigate, useLocation } from "react-router-dom";
import ElementResizeEvent from "element-resize-event";

import ShortIdols from "../../../helpers/short-idols";
import { getIdolRank } from "../../../services/jav/common.service";
import { ALL_DVDS_RELEASE_BY_PAGE } from "../../../services/jav/dvds.service";
import Input from "../../../components/UI/Input/Input";
import Select from "../../../components/UI/Select/Select";
import Pagination from "../../../components/UI/Pagination/Pagination";
import DvdCard from "../../../components/Dvds/DvdCard";
import DvdDetail from "../../../components/Dvds/DvdDetail";

import { Pink, Orange, Red, Yellow, LightBlue } from "../../../themes/colors";
import {
  DvdGrid,
  DvdItem,
  PaginationContainer,
  NotFoundMessage as NotFound,
  FilterContainer as Container,
  MobileFilterBar,
  FilterToggleButton,
  FilterRowPanel as FilterDvdsContainer,
  FilterResult as Result,
} from "../../../themes/components";

const SelectCustom = styled(Select)`
  width: min(300px, 80vw);
`;


function Dvds() {
  const navigate = useNavigate();
  const location = useLocation();
  const [filterHeight, setFilterHeight] = useState(80);
  const [showFilter, setShowFilter] = useState(false);
  const [show, setShow] = useState(false);
  const [data, setData] = useState(null);

  const toggleFilter = useCallback(() => {
    setShowFilter((prev) => !prev);
  }, []);

  const dvds = useMemo(() => {
    const state = location.state;
    const result = ALL_DVDS_RELEASE_BY_PAGE(
      get(state, "code", ""),
      get(state, "type", null),
      get(state, "idols", null),
      get(state, "page", 1),
      60
    );
    return result;
  }, [location.state]);

  const changeFilterHeight = useCallback(() => {
    const element = document.getElementById("filter-dvds");
    setFilterHeight(element.clientHeight);
  }, []);

  useEffect(() => {
    const element = document.getElementById("filter-dvds");
    if (element) setFilterHeight(element.clientHeight);
    ElementResizeEvent(element, changeFilterHeight);
    return () => {
      ElementResizeEvent.unbind(element);
    };
  }, [changeFilterHeight]);

  const handleChangeCode = useCallback(
    (code) => {
      const state = { ...location.state, code: code, page: 1 };
      navigate(location.pathname, { state });
    },
    [navigate, location]
  );

  const handleChangeType = useCallback(
    (type) => {
      const state = { ...location.state, type: type, page: 1 };
      navigate(location.pathname, { state });
    },
    [navigate, location]
  );

  const handleChangeIdols = useCallback(
    (idols) => {
      const state = { ...location.state, idols: idols, page: 1 };
      navigate(location.pathname, { state });
    },
    [navigate, location]
  );

  const handleChangePage = useCallback(
    (page) => {
      const state = { ...location.state, page: page };
      navigate(location.pathname, { state });
    },
    [navigate, location]
  );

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
      <MobileFilterBar borderColor={Pink}>
        <FilterToggleButton fromColor={Pink} toColor={Orange} onClick={toggleFilter}>
          {showFilter ? "Close" : "Filter"}
        </FilterToggleButton>
        <Result>
          ( {dvds.size + ` ${dvds.size > 1 ? "results" : "result"}`} )
        </Result>
      </MobileFilterBar>
      <FilterDvdsContainer id={"filter-dvds"} showFilter={showFilter}>
        <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
          <Input
            placeholder={"Search code..."}
            value={get(location.state, "code", "")}
            onChange={(e) => handleChangeCode(e.target.value)}
          />
          <SelectCustom
            options={[
              { label: "Censored", value: "Censored" },
              { label: "Uncensored", value: "Uncensored" },
            ]}
            placeholder={"Select type..."}
            isClearable={true}
            value={get(location.state, "type", null)}
            onChange={(value) => handleChangeType(value)}
          />
          <SelectCustom
            isMulti={true}
            options={ShortIdols.map((item) => ({
              label: item.name,
              value: item.idIdol,
              colors:
                getIdolRank(item.idIdol) === 1
                  ? [Yellow, Red]
                  : getIdolRank(item.idIdol) === 2
                  ? [LightBlue, Pink]
                  : [Pink, Orange],
            }))}
            placeholder={"Select idols..."}
            value={get(location.state, "idols", null)}
            onChange={(value) => handleChangeIdols(value)}
          />
        </div>
        <Result>
          ( {dvds.size + ` ${dvds.size > 1 ? "results" : "result"}`} )
        </Result>
      </FilterDvdsContainer>
      <Container filterHeight={filterHeight} fromColor={Orange} toColor={Pink}>
        {dvds.size === 0 ? (
          <NotFound>Not Found</NotFound>
        ) : (
          <DvdGrid>
            {dvds.data.map((dvd) => (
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
            count={dvds.size}
            page={get(location.state, "page", 1)}
            size={60}
            handleChangePage={handleChangePage}
          />
        </PaginationContainer>
      </Container>
      <DvdDetail show={show} toggleModal={toggleModal} data={data} />
    </Fragment>
  );
}

export default Dvds;
