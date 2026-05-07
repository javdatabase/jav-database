import React, { useRef, useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import Cookies from "js-cookie";
import { Virtuoso } from "react-virtuoso";

import { getAllIdolsDetail } from "../../../services/jav/idols.service";
import IdolRanking from "../../../components/Idols/IdolRanking";

import { Orange, Pink } from "../../../themes/colors";
import { center, fadeIn } from "../../../themes/styled";

const COOKIE_KEY = "jav-ranking-scroll";

const ListWrapper = styled.div`
  width: 100%;
  height: calc(var(--full-h) - var(--header-h));

  [data-virtuoso-scroller="true"]::-webkit-scrollbar {
    width: 6px;
    background: transparent;
    border-radius: 12px;
  }

  [data-virtuoso-scroller="true"]::-webkit-scrollbar-thumb {
    background: linear-gradient(${Orange}, ${Pink});
    border-radius: 10px;
  }
`;

const IdolItem = styled.div`
  ${center};
  width: 100%;
  padding: 0 20px;
  box-sizing: border-box;
  animation: ${fadeIn} 1s linear;
`;

function Ranking() {
  const scrollerRef = useRef(null);
  const [initialScroll] = useState(() => Number(Cookies.get(COOKIE_KEY) || 0));
  const allIdolsDetail = useMemo(() => getAllIdolsDetail(), []);

  useEffect(() => {
    return () => {
      if (scrollerRef.current) {
        Cookies.set(COOKIE_KEY, String(scrollerRef.current.scrollTop || 0));
      }
    };
  }, []);

  return (
    <ListWrapper>
      <Virtuoso
        style={{ height: "100%" }}
        data={allIdolsDetail}
        initialScrollTop={initialScroll}
        scrollerRef={(ref) => {
          if (ref) scrollerRef.current = ref;
        }}
        components={{
          Header: () => <div style={{ height: 20 }} />,
          Footer: () => <div style={{ height: 20 }} />,
        }}
        itemContent={(index, idol) => (
          <IdolItem>
            <IdolRanking data={idol} />
          </IdolItem>
        )}
      />
    </ListWrapper>
  );
}

export default Ranking;
