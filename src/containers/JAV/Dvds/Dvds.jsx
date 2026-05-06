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

import {
  Pink,
  Orange,
  White,
  Black,
  Red,
  Yellow,
  LightBlue,
} from "../../../themes/colors";
import { center, fadeIn } from "../../../themes/styled";
import { Regular } from "../../../themes/font";

const MobileFilterBar = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
    height: 48px;
    border-bottom: solid 3px ${Pink};
    box-sizing: border-box;
    flex-shrink: 0;
  }
`;

const FilterToggleButton = styled.div`
  padding: 6px 16px;
  border-radius: 8px;
  background: linear-gradient(to right, ${Pink}, ${Orange});
  color: ${White};
  cursor: pointer;
  font-size: ${Regular};
`;

const FilterDvdsContainer = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: space-between;
  width: 100%;
  min-height: 80px;
  padding: 20px;
  border-bottom: solid 3px ${Pink};
  box-sizing: border-box;

  @media (max-width: 768px) {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 520;
    background: ${Black};
    max-height: 80vh;
    overflow-y: auto;
    border-top: solid 3px ${Pink};
    border-bottom: none;
    padding-bottom: 20px;
    transform: translateY(${(props) => (props.showFilter ? "0" : "100%")});
    transition: transform 0.3s ease-in-out;
  }
`;

const SelectCustom = styled(Select)`
  width: min(300px, 80vw);
`;

const Result = styled.div`
  align-self: center;
  color: ${White};
  font-size: ${Regular};
`;

const Container = styled.div`
  position: relative;
  width: 100%;
  height: calc(var(--full-h) - var(--header-h) - ${(props) => props.filterHeight}px);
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

  @media (max-width: 768px) {
    height: calc(var(--full-h) - var(--header-h) - 48px);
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
      <MobileFilterBar>
        <FilterToggleButton onClick={toggleFilter}>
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
      <Container filterHeight={filterHeight}>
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
