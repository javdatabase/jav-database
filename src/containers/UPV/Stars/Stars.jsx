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
import { sizeCup } from "../../../helpers/render-color";
import { ALL_STARS_BY_PAGE } from "../../../services/upv/stars.service";
import Input from "../../../components/UI/Input/Input";
import Select from "../../../components/UI/Select/Select";
import Pagination from "../../../components/UI/Pagination/Pagination";
import StarCard from "../../../components/Stars/StarCard";
import StarDetail from "../../../components/Stars/StarDetail";

import { White, Black, Grey, Blue } from "../../../themes/colors";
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
    border-bottom: solid 3px ${Blue};
    box-sizing: border-box;
    flex-shrink: 0;
  }
`;

const FilterToggleButton = styled.div`
  padding: 6px 16px;
  border-radius: 8px;
  background: linear-gradient(to right, ${Blue}, ${Grey});
  color: ${White};
  cursor: pointer;
  font-size: ${Regular};
`;

const FilterStarsContainer = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  width: 100%;
  border-bottom: solid 3px ${Blue};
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
    border-top: solid 3px ${Blue};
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
    background: linear-gradient(${Grey}, ${Blue});
    border-radius: 10px;
  }

  @media (max-width: 768px) {
    height: calc(var(--full-h) - var(--header-h) - 48px);
  }
`;

const StarGrid = styled.div`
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

const StarItem = styled.div`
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

function Stars() {
  const navigate = useNavigate();
  const location = useLocation();
  const [filterHeight, setFilterHeight] = useState(160);
  const [showFilter, setShowFilter] = useState(false);
  const [show, setShow] = useState(false);
  const [data, setData] = useState(null);

  const toggleFilter = useCallback(() => {
    setShowFilter((prev) => !prev);
  }, []);

  const stars = useMemo(() => {
    setShow(false);
    const state = location.state;
    const result = ALL_STARS_BY_PAGE(
      get(state, "name", ""),
      get(state, "cup", null),
      get(state, "height", ""),
      get(state, "breast", ""),
      get(state, "hips", ""),
      get(state, "page", 1),
      30
    );
    return result;
  }, [location.state]);

  const changeFilterHeight = useCallback(() => {
    const element = document.getElementById("filter-stars");
    setFilterHeight(element.clientHeight);
  }, []);

  useEffect(() => {
    const element = document.getElementById("filter-stars");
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
          ( {stars.size + ` ${stars.size > 1 ? "results" : "result"}`} )
        </Result>
      </MobileFilterBar>
      <FilterStarsContainer id={"filter-stars"} showFilter={showFilter}>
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
          />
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
        </RowFilter>
        <Result>
          ( {stars.size + ` ${stars.size > 1 ? "results" : "result"}`} )
        </Result>
      </FilterStarsContainer>
      <Container filterHeight={filterHeight}>
        {stars.size === 0 ? (
          <NotFound>Not Found</NotFound>
        ) : (
          <StarGrid>
            {stars.data.map((star) => (
              <StarItem key={star.idStar}>
                <StarCard
                  data={star}
                  click={() => handleChangeData(star)}
                />
              </StarItem>
            ))}
          </StarGrid>
        )}
        <PaginationContainer>
          <Pagination
            count={stars.size}
            page={get(location.state, "page", 1)}
            size={30}
            handleChangePage={handleChangePage}
          />
        </PaginationContainer>
      </Container>
      <StarDetail show={show} toggleModal={toggleModal} data={data} />
    </Fragment>
  );
}

export default Stars;
