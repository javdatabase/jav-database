import styled from "styled-components";
import { Link } from "react-router-dom";

import { Black, White, LightPurple, DarkPurple, Pink, Orange } from "./colors";
import { center, fadeIn } from "./styled";
import { Regular, XLarge, XXLarge } from "./font";

// Route-level full-screen loading overlay
export const ContainerLoading = styled.div`
  position: absolute;
  z-index: 9999;
  width: 100vw;
  height: 100vh;
  top: 0px;
  left: 0px;
  background: rgba(0, 0, 0, 0.5);
  ${center}
`;

// Loading spinner image inside ContainerLoading
export const LoadingIconStyled = styled.img`
  width: 150px;
`;

// Route-level 404 page container
export const ContainerNotFound = styled.div`
  width: 100%;
  height: 100%;
  ${center};
  background: ${Black};
  color: ${White};
  font-size: ${XXLarge};
  line-height: 50px;
  text-align: center;
`;

// In-list "no results" message (used inside scrollable containers)
export const NotFoundMessage = styled.div`
  width: 100%;
  height: 200px;
  color: ${White};
  ${center};
  font-style: italic;
`;

// DVD / Video grid — 6 columns desktop, 4 at 1200px, 2 at mobile
export const DvdGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(6, 1fr);
  gap: 16px;
  padding: 30px 20px;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(4, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 10px;
    padding: 16px 12px;
  }
`;

// Idol / Star grid — 5 columns desktop, 3 at 1200px, 2 at mobile
export const IdolStarGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(5, 1fr);
  gap: 20px;
  padding: 30px 20px;
  width: 100%;
  box-sizing: border-box;

  @media (max-width: 1200px) {
    grid-template-columns: repeat(3, 1fr);
  }

  @media (max-width: 640px) {
    grid-template-columns: repeat(2, 1fr);
    gap: 12px;
    padding: 16px 12px;
  }
`;

// Single grid cell — centered flex column with fade-in
export const GridItem = styled.div`
  ${center}
  width: 100%;
  animation: ${fadeIn} 1s linear;
`;

// Grid cell for DVD grids (same as GridItem)
export const DvdItem = GridItem;

// GridItem with side padding for ranking/earnings lists
export const GridItemPadded = styled(GridItem)`
  padding: 0 20px;
  box-sizing: border-box;
`;

// Pagination wrapper at bottom of scrollable lists
export const PaginationContainer = styled.div`
  ${center}
  margin-bottom: 5px;
`;

// Best idol ribbon badge (used as Link)
export const BadgeIdol = styled(Link)`
  position: absolute;
  top: -4px;
  left: -28px;
  ${center}
  width: 80px;
  height: 26px;
  background: linear-gradient(to right, ${LightPurple}, ${DarkPurple});
  transform: rotate(135deg);
  text-align: center;
  text-decoration: none;
  font-size: ${Regular};
  color: ${White};
`;

// Full-screen overlay for mobile bottom sheets
export const DvdsSheetBackdrop = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  z-index: 510;
  background: rgba(0, 0, 0, 0.5);
`;

// Mobile bottom sheet panel for DVD lists
export const DvdsSheet = styled.div`
  position: fixed;
  bottom: 0;
  left: 0;
  right: 0;
  z-index: 520;
  background: ${(props) =>
    props.sheetBg || `linear-gradient(to right, ${Orange}, ${Pink})`};
  max-height: 60vh;
  padding: 16px;
  border-top-left-radius: 18px;
  border-top-right-radius: 18px;
  border-top: solid 3px ${Pink};
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  justify-content: center;
  overflow-y: auto;
`;

// Scrollable container without filter bar — Orange/Pink scrollbar
export const SimpleContainer = styled.div`
  position: relative;
  width: 100%;
  height: calc(var(--full-h) - var(--header-h) - 50px);
  overflow: auto;
  box-sizing: border-box;

  &::-webkit-scrollbar {
    width: 6px;
    background: transparent;
    border-radius: 12px;
  }

  &::-webkit-scrollbar-thumb {
    background: linear-gradient(${Orange}, ${Pink});
    border-radius: 10px;
  }
`;

// Scrollable container with dynamic filter height and scrollbar color props
export const FilterContainer = styled.div`
  position: relative;
  width: 100%;
  height: calc(
    var(--full-h) - var(--header-h) - ${(props) => props.$filterHeight}px - 50px
  );
  overflow: auto;
  box-sizing: border-box;

  &::-webkit-scrollbar {
    width: 6px;
    background: transparent;
    border-radius: 12px;
  }

  &::-webkit-scrollbar-thumb {
    background: linear-gradient(
      ${(props) => props.$fromColor},
      ${(props) => props.$toColor}
    );
    border-radius: 10px;
  }

  @media (max-width: 768px) {
    height: calc(var(--full-h) - var(--header-h) - 48px - 50px);
  }
`;

// Mobile filter toggle bar — hidden on desktop, shown on mobile
export const MobileFilterBar = styled.div`
  display: none;

  @media (max-width: 768px) {
    display: flex;
    align-items: center;
    justify-content: space-between;
    padding: 0 16px;
    height: 48px;
    border-bottom: solid 3px ${(props) => props.$borderColor};
    box-sizing: border-box;
    flex-shrink: 0;
  }
`;

// Toggle button inside MobileFilterBar
export const FilterToggleButton = styled.div`
  padding: 6px 16px;
  border-radius: 8px;
  background: linear-gradient(
    to right,
    ${(props) => props.$fromColor},
    ${(props) => props.$toColor}
  );
  color: ${White};
  cursor: pointer;
  font-size: ${Regular};
