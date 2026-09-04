import React, { useRef, useState, useMemo, useEffect, Fragment } from "react";
import styled from "styled-components";
import Cookies from "js-cookie";
import { Virtuoso } from "react-virtuoso";

import { BonusRatio } from "../../helpers/earning-values";
import { priceCurrency } from "../../helpers/render-price";
import {
  getAllEarningStars,
  getTotalStarEarnings,
} from "../../services/upv/stars.service";
import {
  getAllEarningIdols,
  getTotalIdolEarnings,
} from "../../services/jav/idols.service";
import StarEarning from "../../components/Stars/StarEarning";
import IdolEarning from "../../components/Idols/IdolEarning";

import { Grey, Blue, White, Pink } from "../../themes/colors";
import { XLarge } from "../../themes/font";
import {
  GridItemPadded as Item,
  VirtuosoListWrapper as ListWrapper,
} from "../../themes/components";

const COOKIE_KEY = "common-top-earnings-scroll";

const FilterStarsContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: flex-end;
  width: 100%;
  min-height: 80px;
  padding: 20px 0px;
  border-bottom: solid 3px ${Blue};
  box-sizing: border-box;

  @media (max-width: 640px) {
    min-height: 48px;
    height: 48px;
    padding: 0 16px;
    flex-shrink: 0;
  }
`;

const Total = styled.div`
  align-self: center;
  color: ${White};
  font-size: ${XLarge};
  margin-right: 30px;

  @media (max-width: 640px) {
    margin-right: 0;
    font-size: 14px;
  }
`;

const Value = styled.span`
  color: ${Blue};
`;

const SubValue = styled.span`
  color: ${Pink};
`;

function TopEarnings() {
  const scrollerRef = useRef(null);
  const [initialScroll] = useState(() => Number(Cookies.get(COOKIE_KEY) || 0));

  const allEarningStars = useMemo(() => getAllEarningStars(), []);
  const allEarningIdols = useMemo(() => getAllEarningIdols(), []);
  const starTotalEarnings = useMemo(() => getTotalStarEarnings(), []);
  const idolTotalEarnings = useMemo(() => getTotalIdolEarnings(), []);

  const data = useMemo(() => {
    return []
      .concat(allEarningStars, allEarningIdols)
      .sort(
        (a, b) =>
          b.earnings +
          b.bonus * BonusRatio -
          (a.earnings + a.bonus * BonusRatio),
      )
      .map((item, index) => ({ ...item, position: index + 1 }));
  }, [allEarningStars, allEarningIdols]);

  const total = useMemo(() => {
    return starTotalEarnings + idolTotalEarnings;
  }, [starTotalEarnings, idolTotalEarnings]);

  useEffect(() => {
    const saveScroll = () => {
      if (scrollerRef.current) {
        Cookies.set(COOKIE_KEY, String(scrollerRef.current.scrollTop || 0));
      }
    };

    let raf;
    const handleScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(saveScroll);
    };

    const scroller = scrollerRef.current;
    scroller?.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("beforeunload", saveScroll);

    return () => {
      cancelAnimationFrame(raf);
      scroller?.removeEventListener("scroll", handleScroll);
      window.removeEventListener("beforeunload", saveScroll);
      saveScroll();
    };
  }, []);

  return (
    <Fragment>
      <FilterStarsContainer>
        <Total>
          Total: <Value>{priceCurrency(total)} ❂ </Value>
          <SubValue>/ {data.length} ❁</SubValue>
        </Total>
      </FilterStarsContainer>
      <ListWrapper $fromColor={Grey} $toColor={Blue}>
        <Virtuoso
          style={{ height: "100%" }}
          data={data}
          initialScrollTop={initialScroll}
          scrollerRef={(ref) => {
            if (ref) scrollerRef.current = ref;
          }}
          components={{
            Header: () => <div style={{ height: 20 }} />,
            Footer: () => <div style={{ height: 20 }} />,
          }}
          itemContent={(index, item) => (
            <Item>
              {item.idStar ? (
                <StarEarning data={item} overall={"true"} />
              ) : (
                <IdolEarning data={item} overall={"true"} />
              )}
            </Item>
          )}
        />
      </ListWrapper>
    </Fragment>
  );
}

export default TopEarnings;
