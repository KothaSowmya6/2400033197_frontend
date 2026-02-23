import React from "react";
import "./styles.css";

const Funds = ({ funds = [], onSelect, showActions = true, showHeader = false }) => {
  const list = (
    <div className="funds-list">
      {funds.length === 0 && (
        <p className="small" style={{ padding: "var(--space-4)" }}>
          No funds to display.
        </p>
      )}
      {funds.map((f) => (
        <div className="fund-row" key={f.id}>
          <div>
            <div className="fund-row-title">
              {f.name} <span className="badge">{f.type}</span>
            </div>
            <div className="small">
              NAV: ₹{f.nav.toFixed(2)} • AUM: ₹{(f.aum / 1e7).toFixed(2)} Cr •
              Return(1Y): {f.return1y}%
            </div>
          </div>
          <div className="fund-row-actions">
            <span className="small">Risk: <strong>{f.risk}</strong></span>
            {showActions && (
              <button className="btn" onClick={() => onSelect?.(f)}>
                Select
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  );

  if (showHeader) {
    return (
      <div className="page">
        <div className="header-row">
          <div>
            <h2 className="h1">Available Mutual Funds</h2>
            <div className="small">Browse funds, view NAV, and see basic stats.</div>
          </div>
        </div>
        {list}
      </div>
    );
  }

  return list;
};

export default Funds;