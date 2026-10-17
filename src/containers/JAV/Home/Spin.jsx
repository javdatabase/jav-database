import React, {
  Fragment,
  useRef,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from "react";
import styled from "styled-components";
import { useNavigate, useLocation } from "react-router-dom";
import { useDebouncedCallback } from "use-debounce";

import ModelStyles from "../../../helpers/model-styles";
import { modelStyle } from "../../../helpers/render-color";
import { checkBestIdol } from "../../../services/jav/common.service";
import { SPIN_IDOLS, findSpinIdol } from "../../../services/jav/spin.service";
import { pickWeighted } from "../../../utils/weighted-random";
import useSpinHistory from "../../../hooks/useSpinHistory";
import Input from "../../../components/UI/Input/Input";
import Select from "../../../components/UI/Select/Select";
import SpinReel from "../../../components/UI/SpinReel/SpinReel";
import SpinTile from "../../../components/UI/SpinReel/SpinTile";
import IdolCard from "../../../components/Idols/IdolCard";
import IdolDetail from "../../../components/Idols/IdolDetail";

import {
  Pink,
  Orange,
  Yellow,
  Red,
  LightBlue,
  DarkPurple,
  LightPurple,
} from "../../../themes/colors";
import {
  IdolStarGrid as IdolGrid,
  GridItem as IdolItem,
  NotFoundMessage as NotFound,
  FilterContainer as Container,
  MobileFilterBar,
  FilterToggleButton,
  FilterColumnPanel as FilterSpinContainer,
  RowFilter,
  FilterResult as ResultBar,
  FilterResultPositioned as Result,
  SpinControlBar,
  SpinLastPick,
  SpinLastPickName,
  SpinButton,
  SpinSectionTitle,
  SpinHistoryList,
} from "../../../themes/components";

const STORAGE_HISTORY = "jav-spin-history";
const COOKIE_COUNT = "jav-spin-count";
const COOKIE_LAST = "jav-spin-last";

const SelectCustom = styled(Select)`
  width: min(300px, 80vw);
`;

function getIdolColor(item) {
  if (item.rank === 1) return `linear-gradient(to right, ${Yellow}, ${Red})`;
  if (item.rank === 2) return `linear-gradient(to right, ${LightBlue}, ${Pink})`;
  if (checkBestIdol(item.idIdol)) {
    return `linear-gradient(to right, ${DarkPurple}, ${LightPurple})`;
  }
  return `linear-gradient(to right, ${Orange}, ${Pink})`;
}

function Spin() {
  const navigate = useNavigate();
  const location = useLocation();
  const reelRef = useRef(null);
  const [filterHeight, setFilterHeight] = useState(160);
  const [showFilter, setShowFilter] = useState(false);
  const [show, setShow] = useState(false);
  const [data, setData] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const { history, addPick, clearHistory } = useSpinHistory({
    storageKey: STORAGE_HISTORY,
    legacyLastKey: COOKIE_LAST,
    legacyCountKey: COOKIE_COUNT,
    findItem: findSpinIdol,
  });
  const lastPick = history[0] ?? null;
  const [localBreast, setLocalBreast] = useState(location.state?.breast ?? "");
  const [localWaist, setLocalWaist] = useState(location.state?.waist ?? "");
  const [localHips, setLocalHips] = useState(location.state?.hips ?? "");

  useEffect(() => {
    setLocalBreast(location.state?.breast ?? "");
    setLocalWaist(location.state?.waist ?? "");
    setLocalHips(location.state?.hips ?? "");
  }, [location.state?.breast, location.state?.waist, location.state?.hips]);

  useEffect(() => {
    const element = document.getElementById("filter-spin");
    if (!element) return;
    const observer = new ResizeObserver(() => setFilterHeight(element.clientHeight));
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  const idols = useMemo(() => {
    const state = location.state;
    return SPIN_IDOLS(
      state?.styles ?? null,
      state?.breast ?? "",
      state?.waist ?? "",
      state?.hips ?? ""
    );
  }, [location.state]);

  const toggleFilter = useCallback(() => {
    setShowFilter((prev) => !prev);
  }, []);

  const debouncedBreast = useDebouncedCallback((value) => {
    navigate(location.pathname, { state: { ...location.state, breast: value } });
  }, 300);

  const debouncedWaist = useDebouncedCallback((value) => {
    navigate(location.pathname, { state: { ...location.state, waist: value } });
  }, 300);

  const debouncedHips = useDebouncedCallback((value) => {
    navigate(location.pathname, { state: { ...location.state, hips: value } });
  }, 300);

  const handleChangeStyles = useCallback(
    (styles) => {
      navigate(location.pathname, { state: { ...location.state, styles } });
    },
    [navigate, location]
  );

  const toggleModal = useCallback(() => {
    setShow((prev) => !prev);
  }, []);

  const handleChangeData = useCallback((value) => {
    setData(value || null);
    setShow(true);
  }, []);

  const handleSpin = useCallback(() => {
    if (spinning || !idols.length) return;
    const started = reelRef.current?.spin(pickWeighted(idols)) ?? false;
    if (!started) return;
    setSpinning(true);
    setShowFilter(false);
  }, [spinning, idols]);

  const handleEnd = useCallback(
    (winner) => {
      addPick(winner.idIdol);
      setSpinning(false);
      handleChangeData(winner);
    },
    [addPick, handleChangeData]
  );

  const renderTile = useCallback(
    (item, selected) => (
      <SpinTile
        avatar={item.avatar}
        name={item.name}
        color={getIdolColor(item)}
        selected={selected}
      />
    ),
    []
  );

  return (
    <Fragment>
      <MobileFilterBar $borderColor={Pink}>
        <FilterToggleButton $fromColor={Pink} $toColor={Orange} onClick={toggleFilter}>
          {showFilter ? "Close" : "Filter"}
        </FilterToggleButton>
        <ResultBar>
          ( {idols.length + ` ${idols.length > 1 ? "idols" : "idol"}`} )
        </ResultBar>
      </MobileFilterBar>
      <FilterSpinContainer id={"filter-spin"} $borderColor={Pink} $showFilter={showFilter}>
        <RowFilter>
          <SelectCustom
            isMulti={true}
            isDisabled={spinning}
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
          <Input
            placeholder={"Min breast..."}
            type={"number"}
            disabled={spinning}
            value={localBreast}
            onChange={(e) => {
              const v = e.target.value;
              setLocalBreast(v);
              debouncedBreast(v);
            }}
          />
          <Input
            placeholder={"Max waist..."}
            type={"number"}
            disabled={spinning}
            value={localWaist}
            onChange={(e) => {
              const v = e.target.value;
              setLocalWaist(v);
              debouncedWaist(v);
            }}
          />
          <Input
            placeholder={"Min hips..."}
            type={"number"}
            disabled={spinning}
            value={localHips}
            onChange={(e) => {
              const v = e.target.value;
              setLocalHips(v);
              debouncedHips(v);
            }}
          />
          <Result>
            ( {idols.length + ` ${idols.length > 1 ? "idols" : "idol"}`} )
          </Result>
        </RowFilter>
      </FilterSpinContainer>
      <Container $filterHeight={filterHeight} $fromColor={Orange} $toColor={Pink}>
        {idols.length === 0 ? (
          <NotFound>Not Found</NotFound>
        ) : (
          <Fragment>
            <SpinReel
              ref={reelRef}
              pool={idols}
              renderItem={renderTile}
              onEnd={handleEnd}
            />
            <SpinControlBar>
              <SpinLastPick>
                Last pick:
                {lastPick ? (
                  <SpinLastPickName
                    $color={getIdolColor(lastPick)}
                    onClick={() => handleChangeData(lastPick)}
                  >
                    {lastPick.name}
                  </SpinLastPickName>
                ) : (
                  " —"
                )}
              </SpinLastPick>
              <SpinButton
                $fromColor={Pink}
                $toColor={Orange}
                disabled={spinning}
                onClick={handleSpin}
              >
                {spinning ? "Spinning..." : lastPick ? "Spin again" : "Spin"}
              </SpinButton>
            </SpinControlBar>
            {history.length > 0 && (
              <Fragment>
                <SpinSectionTitle>
                  History ({history.length})
                  <FilterToggleButton
                    $fromColor={Pink}
                    $toColor={Orange}
                    onClick={spinning ? undefined : clearHistory}
                  >
                    Clear
                  </FilterToggleButton>
                </SpinSectionTitle>
                <SpinHistoryList>
                  {history.map((item, index) => (
                    <SpinLastPickName
                      key={`${history.length - index}-${item.idIdol}`}
                      $color={getIdolColor(item)}
                      onClick={() => handleChangeData(item)}
                    >
                      #{history.length - index} {item.name}
                    </SpinLastPickName>
                  ))}
                </SpinHistoryList>
              </Fragment>
            )}
            <SpinSectionTitle>Pool ({idols.length})</SpinSectionTitle>
            <IdolGrid>
              {idols.map((item) => (
                <IdolItem key={item.idIdol}>
                  <IdolCard data={item} click={() => handleChangeData(item)} />
                </IdolItem>
              ))}
            </IdolGrid>
          </Fragment>
        )}
      </Container>
      <IdolDetail show={show} toggleModal={toggleModal} data={data} showVideos={true} />
    </Fragment>
  );
}

export default Spin;
