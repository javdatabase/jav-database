import React, {
  Fragment,
  useRef,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from "react";
import styled from "styled-components";
import Cookies from "js-cookie";
import { useNavigate, useLocation } from "react-router-dom";
import { useDebouncedCallback } from "use-debounce";

import ModelStyles from "../../../helpers/model-styles";
import { modelStyle } from "../../../helpers/render-color";
import { checkBestIdol } from "../../../services/jav/common.service";
import { SPIN_IDOLS, findSpinIdol } from "../../../services/jav/spin.service";
import { pickWeighted } from "../../../utils/weighted-random";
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
  SpinPoolTitle,
} from "../../../themes/components";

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
  const [count, setCount] = useState(() => Number(Cookies.get(COOKIE_COUNT) || 0));
  const [lastPick, setLastPick] = useState(() => findSpinIdol(Cookies.get(COOKIE_LAST) ?? ""));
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
    setSpinning(true);
    setShowFilter(false);
    reelRef.current?.spin(pickWeighted(idols));
  }, [spinning, idols]);

  const handleEnd = useCallback(
    (winner) => {
      const next = count + 1;
      Cookies.set(COOKIE_COUNT, String(next));
      Cookies.set(COOKIE_LAST, winner.idIdol);
      setCount(next);
      setLastPick(winner);
      setSpinning(false);
      handleChangeData(winner);
    },
    [count, handleChangeData]
  );

  const renderTile = useCallback(
    (item) => (
      <SpinTile
        avatar={item.avatar}
        name={item.name}
        color={getIdolColor(item)}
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
              fromColor={Pink}
              toColor={Orange}
            />
            <SpinControlBar>
              <SpinLastPick>
                Last pick ({count}):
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
            <SpinPoolTitle>Pool ({idols.length})</SpinPoolTitle>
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
