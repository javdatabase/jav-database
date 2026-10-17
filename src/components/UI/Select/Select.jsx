import React, { memo } from "react";
import Select from "react-select";

import { Large } from "../../../themes/font";
import { Grey, White } from "../../../themes/colors";

const selectStyle = {
  control: (styles, { isDisabled }) => ({
    ...styles,
    width: "100%",
    minHeight: "40px",
    borderRadius: "6px",
    border: "none",
    backgroundColor: White,
    opacity: isDisabled ? 0.5 : 1,
  }),
  option: (styles) => ({
    ...styles,
    fontSize: Large,
  }),
  input: (styles) => ({
    ...styles,
    fontFamily: "Fredoka One",
    fontSize: Large,
  }),
  placeholder: (styles) => ({
    ...styles,
    fontFamily: "Fredoka One",
    fontSize: Large,
    color: Grey,
    opacity: 1,
  }),
  singleValue: (styles) => ({ ...styles, fontSize: Large }),
  multiValue: (styles, { data }) => ({
    ...styles,
    fontSize: Large,
    background: data.colors
      ? `linear-gradient(to right, ${data.colors[0]}, ${data.colors[1]})`
      : data.color,
  }),
  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
};

function Selectable({ menuPlacement = "auto", ...props }) {
  return (
    <Select
      {...props}
      styles={selectStyle}
      menuPlacement={menuPlacement}
      menuPortalTarget={document.body}
      menuPosition="fixed"
    />
  );
}

const MemoSelectable = memo(Selectable);

export default MemoSelectable;
