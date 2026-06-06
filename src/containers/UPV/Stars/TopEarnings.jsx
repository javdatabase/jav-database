import React, { useRef, useState, useMemo, useEffect, Fragment } from "react";
import styled from "styled-components";
import Cookies from "js-cookie";
import { Virtuoso } from "react-virtuoso";

import { priceCurrency } from "../../../helpers/render-price";
import {
  getAllEarningStars,
  getTotalStarEarnings,
} from "../../../services/upv/stars.service";
import StarEarning from "../../../components/Stars/StarEarning";

import { Grey, Blue, White } from "../../../themes/colors";
import { XLarge } from "../../../themes/font";
import {
  GridItemPadded as StarItem,
  VirtuosoListWrapper as ListWrapper,
} from "../../../themes/components";

const COOKIE_KEY = "upv-top-earnings-scroll";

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

function TopEarnings() {
  const scrollerRef = useRef(null);
  const [initialScroll] = useState(() => Number(Cookies.get(COOKIE_KEY) || 0));
  const allEarningStars = useMemo(() => getAllEarningStars(), []);
  const totalEarnings = useMemo(() => getTotalStarEarnings(), []);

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
          Total:{" "}
          <Value>
            {priceCurrency(totalEarnings)} ❂ / {allEarningStars.length} ❁
          </Value>
        </Total>
      </FilterStarsContainer>
      <ListWrapper $fromColor={Grey} $toColor={Blue}>
        <Virtuoso
          style={{ height: "100%" }}
          data={allEarningStars}
          initialScrollTop={initialScroll}
          scrollerRef={(ref) => {
            if (ref) scrollerRef.current = ref;
          }}
          components={{
            Header: () => <div style={{ height: 20 }} />,
            Footer: () => <div style={{ height: 20 }} />,
          }}
          itemContent={(index, star) => (
            <StarItem>
              <StarEarning data={star} />
            </StarItem>
          )}
        />
      </ListWrapper>
    </Fragment>
  );
}

export default TopEarnings;
