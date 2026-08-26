import React, {
  Fragment,
  forwardRef,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from "react";
import styled from "styled-components";
import { useNavigate, useLocation } from "react-router-dom";
import { VirtuosoGrid } from "react-virtuoso";
import { useDebouncedCallback } from "use-debounce";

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
  SortBar,
  SortLabel,
  SortChip,
  FilterResult as ResultBar,
  FilterResultPositioned as Result,
} from "../../../themes/components";

const SelectCustom = styled(Select)`
  width: min(300px, 80vw);
`;

const SORT_FIELDS = [
  { field: "name", label: "Name" },
  { field: "age", label: "Age" },
  { field: "height", label: "Height" },
  { field: "breast", label: "Breast" },
  { field: "hips", label: "Hips" },
  { field: "idStar", label: "Newest", activeLabels: { asc: "Oldest", desc: "Newest" } },
];

// VirtuosoGrid components defined at module level to avoid recreation on each render
const StarListWrapper = styled(StarGrid)`
  padding-top: 0;
  padding-bottom: 0;
`;

const StarListComp = forwardRef(({ style, children }, ref) => (
  <StarListWrapper ref={ref} style={style}>{children}</StarListWrapper>
));

const StarItemComp = ({ children, context, ...props }) => <StarItem {...props}>{children}</StarItem>;
const StarGridHeader = () => <div style={{ height: 30 }} />;
const StarGridFooter = () => <div style={{ height: 30 }} />;

const starGridComponents = {
  List: StarListComp,
  Item: StarItemComp,
  Header: StarGridHeader,
  Footer: StarGridFooter,
};


