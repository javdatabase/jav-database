import React, {
  Fragment,
  useRef,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useDebouncedCallback } from "use-debounce";

import { SPIN_STARS, findSpinStar } from "../../../services/upv/spin.service";
import { pickWeighted } from "../../../utils/weighted-random";
import useSpinHistory from "../../../hooks/useSpinHistory";
import Input from "../../../components/UI/Input/Input";
import SpinReel from "../../../components/UI/SpinReel/SpinReel";
import SpinTile from "../../../components/UI/SpinReel/SpinTile";
import StarCard from "../../../components/Stars/StarCard";
import StarDetail from "../../../components/Stars/StarDetail";

import { Blue, Grey } from "../../../themes/colors";
import {
  IdolStarGrid as StarGrid,
  GridItem as StarItem,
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

const STORAGE_HISTORY = "upv-spin-history";
const COOKIE_COUNT = "upv-spin-count";
const COOKIE_LAST = "upv-spin-last";

const STAR_COLOR = `linear-gradient(to right, ${Blue}, ${Grey})`;

function Spin() {
  const navigate = useNavigate();
  const location = useLocation();
  const reelRef = useRef(null);
  const [filterHeight, setFilterHeight] = useState(80);
  const [showFilter, setShowFilter] = useState(false);
  const [show, setShow] = useState(false);
  const [data, setData] = useState(null);
  const [spinning, setSpinning] = useState(false);
  const { history, addPick, clearHistory } = useSpinHistory({
    storageKey: STORAGE_HISTORY,
    legacyLastKey: COOKIE_LAST,
    legacyCountKey: COOKIE_COUNT,
    findItem: findSpinStar,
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

  const stars = useMemo(() => {
    const state = location.state;
    return SPIN_STARS(state?.breast ?? "", state?.waist ?? "", state?.hips ?? "");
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

  const toggleModal = useCallback(() => {
    setShow((prev) => !prev);
  }, []);

  const handleChangeData = useCallback((value) => {
    setData(value || null);
    setShow(true);
  }, []);

  const handleSpin = useCallback(() => {
    if (spinning || !stars.length) return;
    const started = reelRef.current?.spin(pickWeighted(stars)) ?? false;
    if (!started) return;
    setSpinning(true);
    setShowFilter(false);
  }, [spinning, stars]);

  const handleEnd = useCallback(
    (winner) => {
      addPick(winner.idStar);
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
        color={STAR_COLOR}
        selected={selected}
      />
    ),
    []
  );

  return (
    <Fragment>
      <MobileFilterBar $borderColor={Blue}>
        <FilterToggleButton $fromColor={Blue} $toColor={Grey} onClick={toggleFilter}>
          {showFilter ? "Close" : "Filter"}
        </FilterToggleButton>
        <ResultBar>
          ( {stars.length + ` ${stars.length > 1 ? "stars" : "star"}`} )
        </ResultBar>
      </MobileFilterBar>
      <FilterSpinContainer id={"filter-spin"} $borderColor={Blue} $showFilter={showFilter}>
        <RowFilter>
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
            ( {stars.length + ` ${stars.length > 1 ? "stars" : "star"}`} )
          </Result>
        </RowFilter>
      </FilterSpinContainer>
      <Container $filterHeight={filterHeight} $fromColor={Blue} $toColor={Grey}>
        {stars.length === 0 ? (
          <NotFound>Not Found</NotFound>
        ) : (
          <Fragment>
            <SpinReel
              ref={reelRef}
              pool={stars}
              renderItem={renderTile}
              onEnd={handleEnd}
            />
            <SpinControlBar>
              <SpinLastPick>
                Last pick:
                {lastPick ? (
                  <SpinLastPickName
                    $color={STAR_COLOR}
                    onClick={() => handleChangeData(lastPick)}
                  >
                    {lastPick.name}
                  </SpinLastPickName>
                ) : (
                  " —"
                )}
              </SpinLastPick>
              <SpinButton
                $fromColor={Blue}
                $toColor={Grey}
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
                    $fromColor={Blue}
                    $toColor={Grey}
                    onClick={spinning ? undefined : clearHistory}
                  >
                    Clear
                  </FilterToggleButton>
                </SpinSectionTitle>
                <SpinHistoryList>
                  {history.map((item, index) => (
                    <SpinLastPickName
                      key={`${history.length - index}-${item.idStar}`}
                      $color={STAR_COLOR}
                      onClick={() => handleChangeData(item)}
                    >
                      #{history.length - index} {item.name}
                    </SpinLastPickName>
                  ))}
                </SpinHistoryList>
              </Fragment>
            )}
            <SpinSectionTitle>Pool ({stars.length})</SpinSectionTitle>
            <StarGrid>
              {stars.map((item) => (
                <StarItem key={item.idStar}>
                  <StarCard data={item} click={() => handleChangeData(item)} />
                </StarItem>
              ))}
            </StarGrid>
          </Fragment>
        )}
      </Container>
      <StarDetail show={show} toggleModal={toggleModal} data={data} />
    </Fragment>
  );
}

export default Spin;
