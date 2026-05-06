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

import SizesCup from "../../../helpers/sizes-cup";
import ModelStyles from "../../../helpers/model-styles";
import { sizeCup, modelStyle } from "../../../helpers/render-color";
import { ALL_IDOLS_BY_PAGE } from "../../../services/jav/idols.service";
import Input from "../../../components/UI/Input/Input";
import Select from "../../../components/UI/Select/Select";
import Checkbox from "../../../components/UI/Checkbox/Checkbox";
import Pagination from "../../../components/UI/Pagination/Pagination";
import IdolCard from "../../../components/Idols/IdolCard";
import IdolDetail from "../../../components/Idols/IdolDetail";

import {
  Pink,
  Orange,
  White,
  Black,
  DarkPurple,
  LightPurple,
  DarkBlue,
  LightBlue,
  Grey,
} from "../../../themes/colors";
import { Regular } from "../../../themes/font";
import { center, fadeIn } from "../../../themes/styled";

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

const FilterIdolsContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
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

const RowFilter = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  gap: 10px;
  min-height: 80px;
  padding: 20px;
  box-sizing: border-box;
`;

const SelectCustom = styled(Select)`
  width: min(300px, 80vw);
`;

const CheckboxGroup = styled.div`
  display: flex;
`;

const Result = styled.div`
  position: absolute;
  top: 50%;
  right: 30px;
  transform: translateY(-50%);
  color: ${White};
  font-size: ${Regular};

  @media (max-width: 768px) {
    position: static;
    transform: none;
  }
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

const IdolGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  padding: 30px 20px;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    padding: 16px 12px;
  }
`;

const IdolItem = styled.div`
  ${center};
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

