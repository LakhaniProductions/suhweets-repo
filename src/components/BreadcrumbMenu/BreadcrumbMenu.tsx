import React from "react";
import { Link } from "react-router-dom";
import "./breadcrumbMenu.css";
import { BreadcrumbMenuProps } from "./BreadcrumbMenuProps.types";

const BreadcrumbMenu = (props: BreadcrumbMenuProps) => {
  return (
    <div className="bread-crumb-container">
      {props.data.map((item: { url: string; linkText: string }, i, arr) =>
        i === arr.length - 2 ? (
          <React.Fragment key={item.url || i}>
            <p className="active-crumb">{item.linkText}</p>
            <span>&gt;</span>
          </React.Fragment>
        ) : (
          <React.Fragment key={item.url || i}>
            <Link to={item.url}>{item.linkText}</Link>
            {i < props.data.length - 1 && <span>&gt;</span>}
          </React.Fragment>
        )
      )}
    </div>
  );
};

export default BreadcrumbMenu;
