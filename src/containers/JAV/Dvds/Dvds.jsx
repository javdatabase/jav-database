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

import ShortIdols from "../../../helpers/short-idols";
import { getIdolRank } from "../../../services/jav/common.service";
import { ALL_DVDS_RELEASE_BY_PAGE } from "../../../services/jav/dvds/main.service";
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
  FilterResultDesktop as ResultDesktop,
} from "../../../themes/components";

const SelectCustom = styled(Select)`
  width: min(300px, 80vw);
`;

// VirtuosoGrid components defined at module level to avoid recreation on each render
const DvdListWrapper = styled(DvdGrid)`
  padding-top: 0;
  padding-bottom: 0;
`;

const DvdListComp = forwardRef(({ style, children }, ref) => (
  <DvdListWrapper ref={ref} style={style}>{children}</DvdListWrapper>
));

const DvdItemComp = ({ children, ...props }) => <DvdItem {...props}>{children}</DvdItem>;
const DvdGridHeader = () => <div style={{ height: 30 }} />;
const DvdGridFooter = () => <div style={{ height: 30 }} />;

const dvdGridComponents = {
  List: DvdListComp,
  Item: DvdItemComp,
  Header: DvdGridHeader,
  Footer: DvdGridFooter,
};


function Dvds() {
  const navigate = useNavigate();
  const location = useLocation();
  const [filterHeight, setFilterHeight] = useState(80);
  const [showFilter, setShowFilter] = useState(false);
  const [show, setShow] = useState(false);
  const [data, setData] = useState(null);
  const [scrollParent, setScrollParent] = useState(null);
  const [localCode, setLocalCode] = useState(location.state?.code ?? "");

  // Sync local text state when location.state changes externally (e.g. back navigation)
  useEffect(() => {
    setLocalCode(location.state?.code ?? "");
  }, [location.state?.code]);

  const toggleFilter = useCallback(() => {
    setShowFilter((prev) => !prev);
  }, []);

  const dvds = useMemo(() => {
    const state = location.state;
    return ALL_DVDS_RELEASE_BY_PAGE(
      state?.code ?? "",
      state?.type ?? null,
      state?.idols ?? null,
      state?.page ?? 1,
      60
    );
  }, [location.state]);

  useEffect(() => {
    const element = document.getElementById("filter-dvds");
    if (!element) return;
    const observer = new ResizeObserver(() => setFilterHeight(element.clientHeight));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const debouncedCode = useDebouncedCallback((value) => {
    navigate(location.pathname, { state: { ...location.state, code: value, page: 1 } });
  }, 300);

  const handleChangeType = useCallback(
    (type) => {
      navigate(location.pathname, { state: { ...location.state, type, page: 1 } });
    },
    [navigate, location]
  );

  const handleChangeIdols = useCallback(
    (idols) => {
      navigate(location.pathname, { state: { ...location.state, idols, page: 1 } });
    },
    [navigate, location]
  );

  const handleChangePage = useCallback(
    (page) => {
      navigate(location.pathname, { state: { ...location.state, page } });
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

  const dvdItemContent = useCallback(
    (index) => {
      const dvd = dvds.data[index];
      return <DvdCard data={dvd} click={() => handleChangeData(dvd)} />;
    },
    [dvds.data, handleChangeData]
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
            value={localCode}
            onChange={(e) => {
              const v = e.target.value;
              setLocalCode(v);
              debouncedCode(v);
            }}
          />
          <SelectCustom
            options={[
              { label: "Censored", value: "Censored" },
              { label: "Uncensored", value: "Uncensored" },
            ]}
            placeholder={"Select type..."}
            isClearable={true}
            value={location.state?.type ?? null}
            onChange={handleChangeType}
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
            value={location.state?.idols ?? null}
            onChange={handleChangeIdols}
          />
        </div>
        <ResultDesktop>
          ( {dvds.size + ` ${dvds.size > 1 ? "results" : "result"}`} )
        </ResultDesktop>
      </FilterDvdsContainer>
      <Container ref={setScrollParent} filterHeight={filterHeight} fromColor={Orange} toColor={Pink}>
        {dvds.size === 0 ? (
          <NotFound>Not Found</NotFound>
        ) : scrollParent ? (
          <VirtuosoGrid
            customScrollParent={scrollParent}
            overscan={300}
            totalCount={dvds.data.length}
            components={dvdGridComponents}
            itemContent={dvdItemContent}
          />
        ) : null}
        <PaginationContainer>
          <Pagination
            count={dvds.size}
            page={location.state?.page ?? 1}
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
