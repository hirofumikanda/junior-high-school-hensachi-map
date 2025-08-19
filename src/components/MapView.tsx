import { useEffect, useRef, useState } from "react";
import maplibregl from "maplibre-gl";
import "maplibre-gl/dist/maplibre-gl.css";
import { Protocol } from "pmtiles";
import { setupPopupHandler } from "../utils/popup";
import { setupPointerHandler } from "../utils/pointer";
import { onMapLoad } from "../utils/onMapLoad";
import { LegendItem } from "./LegendItem";

const MapView = () => {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<maplibregl.Map | null>(null);
  const [hensachi, setHensachi] = useState(40);

  useEffect(() => {
    const map = mapRef.current;
    if (map && map.isStyleLoaded()) {
      map.setFilter("junior_high_school_hensachi", [
        ">=",
        ["get", "min_hensachi"],
        hensachi,
      ]);
    }
  }, [hensachi]);

  useEffect(() => {
    const protocol = new Protocol();
    maplibregl.addProtocol("pmtiles", protocol.tile);

    const map = new maplibregl.Map({
      container: mapContainerRef.current!,
      style: "styles/style.json",
      center: [137.071, 36.243],
      zoom: 6,
      minZoom: 4,
      hash: true,
    });

    mapRef.current = map;

    map.addControl(new maplibregl.NavigationControl(), "top-right");

    map.on("load", () => {
      onMapLoad(map);
      map.setFilter("junior_high_school_hensachi", [
        ">=",
        ["get", "min_hensachi"],
        hensachi,
      ]);
    });

    setupPopupHandler(map);
    setupPointerHandler(map);

    return () => {
      map.remove();
    };
  }, []);

  return (
    <>
      <div
        style={{
          position: "absolute",
          left: 10,
          top: 10,
          zIndex: 2,
          background: "rgba(255,255,255,0.9)",
          padding: "10px 16px",
          borderRadius: "6px",
          fontSize: "15px",
          boxShadow: "0 1px 6px rgba(0,0,0,0.13)",
          minWidth: 220,
        }}
      >
        <div style={{ fontWeight: "bold", marginBottom: 6 }}>
          偏差値フィルター
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ fontSize: 13 }}>40</span>
          <input
            type="range"
            min={40}
            max={75}
            value={hensachi}
            onChange={(e) => setHensachi(Number(e.target.value))}
            style={{ flex: 1 }}
          />
          <span style={{ fontSize: 13 }}>75</span>
        </div>
        <div style={{ textAlign: "center", marginTop: 2, fontSize: 13 }}>
          現在: <b>{hensachi}</b>
        </div>
      </div>

      <div
        style={{
          position: "absolute",
          left: 10,
          bottom: 10,
          zIndex: 1,
          background: "rgba(255,255,255,0.85)",
          padding: "8px 14px",
          borderRadius: "4px",
          fontSize: "14px",
          boxShadow: "0 1px 4px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ fontWeight: "bold", marginBottom: 4 }}>
          中受偏差値凡例
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 2 }}>
          <LegendItem color="rgb(255, 215, 0)" text="SS" label="70-" />
          <LegendItem color="rgb(234, 179, 8)" text="S" label="65–69" />
          <LegendItem color="rgb(239, 68, 68)" text="A" label="60–64" />
          <LegendItem color="rgb(249, 115, 22)" text="B" label="55–59" />
          <LegendItem color="rgb(34, 197, 94)" text="C" label="50–54" />
          <LegendItem color="rgb(59, 130, 246)" text="D" label="45–49" />
          <LegendItem color="rgb(147, 51, 234)" text="E" label="40–44" />
          <LegendItem color="rgb(107, 114, 128)" text="F" label="-40" />
        </div>
      </div>
      <div ref={mapContainerRef} style={{ width: "100%", height: "100vh" }} />
    </>
  );
};

export default MapView;
