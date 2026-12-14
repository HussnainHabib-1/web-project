import { useState } from "react";
import { StatusBadge } from "../components/Badge";
import { Button } from "../components/Button";
import { Card, FilterBar, InfoGrid, Pagination, Stat } from "../components/Card";
import { Icon } from "../components/Icon";
import { useToast } from "../hooks/useToast";
import { inventoryItemsData } from "../services/tailorData";

export function Inventory({ go }) {
  return (
    <>
      <div className="stat-grid four">
        <Stat icon="box" label="Total items" value="286" change="18 categories" />
        <Stat icon="wallet" label="Stock value" value="Rs. 842k" change="+8.2%" />
        <Stat icon="clock" label="Low stock" value="12" change="Needs attention" tone="amber" />
        <Stat icon="box" label="Out of stock" value="3" change="Restock now" tone="red" />
      </div>
      <Card title="All inventory">
        <FilterBar
          placeholder="Search item, SKU or color…"
          filters={["All categories", "Stock status"]}
        />
        <div className="table-scroll">
          <table>
            <thead>
              <tr>
                {[
                  "Item ID",
                  "Material",
                  "Category",
                  "Color",
                  "Quantity",
                  "Unit",
                  "Cost",
                  "Status",
                  "",
                ].map((x) => (
                  <th key={x}>{x}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {inventoryItemsData.map((r) => (
                <tr key={r[0]} onClick={() => go("inventory-detail")}>
                  {r.map((x, i) => (
                    <td key={i}>
                      {i === 1 ? (
                        <span className="material-cell">
                          <i
                            style={{
                              background:
                                r[3] === "Ivory"
                                  ? "#eee8dc"
                                  : r[3] === "Gold"
                                    ? "#b99555"
                                    : r[3] === "Navy"
                                      ? "#1e314c"
                                      : "#4c4a49",
                            }}
                          />
                          <b>{x}</b>
                        </span>
                      ) : i === 0 ? (
                        <b>{x}</b>
                      ) : i === 7 ? (
                        <StatusBadge status={x} />
                      ) : (
                        x
                      )}
                    </td>
                  ))}
                  <td>
                    <Icon name="more" />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination />
      </Card>
    </>
  );
}

export function InventoryDetail() {
  const [stock, setStock] = useState(18.5);
  const { message, showToast } = useToast();
  const update = (amount, text) => {
    setStock((current) => current + amount);
    showToast(text);
  };
  return (
    <>
      {message && (
        <div className="toast success">
          <Icon name="check" />
          <span>
            <b>Inventory updated</b>
            <small>{message}</small>
          </span>
        </div>
      )}
      <div className="detail-toolbar">
        <div className="material-hero" />
        <div>
          <b>Italian Wool · Charcoal</b>
          <small>Fabric · Worsted wool</small>
        </div>
        <span />
        <Button variant="secondary" onClick={() => update(20, "Purchase of 20 meters recorded")}>
          Record purchase
        </Button>
        <Button onClick={() => update(5, "5 meters added to current stock")}>Update stock</Button>
      </div>
      <div className="stat-grid four">
        <Stat icon="box" label="Current stock" value={`${stock} m`} change="Healthy level" />
        <Stat icon="wallet" label="Stock value" value="Rs. 44,400" change="At purchase cost" />
        <Stat icon="clock" label="Low-stock at" value="8 m" change="10.5 m buffer" />
        <Stat icon="chart" label="Used this month" value="12.5 m" change="+2.5 m vs Jan" />
      </div>
      <div className="detail-grid">
        <Card title="Stock activity">
          <div className="activity">
            {[
              ["Used for order ST-2026-0239", "−3.5 m · Feb 21"],
              ["Purchase from Lahore Textile House", "+20 m · Feb 12"],
              ["Used for order ST-2026-0218", "−4 m · Feb 08"],
            ].map((x) => (
              <div key={x[0]}>
                <i />
                <span>
                  <b>{x[0]}</b>
                  <small>{x[1]}</small>
                </span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Item details">
          <InfoGrid
            items={[
              ["SKU", "FAB-0218"],
              ["Supplier", "Lahore Textile House"],
              ["Unit cost", "Rs. 2,400 / meter"],
              ["Location", "Rack A · Shelf 3"],
            ]}
          />
        </Card>
      </div>
    </>
  );
}