`;

// Row-layout filter panel with mobile slide-up sheet (Dvds/Videos pages)
export const FilterRowPanel = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  column-gap: 10px;
  row-gap: 20px;
  width: 100%;
  min-height: 80px;
  padding: 20px;
  border-bottom: solid 3px ${Pink};
  box-sizing: border-box;

  @media (max-width: 768px) {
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
    padding-bottom: 20px;
    row-gap: 10px;
    transform: translateY(${(props) => (props.$showFilter ? "0" : "100%")});
    transition: transform 0.3s ease-in-out;
  }
`;

// Column-layout filter panel with mobile slide-up sheet (Idols/Stars pages)
export const FilterColumnPanel = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
  width: 100%;
  padding: 10px 0;
  border-bottom: solid 3px ${(props) => props.$borderColor};
  box-sizing: border-box;

  @media (max-width: 768px) {
    position: fixed;
    bottom: 0;
    left: 0;
    right: 0;
    z-index: 520;
    background: ${Black};
    max-height: 80vh;
    overflow-y: auto;
    border-top: solid 3px ${(props) => props.$borderColor};
    border-bottom: none;
    padding: 10px 0 20px;
    transform: translateY(${(props) => (props.$showFilter ? "0" : "100%")});
    transition: transform 0.3s ease-in-out;
  }
`;

// Flex row wrapper for filter inputs
export const RowFilter = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  column-gap: 10px;
  row-gap: 20px;
  padding: 0 20px;
  box-sizing: border-box;

  @media (max-width: 768px) {
    row-gap: 10px;
  }
`;

// Inline result count — shown in MobileFilterBar (mobile) or any always-visible bar
export const FilterResult = styled.div`
  align-self: center;
  color: ${White};
  font-size: ${Regular};
`;

// Inline result count — desktop only, right-aligned flex item (used inside FilterRowPanel)
export const FilterResultDesktop = styled.div`
  margin-left: auto;
  align-self: center;
  color: ${White};
  font-size: ${Regular};

  @media (max-width: 768px) {
    display: none;
  }
`;

// Right-aligned flex result count (Idols/Stars) — desktop only, wraps with double row-gap
export const FilterResultPositioned = styled.div`
  margin-left: auto;
  align-self: center;
  color: ${White};
  font-size: ${Regular};

  @media (max-width: 768px) {
    display: none;
  }
`;

// Compact sort toolbar, visually distinct from the filter panel (Idols/Stars pages)
export const SortBar = styled.div`
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  padding: 14px 20px 4px;
  border-top: dashed 1px ${(props) => props.$borderColor};
  box-sizing: border-box;

  @media (max-width: 768px) {
    gap: 6px;
    padding: 12px 16px 4px;
  }
`;

export const SortLabel = styled.span`
  flex-shrink: 0;
  color: ${White};
  font-size: ${Regular};
  opacity: 0.6;
  white-space: nowrap;
`;

// Pill-shaped clickable sort field; $active toggles the gradient fill
export const SortChip = styled.div`
  display: flex;
  flex-shrink: 0;
  align-items: center;
  gap: 4px;
  padding: 4px 12px;
  border-radius: 999px;
  font-size: ${Regular};
  cursor: pointer;
  user-select: none;
  color: ${White};
  box-sizing: border-box;
  white-space: nowrap;
  border: solid 1px
    ${(props) => (props.$active ? "transparent" : props.$fromColor)};
  background: ${(props) =>
    props.$active
      ? `linear-gradient(to right, ${props.$fromColor}, ${props.$toColor})`
      : "transparent"};

  @media (max-width: 768px) {
    padding: 4px 10px;
  }
`;

// Corner badge showing the active sort value on a grid card (Idols/Stars pages)
export const SortBadge = styled.div`
  position: absolute;
  top: 8px;
  right: 8px;
  padding: 3px 9px;
  border-radius: 6px;
  font-size: ${Regular};
  font-weight: bold;
  white-space: nowrap;
  background: ${(props) => props.$background};
  color: ${(props) => props.$color};
`;

// Detail section below WaterWheelSlider — matches slider width, full-width on mobile
export const SliderDetailContainer = styled.div`
  ${center}
  margin-top: 20px;
  width: calc(100% - 90px);
  padding: 0 45px;

  @media (max-width: 640px) {
    width: calc(100% - 32px);
    padding: 0 16px;
  }
`;

// Virtuoso list wrapper with scrollbar for earnings/ranking pages
export const VirtuosoListWrapper = styled.div`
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
    background: linear-gradient(
      ${(props) => props.$fromColor},
      ${(props) => props.$toColor}
    );
    border-radius: 10px;
  }
`;

export const SpinControlBar = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: space-between;
  gap: 16px;
  padding: 0 20px;
  box-sizing: border-box;
  animation: ${fadeIn} 0.8s ease-in-out;

  @media (max-width: 640px) {
    padding: 0 16px;
  }
`;

export const SpinLastPick = styled.div`
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  color: ${White};
  font-size: ${Regular};
`;

export const SpinLastPickName = styled.span`
  padding: 4px 12px;
  border-radius: 999px;
  cursor: pointer;
  color: ${White};
  background: ${(props) => props.$color};
`;

export const SpinButton = styled.button`
  padding: 6px 16px;
  border: none;
  border-radius: 8px;
  font-family: Fredoka One;
  font-size: ${Regular};
  color: ${White};
  cursor: pointer;
  background: linear-gradient(
    to right,
    ${(props) => props.$fromColor},
    ${(props) => props.$toColor}
  );

  &:disabled {
    cursor: not-allowed;
    opacity: 0.5;
  }
`;

export const SpinPoolTitle = styled.div`
  padding: 30px 20px 0;
  color: ${White};
  font-size: ${XLarge};
  box-sizing: border-box;

  @media (max-width: 640px) {
    padding: 16px 12px 0;
  }
`;