function Idols() {
  const navigate = useNavigate();
  const location = useLocation();
  const [filterHeight, setFilterHeight] = useState(160);
  const [showFilter, setShowFilter] = useState(false);
  const [show, setShow] = useState(false);
  const [data, setData] = useState(null);

  const toggleFilter = useCallback(() => {
    setShowFilter((prev) => !prev);
  }, []);

  const idols = useMemo(() => {
    setShow(false);
    const state = location.state;
    const result = ALL_IDOLS_BY_PAGE(
      get(state, "name", ""),
      get(state, "cup", null),
      get(state, "styles", null),
      get(state, "best", false),
      get(state, "uncensored", false),
      get(state, "working", true),
      get(state, "height", ""),
      get(state, "breast", ""),
      get(state, "hips", ""),
      get(state, "normal", false),
      get(state, "censored", false),
      get(state, "retired", false),
      get(state, "page", 1),
      30
    );
    return result;
  }, [location.state]);

  const changeFilterHeight = useCallback(() => {
    const element = document.getElementById("filter-idols");
    setFilterHeight(element.clientHeight);
  }, []);

  useEffect(() => {
    const element = document.getElementById("filter-idols");
    if (element) setFilterHeight(element.clientHeight);
    ElementResizeEvent(element, changeFilterHeight);
    return () => {
      ElementResizeEvent.unbind(element);
    };
  }, [changeFilterHeight]);

  const handleChangeName = useCallback(
    (name) => {
      const state = { ...location.state, name: name, page: 1 };
      navigate(location.pathname, { state });
    },
    [navigate, location]
  );

  const handleChangeCup = useCallback(
    (cup) => {
      const state = { ...location.state, cup: cup, page: 1 };
      navigate(location.pathname, { state });
    },
    [navigate, location]
  );

  const handleChangeStyles = useCallback(
    (styles) => {
      const state = { ...location.state, styles: styles, page: 1 };
      navigate(location.pathname, { state });
    },
    [navigate, location]
  );

  const handleChangeBest = useCallback(() => {
    const state = {
      ...location.state,
      best: !get(location.state, "best", false),
      page: 1,
    };
    navigate(location.pathname, { state });
  }, [navigate, location]);

  const handleChangeUncensored = useCallback(() => {
    const state = {
      ...location.state,
      uncensored: !get(location.state, "uncensored", false),
      page: 1,
    };
    navigate(location.pathname, { state });
  }, [navigate, location]);

  const handleChangeWorking = useCallback(() => {
    const state = {
      ...location.state,
      working: !get(location.state, "working", false),
      page: 1,
    };
    navigate(location.pathname, { state });
  }, [navigate, location]);

  const handleChangeHeight = useCallback(
    (height) => {
      const state = { ...location.state, height: height, page: 1 };
      navigate(location.pathname, { state });
    },
    [navigate, location]
  );

  const handleChangeBreast = useCallback(
    (breast) => {
      const state = { ...location.state, breast: breast, page: 1 };
      navigate(location.pathname, { state });
    },
    [navigate, location]
  );

  const handleChangeHips = useCallback(
    (hips) => {
      const state = { ...location.state, hips: hips, page: 1 };
      navigate(location.pathname, { state });
    },
    [navigate, location]
  );

  const handleChangeNormal = useCallback(() => {
    const state = {
      ...location.state,
      normal: !get(location.state, "normal", false),
      page: 1,
    };
    navigate(location.pathname, { state });
  }, [navigate, location]);

  const handleChangeCensored = useCallback(() => {
    const state = {
      ...location.state,
      censored: !get(location.state, "censored", false),
      page: 1,
    };
    navigate(location.pathname, { state });
  }, [navigate, location]);

  const handleChangeRetired = useCallback(() => {
    const state = {
      ...location.state,
      retired: !get(location.state, "retired", false),
      page: 1,
    };
    navigate(location.pathname, { state });
  }, [navigate, location]);

  const handleChangePage = useCallback(
    (page) => {
      const state = {
        ...location.state,
        page: page,
      };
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
          ( {idols.size + ` ${idols.size > 1 ? "results" : "result"}`} )
        </Result>
      </MobileFilterBar>
      <FilterIdolsContainer id={"filter-idols"} showFilter={showFilter}>
        <RowFilter>
          <Input
            placeholder={"Search name..."}
            value={get(location.state, "name", "")}
            onChange={(e) => handleChangeName(e.target.value)}
          />
          <SelectCustom
            isMulti={true}
            options={SizesCup.map((item) => ({
              label: item,
              value: item,
              color: sizeCup(item),
            }))}
            placeholder={"Select size cup..."}
            value={get(location.state, "cup", null)}
            onChange={(value) => handleChangeCup(value)}
            menuPosition="fixed"
            menuPortalTarget={document.body}
          />
          <SelectCustom
            isMulti={true}
            options={ModelStyles.map((item) => ({
              label: item,
              value: item,
              color: modelStyle(item),
            }))}
            placeholder={"Select model styles..."}
            value={get(location.state, "styles", null)}
            onChange={(value) => handleChangeStyles(value)}
            menuPosition="fixed"
            menuPortalTarget={document.body}
          />
          <CheckboxGroup>
            <Checkbox
              label={"The Best"}
              value={get(location.state, "best", false)}
              onChange={handleChangeBest}
              customColor={`linear-gradient(to right, ${LightPurple}, ${DarkPurple})`}
            />
          </CheckboxGroup>
          <CheckboxGroup>
            <Checkbox
              label={"Uncensored"}
              value={get(location.state, "uncensored", false)}
              onChange={handleChangeUncensored}
              customColor={`linear-gradient(to right, ${DarkBlue}, ${LightBlue})`}
            />
          </CheckboxGroup>
          <CheckboxGroup>
            <Checkbox
              label={"Working"}
              value={get(location.state, "working", true)}
              onChange={handleChangeWorking}
            />
          </CheckboxGroup>
        </RowFilter>
        <RowFilter>
          <Input
            placeholder={"Search height..."}
            type={"number"}
            value={get(location.state, "height", "")}
            onChange={(e) => handleChangeHeight(e.target.value)}
          />
          <Input
            placeholder={"Search breast..."}
            type={"number"}
            value={get(location.state, "breast", "")}
            onChange={(e) => handleChangeBreast(e.target.value)}
          />
          <Input
            placeholder={"Search hips..."}
            type={"number"}
            value={get(location.state, "hips", "")}
            onChange={(e) => handleChangeHips(e.target.value)}
          />
          <CheckboxGroup>
            <Checkbox
              label={"Normal"}
              value={get(location.state, "normal", false)}
              onChange={handleChangeNormal}
            />
          </CheckboxGroup>
          <CheckboxGroup>
            <Checkbox
              label={"Censored"}
              value={get(location.state, "censored", false)}
              onChange={handleChangeCensored}
            />
          </CheckboxGroup>
          <CheckboxGroup>
            <Checkbox
              label={"Retired"}
              value={get(location.state, "retired", false)}
              onChange={handleChangeRetired}
              customColor={Grey}
            />
          </CheckboxGroup>
        </RowFilter>
      </FilterIdolsContainer>
      <Container filterHeight={filterHeight}>
        {idols.size === 0 ? (
          <NotFound>Not Found</NotFound>
        ) : (
          <IdolGrid>
            {idols.data.map((idol) => (
              <IdolItem key={idol.idIdol}>
                <IdolCard
                  data={idol}
                  click={() => handleChangeData(idol)}
                />
              </IdolItem>
            ))}
          </IdolGrid>
        )}
        <PaginationContainer>
          <Pagination
            count={idols.size}
            page={get(location.state, "page", 1)}
            size={30}
            handleChangePage={handleChangePage}
          />
        </PaginationContainer>
      </Container>
      <IdolDetail show={show} toggleModal={toggleModal} data={data} />
    </Fragment>
  );
}

export default Idols;
