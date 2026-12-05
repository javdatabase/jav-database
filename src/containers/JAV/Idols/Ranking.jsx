import React, { useRef, useState, useMemo, useEffect } from "react";
import styled from "styled-components";
import Cookies from "js-cookie";
import { Virtuoso } from "react-virtuoso";

import { getAllIdolsDetail } from "../../../services/jav/idols.service";
import IdolRanking from "../../../components/Idols/IdolRanking";

import { Orange, Pink } from "../../../themes/colors";
import { GridItemPadded as IdolItem } from "../../../themes/components";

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

function Ranking() {
  const scrollerRef = useRef(null);
  const [initialScroll] = useState(() => Number(Cookies.get(COOKIE_KEY) || 0));
  const allIdolsDetail = useMemo(() => getAllIdolsDetail(), []);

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