function Stars() {
  const navigate = useNavigate();
  const location = useLocation();
  const [filterHeight, setFilterHeight] = useState(160);
  const [showFilter, setShowFilter] = useState(false);
  const [show, setShow] = useState(false);
  const [data, setData] = useState(null);
  const [scrollParent, setScrollParent] = useState(null);
  const [localName, setLocalName] = useState(location.state?.name ?? "");
  const [localHeight, setLocalHeight] = useState(location.state?.height ?? "");
  const [localBreast, setLocalBreast] = useState(location.state?.breast ?? "");
  const [localHips, setLocalHips] = useState(location.state?.hips ?? "");

  // Sync local text states when location.state changes externally (e.g. back navigation)
  useEffect(() => {
    setLocalName(location.state?.name ?? "");
    setLocalHeight(location.state?.height ?? "");
    setLocalBreast(location.state?.breast ?? "");
    setLocalHips(location.state?.hips ?? "");
  }, [location.state?.name, location.state?.height, location.state?.breast, location.state?.hips]);

  const toggleFilter = useCallback(() => {
    setShowFilter((prev) => !prev);
  }, []);

  const stars = useMemo(() => {
    const state = location.state;
    return ALL_STARS_BY_PAGE(
      state?.name ?? "",
      state?.cup ?? null,
      state?.height ?? "",
      state?.breast ?? "",
      state?.hips ?? "",
      state?.sort ?? "idStar_desc",
      state?.page ?? 1,
      30
    );
  }, [location.state]);

  useEffect(() => {
    setShow(false);
  }, [location.state]);

  useEffect(() => {
    const element = document.getElementById("filter-stars");
    if (!element) return;
    const observer = new ResizeObserver(() => setFilterHeight(element.clientHeight));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const debouncedName = useDebouncedCallback((value) => {
    navigate(location.pathname, { state: { ...location.state, name: value, page: 1 } });
  }, 300);

  const debouncedHeight = useDebouncedCallback((value) => {
    navigate(location.pathname, { state: { ...location.state, height: value, page: 1 } });
  }, 300);

  const debouncedBreast = useDebouncedCallback((value) => {
    navigate(location.pathname, { state: { ...location.state, breast: value, page: 1 } });
  }, 300);

  const debouncedHips = useDebouncedCallback((value) => {
    navigate(location.pathname, { state: { ...location.state, hips: value, page: 1 } });
  }, 300);

  const handleChangeCup = useCallback(
    (cup) => {
      navigate(location.pathname, { state: { ...location.state, cup, page: 1 } });
    },
    [navigate, location]
  );

  const handleChangePage = useCallback(
    (page) => {
      navigate(location.pathname, { state: { ...location.state, page } });
    },
    [navigate, location]
  );

  const [sortField, sortOrder] = (location.state?.sort ?? "idStar_desc").split("_");

  const handleChangeSort = useCallback(
    (field) => {
      const [currentField, currentOrder] = (location.state?.sort ?? "idStar_desc").split("_");
      const nextOrder = currentField === field && currentOrder === "asc" ? "desc" : "asc";
      navigate(location.pathname, {
        state: { ...location.state, sort: `${field}_${nextOrder}`, page: 1 },
      });
    },
    [navigate, location]
  );

  const toggleModal = useCallback(() => {
    setShow((prev) => !prev);
  }, []);

  const handleChangeData = useCallback(
    (value) => {
      setData(value || null);
      toggleModal();
    },
    [toggleModal]
  );

  const starItemContent = useCallback(
    (index) => {
      const star = stars.data[index];
      return (
        <StarCard
          data={star}
          click={() => handleChangeData(star)}
          sortField={sortField}
        />
      );
    },
    [stars.data, handleChangeData, sortField]
  );

  return (
    <Fragment>
      <MobileFilterBar $borderColor={Blue}>
        <FilterToggleButton $fromColor={Blue} $toColor={Grey} onClick={toggleFilter}>
          {showFilter ? "Close" : "Filter"}
        </FilterToggleButton>
        <ResultBar>
          ( {stars.size + ` ${stars.size > 1 ? "results" : "result"}`} )
        </ResultBar>
      </MobileFilterBar>
      <FilterStarsContainer id={"filter-stars"} $borderColor={Blue} $showFilter={showFilter}>
        <RowFilter>
          <Input
            placeholder={"Search name..."}
            value={localName}
            onChange={(e) => {
              const v = e.target.value;
              setLocalName(v);
              debouncedName(v);
            }}
          />
          <SelectCustom
            isMulti={true}
            options={SizesCup.map((item) => ({
              label: item,
              value: item,
              color: sizeCup(item),
            }))}
            placeholder={"Select size cup..."}
            value={location.state?.cup ?? null}
            onChange={handleChangeCup}
          />
        </RowFilter>
        <RowFilter>
          <Input
            placeholder={"Search height..."}
            type={"number"}
            value={localHeight}
            onChange={(e) => {
              const v = e.target.value;
              setLocalHeight(v);
              debouncedHeight(v);
            }}
          />
          <Input
            placeholder={"Search breast..."}
            type={"number"}
            value={localBreast}
            onChange={(e) => {
              const v = e.target.value;
              setLocalBreast(v);
              debouncedBreast(v);
            }}
          />
          <Input
            placeholder={"Search hips..."}
            type={"number"}
            value={localHips}
            onChange={(e) => {
              const v = e.target.value;
              setLocalHips(v);
              debouncedHips(v);
            }}
          />
          <Result>
            ( {stars.size + ` ${stars.size > 1 ? "results" : "result"}`} )
          </Result>
        </RowFilter>
        <SortBar $borderColor={Blue}>
          <SortLabel>Sort by</SortLabel>
          {SORT_FIELDS.map(({ field, label, activeLabels }) => (
            <SortChip
              key={field}
              $active={sortField === field}
              $fromColor={Blue}
              $toColor={Grey}
              onClick={() => handleChangeSort(field)}
            >
              {sortField === field && activeLabels ? activeLabels[sortOrder] : label}
              {sortField === field ? (sortOrder === "asc" ? " ↑" : " ↓") : ""}
            </SortChip>
          ))}
        </SortBar>
      </FilterStarsContainer>
      <Container ref={setScrollParent} $filterHeight={filterHeight} $fromColor={Grey} $toColor={Blue}>
        {stars.size === 0 ? (
          <NotFound>Not Found</NotFound>
        ) : scrollParent ? (
          <VirtuosoGrid
            customScrollParent={scrollParent}
            overscan={300}
            totalCount={stars.data.length}
            components={starGridComponents}
            itemContent={starItemContent}
          />
        ) : null}
      </Container>
      <PaginationContainer>
        <Pagination
          count={stars.size}
          page={location.state?.page ?? 1}
          size={30}
          handleChangePage={handleChangePage}
        />
      </PaginationContainer>
      <StarDetail show={show} toggleModal={toggleModal} data={data} />
    </Fragment>
  );
}

export default Stars;
