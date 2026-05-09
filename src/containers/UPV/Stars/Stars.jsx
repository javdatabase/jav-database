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

import { Grey, Blue } from "../../../themes/colors";
import {
  IdolStarGrid as StarGrid,
  GridItem as StarItem,
  PaginationContainer,
  NotFoundMessage as NotFound,
  FilterContainer as Container,
  MobileFilterBar,
  FilterToggleButton,
  FilterColumnPanel as FilterStarsContainer,
  RowFilter,
  FilterResultPositioned as Result,
} from "../../../themes/components";

const SelectCustom = styled(Select)`
  width: min(300px, 80vw);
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

  useEffect(() => {
    setShow(false);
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
      <MobileFilterBar borderColor={Blue}>
        <FilterToggleButton fromColor={Blue} toColor={Grey} onClick={toggleFilter}>
          {showFilter ? "Close" : "Filter"}
        </FilterToggleButton>
        <Result>
          ( {stars.size + ` ${stars.size > 1 ? "results" : "result"}`} )
        </Result>
      </MobileFilterBar>
      <FilterStarsContainer id={"filter-stars"} borderColor={Blue} showFilter={showFilter}>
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
      </FilterStarsContainer>
      <Container filterHeight={filterHeight} fromColor={Grey} toColor={Blue}>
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
