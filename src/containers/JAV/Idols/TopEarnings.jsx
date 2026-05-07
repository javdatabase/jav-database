import React, {
  Fragment,
  useRef,
  useState,
  useMemo,
  useEffect,
  useCallback,
} from "react";
import { get } from "lodash";
import styled from "styled-components";
import { useNavigate, useLocation } from "react-router-dom";
import Cookies from "js-cookie";
import { Virtuoso } from "react-virtuoso";

import { priceCurrency } from "../../../helpers/render-price";
import {
  getAllEarningIdols,
  getAllBonusIdols,
  getAllOriginalIdols,
  getTotalOriginalEarnings,
  getTotalBonusEarnings,
  getTotalIdolEarnings,
} from "../../../services/jav/idols.service";
import Checkbox from "../../../components/UI/Checkbox/Checkbox";
import IdolEarning from "../../../components/Idols/IdolEarning";

import {
  White,
  Black,
  Orange,
  Pink,
  LightPurple,
  DarkPurple,
  LightBlue,
  DarkBlue,
} from "../../../themes/colors";
import { center, fadeIn } from "../../../themes/styled";
import { Regular, XLarge } from "../../../themes/font";

const COOKIE_KEY = "jav-top-earnings-scroll";

const MobileFilterBar = styled.div`
  display: none;

  @media (max-width: 640px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
    height: 48px;
    border-bottom: solid 3px ${Pink};
    box-sizing: border-box;
    flex-shrink: 0;
  }
`;

const FilterToggleButton = styled.div`
  padding: 6px 16px;
  border-radius: 8px;
  background: linear-gradient(to right, ${Pink}, ${Orange});
  color: ${White};
  cursor: pointer;
  font-size: ${Regular};
`;

const FilterIdolsContainer = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  justify-content: space-between;
  width: 100%;
  min-height: 80px;
  padding: 20px 0px;
  border-bottom: solid 3px ${Pink};
  box-sizing: border-box;

  @media (max-width: 640px) {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 520;
    background: ${Black};
    max-height: 80vh;
    overflow-y: auto;
    border-top: solid 3px ${Pink};
    border-bottom: none;
    padding: 20px 16px;
    flex-direction: column;
    align-items: flex-start;
    justify-content: flex-start;
    gap: 12px;
    transform: translateY(${(props) => (props.showFilter ? "0" : "100%")});
    transition: transform 0.3s ease-in-out;
  }
`;

const CheckboxGroup = styled.div`
  display: flex;
`;

const Total = styled.div`
  align-self: center;
  color: ${White};
  font-size: ${XLarge};
  margin-right: 30px;

  @media (max-width: 640px) {
    display: none;
  }
`;

const MobileTotal = styled.div`
  display: none;

  @media (max-width: 640px) {
    display: flex;
    align-items: center;
    gap: 4px;
    align-self: center;
    color: ${White};
    font-size: 14px;
  }
`;

const Value = styled.span`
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

function TopEarnings() {
  const navigate = useNavigate();
  const location = useLocation();
  const scrollerRef = useRef(null);
  const [initialScroll] = useState(() => Number(Cookies.get(COOKIE_KEY) || 0));
  const [showFilter, setShowFilter] = useState(false);

  const allEarningIdols = useMemo(() => getAllEarningIdols(), []);
  const allBonusIdols = useMemo(() => getAllBonusIdols(), []);
  const allOriginalIdols = useMemo(() => getAllOriginalIdols(), []);
  const totalOriginalEarnings = useMemo(() => getTotalOriginalEarnings(), []);
  const totalBonusEarnings = useMemo(() => getTotalBonusEarnings(), []);
  const totalEarnings = useMemo(() => getTotalIdolEarnings(), []);

  const toggleFilter = useCallback(() => {
    setShowFilter((prev) => !prev);
  }, []);

  const idols = useMemo(() => {
    if (get(location.state, "bonus", false)) {
      return allBonusIdols;
    } else if (get(location.state, "original", false)) {
      return allOriginalIdols;
    } else {
      return allEarningIdols;
    }
  }, [location.state, allBonusIdols, allOriginalIdols, allEarningIdols]);

  useEffect(() => {
    return () => {
      if (scrollerRef.current) {
        Cookies.set(COOKIE_KEY, String(scrollerRef.current.scrollTop || 0));
      }
    };
  }, []);

  const handleChangeBonus = useCallback(() => {
    navigate(location.pathname, {
      state: {
        original: false,
        bonus: !get(location.state, "bonus", false),
      },
    });
  }, [navigate, location]);

  const handleChangeOriginal = useCallback(() => {
    navigate(location.pathname, {
      state: {
        original: !get(location.state, "original", false),
        bonus: false,
      },
    });
  }, [navigate, location]);

  const totalValue = (
    <Value>
      {priceCurrency(
        get(location.state, "original", false)
          ? totalOriginalEarnings
          : get(location.state, "bonus", false)
          ? totalBonusEarnings
          : totalEarnings
      )}{" "}
      ❂ / {idols.length} ❁
    </Value>
  );

  return (
    <Fragment>
      <MobileFilterBar>
        <FilterToggleButton onClick={toggleFilter}>
          {showFilter ? "Close" : "Filter"}
        </FilterToggleButton>
        <MobileTotal>Total: {totalValue}</MobileTotal>
      </MobileFilterBar>
      <FilterIdolsContainer showFilter={showFilter}>
        <div style={{ display: "flex", alignItems: "center", gap: "24px" }}>
          <CheckboxGroup>
            <Checkbox
              label={"Bonus"}
              value={get(location.state, "bonus", false)}
              onChange={handleChangeBonus}
              customColor={`linear-gradient(to right, ${LightPurple}, ${DarkPurple})`}
            />
          </CheckboxGroup>
          <CheckboxGroup>
            <Checkbox
              label={"Original"}
              value={get(location.state, "original", false)}
              onChange={handleChangeOriginal}
              customColor={`linear-gradient(to right, ${LightBlue}, ${DarkBlue})`}
            />
          </CheckboxGroup>
        </div>
        <Total>Total: {totalValue}</Total>
      </FilterIdolsContainer>
      <ListWrapper>
        <Virtuoso
          style={{ height: "100%" }}
          data={idols}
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
              <IdolEarning data={idol} />
            </IdolItem>
          )}
        />
      </ListWrapper>
    </Fragment>
  );
}

export default TopEarnings;
