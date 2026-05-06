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

const ALL_EARNING_IDOLS = getAllEarningIdols();
const ALL_BONUS_IDOLS = getAllBonusIdols();
const ALL_ORIGINAL_IDOLS = getAllOriginalIdols();
const TOTAL_ORIGINAL_EARNINGS = getTotalOriginalEarnings();
const TOTAL_BONUS_EARNINGS = getTotalBonusEarnings();
const TOTAL_EARNINGS = getTotalIdolEarnings();
import Checkbox from "../../../components/UI/Checkbox/Checkbox";
import IdolEarning from "../../../components/Idols/IdolEarning";

import {
  White,
  Orange,
  Pink,
  LightPurple,
  DarkPurple,
  LightBlue,
  DarkBlue,
} from "../../../themes/colors";
import { center, fadeIn } from "../../../themes/styled";
import { XLarge } from "../../../themes/font";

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
    min-height: 48px;
    height: 48px;
    padding: 0 16px;
    flex-shrink: 0;
  }
`;

const CheckboxGroup = styled.div`
  display: flex;
  margin-left: 30px;

  @media (max-width: 640px) {
    margin-left: 8px;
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
  color: ${Pink};
`;

const ListWrapper = styled.div`
  width: 100%;
  height: calc(100vh - var(--header-h) - 80px);

  @media (max-width: 640px) {
    height: calc(100vh - var(--header-h) - 48px);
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
  const [initialScroll] = useState(() => Number(Cookies.get("scroll") || 0));

  const idols = useMemo(() => {
    if (get(location.state, "bonus", false)) {
      return ALL_BONUS_IDOLS;
    } else if (get(location.state, "original", false)) {
      return ALL_ORIGINAL_IDOLS;
    } else {
      return ALL_EARNING_IDOLS;
    }
  }, [location]);

  useEffect(() => {
    return () => {
      if (scrollerRef.current) {
        Cookies.set("scroll", String(scrollerRef.current.scrollTop || 0));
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

  return (
    <Fragment>
      <FilterIdolsContainer>
        <div style={{ display: "flex", alignItems: "center" }}>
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
        <Total>
          Total:{" "}
          <Value>
            {priceCurrency(
              get(location.state, "original", false)
                ? TOTAL_ORIGINAL_EARNINGS
                : get(location.state, "bonus", false)
                ? TOTAL_BONUS_EARNINGS
                : TOTAL_EARNINGS
            )}{" "}
            ❂ / {idols.length} ❁
          </Value>
        </Total>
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
