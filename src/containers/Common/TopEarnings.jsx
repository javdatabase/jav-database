import React, {
  useRef,
  useState,
  useMemo,
  useEffect,
  Fragment,
} from "react";
import styled from "styled-components";
import Cookies from "js-cookie";
import { Virtuoso } from "react-virtuoso";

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
import { center, fadeIn } from "../../themes/styled";
import { XLarge } from "../../themes/font";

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

const ListWrapper = styled.div`
  width: 100%;
  height: calc(var(--full-h) - var(--header-h) - 80px);

  @media (max-width: 640px) {
    height: calc(var(--full-h) - var(--header-h) - 48px);
  }

  [data-virtuoso-scroller="true"]::-webkit-scrollbar {
    width: 6px;
    background: transparent;
    border-radius: 12px;
  }

  [data-virtuoso-scroller="true"]::-webkit-scrollbar-thumb {
    background: linear-gradient(${Grey}, ${Blue});
    border-radius: 10px;
  }
`;

const Item = styled.div`
  ${center}
  width: 100%;
  padding: 0 20px;
  box-sizing: border-box;
  animation: ${fadeIn} 1s linear;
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
      .sort((a, b) => b.earnings + b.bonus * 4 - (a.earnings + a.bonus * 4))
      .map((item, index) => ({ ...item, position: index + 1 }));
  }, [allEarningStars, allEarningIdols]);

  const total = useMemo(() => {
    return starTotalEarnings + idolTotalEarnings;
  }, [starTotalEarnings, idolTotalEarnings]);

  useEffect(() => {
    return () => {
      if (scrollerRef.current) {
        Cookies.set(COOKIE_KEY, String(scrollerRef.current.scrollTop || 0));
      }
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
      <ListWrapper>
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
