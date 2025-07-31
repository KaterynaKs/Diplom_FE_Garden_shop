import React from "react";
import { useNavigate } from "react-router-dom";
import './NavigationMenu.scss';

function NavigationMenu({ breadcrumbs, isVisible }) {
  const navigate = useNavigate();

  if (!isVisible) return null;

  return (
    <div className="categories-product__nav-wrapper">
      <div className="categories-product__nav">
        {breadcrumbs.map((crumb, i) => (
          <React.Fragment key={crumb.label}>
            <button
              className="back-link"
              onClick={() => crumb.onClick && crumb.onClick(navigate)}
              disabled={!crumb.onClick}
            >
              {crumb.label}
            </button>
            {i < breadcrumbs.length - 1 && (
              <span className="categories-product__connector__line"></span>
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default NavigationMenu;