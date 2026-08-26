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
  DarkPurple,
  LightPurple,
  DarkBlue,
  LightBlue,
  Grey,
} from "../../../themes/colors";
import {
  IdolStarGrid as IdolGrid,
  GridItem as IdolItem,
  PaginationContainer,
  NotFoundMessage as NotFound,
  FilterContainer as Container,
  MobileFilterBar,
  FilterToggleButton,
  FilterColumnPanel as FilterIdolsContainer,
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

const CheckboxGroup = styled.div`
  display: flex;
`;

const SORT_FIELDS = [
  { field: "name", label: "Name" },
  { field: "age", label: "Age" },
  { field: "height", label: "Height" },
  { field: "breast", label: "Breast" },
  { field: "hips", label: "Hips" },
  { field: "idIdol", label: "Newest", activeLabels: { asc: "Oldest", desc: "Newest" } },
];

// VirtuosoGrid components defined at module level to avoid recreation on each render
const IdolListWrapper = styled(IdolGrid)`
  padding-top: 0;
  padding-bottom: 0;
`;

const IdolListComp = forwardRef(({ style, children }, ref) => (
  <IdolListWrapper ref={ref} style={style}>{children}</IdolListWrapper>
));

const IdolItemComp = ({ children, context, ...props }) => <IdolItem {...props}>{children}</IdolItem>;
const IdolGridHeader = () => <div style={{ height: 30 }} />;
const IdolGridFooter = () => <div style={{ height: 30 }} />;

const idolGridComponents = {
  List: IdolListComp,
  Item: IdolItemComp,
  Header: IdolGridHeader,
  Footer: IdolGridFooter,
};


function Idols() {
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

  const idols = useMemo(() => {
    setShow(false);
    const state = location.state;
    return ALL_IDOLS_BY_PAGE(
      state?.name ?? "",
      state?.cup ?? null,
      state?.styles ?? null,
      state?.best ?? false,
      state?.uncensored ?? false,
      state?.working ?? true,
      state?.height ?? "",
      state?.breast ?? "",
      state?.hips ?? "",
      state?.normal ?? false,
      state?.censored ?? false,
      state?.retired ?? false,
      state?.sort ?? "idIdol_desc",
      state?.page ?? 1,
      30
    );
  }, [location.state]);

  useEffect(() => {
    const element = document.getElementById("filter-idols");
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

  const handleChangeStyles = useCallback(
    (styles) => {
      navigate(location.pathname, { state: { ...location.state, styles, page: 1 } });
    },
    [navigate, location]
  );

  const handleChangeBest = useCallback(() => {
    navigate(location.pathname, {
      state: { ...location.state, best: !(location.state?.best ?? false), page: 1 },
    });
  }, [navigate, location]);

  const handleChangeUncensored = useCallback(() => {
    navigate(location.pathname, {
      state: { ...location.state, uncensored: !(location.state?.uncensored ?? false), page: 1 },
    });
  }, [navigate, location]);

  const handleChangeWorking = useCallback(() => {
    navigate(location.pathname, {
      state: { ...location.state, working: !(location.state?.working ?? true), page: 1 },
    });
  }, [navigate, location]);

  const handleChangeNormal = useCallback(() => {
    navigate(location.pathname, {
      state: { ...location.state, normal: !(location.state?.normal ?? false), page: 1 },
    });
  }, [navigate, location]);

  const handleChangeCensored = useCallback(() => {
    navigate(location.pathname, {
      state: { ...location.state, censored: !(location.state?.censored ?? false), page: 1 },
    });
  }, [navigate, location]);

  const handleChangeRetired = useCallback(() => {
    navigate(location.pathname, {
      state: { ...location.state, retired: !(location.state?.retired ?? false), page: 1 },
    });
  }, [navigate, location]);

  const handleChangePage = useCallback(
    (page) => {
      navigate(location.pathname, { state: { ...location.state, page } });
    },
    [navigate, location]
  );

  const [sortField, sortOrder] = (location.state?.sort ?? "idIdol_desc").split("_");

  const handleChangeSort = useCallback(
    (field) => {
      const [currentField, currentOrder] = (location.state?.sort ?? "idIdol_desc").split("_");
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

  const idolItemContent = useCallback(
    (index) => {
      const idol = idols.data[index];
      return (
        <IdolCard
          data={idol}
          click={() => handleChangeData(idol)}
          sortField={sortField}
        />
      );
    },
    [idols.data, handleChangeData, sortField]
  );

  return (
    <Fragment>
      <MobileFilterBar $borderColor={Pink}>
        <FilterToggleButton $fromColor={Pink} $toColor={Orange} onClick={toggleFilter}>
          {showFilter ? "Close" : "Filter"}
        </FilterToggleButton>
        <ResultBar>
          ( {idols.size + ` ${idols.size > 1 ? "results" : "result"}`} )
        </ResultBar>
      </MobileFilterBar>
      <FilterIdolsContainer id={"filter-idols"} $borderColor={Pink} $showFilter={showFilter}>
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
            value={location.state?.styles ?? null}
            onChange={handleChangeStyles}
            menuPosition="fixed"
            menuPortalTarget={document.body}
          />
          <CheckboxGroup>
            <Checkbox
              label={"The Best"}
              value={location.state?.best ?? false}
              onChange={handleChangeBest}
              customColor={`linear-gradient(to right, ${LightPurple}, ${DarkPurple})`}
            />
          </CheckboxGroup>
          <CheckboxGroup>
            <Checkbox
              label={"Uncensored"}
              value={location.state?.uncensored ?? false}
              onChange={handleChangeUncensored}
              customColor={`linear-gradient(to right, ${DarkBlue}, ${LightBlue})`}
            />
          </CheckboxGroup>
          <CheckboxGroup>
            <Checkbox
              label={"Working"}
              value={location.state?.working ?? true}
              onChange={handleChangeWorking}
            />
          </CheckboxGroup>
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
          <CheckboxGroup>
            <Checkbox
              label={"Normal"}
              value={location.state?.normal ?? false}
              onChange={handleChangeNormal}
            />
          </CheckboxGroup>
          <CheckboxGroup>
            <Checkbox
              label={"Censored"}
              value={location.state?.censored ?? false}
              onChange={handleChangeCensored}
            />
          </CheckboxGroup>
          <CheckboxGroup>
            <Checkbox
              label={"Retired"}
              value={location.state?.retired ?? false}
              onChange={handleChangeRetired}
              customColor={Grey}
            />
          </CheckboxGroup>
          <Result>
            ( {idols.size + ` ${idols.size > 1 ? "results" : "result"}`} )
          </Result>
        </RowFilter>
        <SortBar $borderColor={Pink}>
          <SortLabel>Sort by</SortLabel>
          {SORT_FIELDS.map(({ field, label, activeLabels }) => (
            <SortChip
              key={field}
              $active={sortField === field}
              $fromColor={Pink}
              $toColor={Orange}
              onClick={() => handleChangeSort(field)}
            >
              {sortField === field && activeLabels ? activeLabels[sortOrder] : label}
              {sortField === field ? (sortOrder === "asc" ? " ↑" : " ↓") : ""}
            </SortChip>
          ))}
        </SortBar>
      </FilterIdolsContainer>
      <Container ref={setScrollParent} $filterHeight={filterHeight} $fromColor={Orange} $toColor={Pink}>
        {idols.size === 0 ? (
          <NotFound>Not Found</NotFound>
        ) : scrollParent ? (
          <VirtuosoGrid
            customScrollParent={scrollParent}
            overscan={300}
            totalCount={idols.data.length}
            components={idolGridComponents}
            itemContent={idolItemContent}
          />
        ) : null}
      </Container>
      <PaginationContainer>
        <Pagination
          count={idols.size}
          page={location.state?.page ?? 1}
          size={30}
          handleChangePage={handleChangePage}
        />
      </PaginationContainer>
      <IdolDetail show={show} toggleModal={toggleModal} data={data} />
    </Fragment>
  );
}

export default Idols;
