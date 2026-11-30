import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { STOCK_DATA } from "../../data/stocks/bestTimeToBuyStock";

type TradingMonitorTerminalProps = {
  revealedCount?: number; // 1 to 6 days revealed
  activeDayIndex?: number; // current cursor/scrubber day (0 to 5)
  showBuyMarker?: boolean;
  showSellMarker?: boolean;
  showProfitConnector?: boolean;
  showTradeSummary?: boolean;
  highlightTuesday?: boolean;
  highlightFriday?: boolean;
};

export const TradingMonitorTerminal: React.FC<TradingMonitorTerminalProps> = ({
  revealedCount = 6,
  activeDayIndex = 5,
  showBuyMarker = false,
  showSellMarker = false,
  showProfitConnector = false,
  showTradeSummary = false,
  highlightTuesday = false,
  highlightFriday = false,
}) => {
  const frame = useCurrentFrame();

  // Chart dimensions inside terminal
  const chartWidth = 660;
  const chartHeight = 440;
  const paddingLeft = 65;
  const paddingRight = 45;
  const paddingTop = 45;
  const paddingBottom = 60;

  const innerWidth = chartWidth - paddingLeft - paddingRight;
  const innerHeight = chartHeight - paddingTop - paddingBottom;

  // Price range 0 to 8 (so prices 1 to 7 have breathing room)
  const minPrice = 0;
  const maxPrice = 8;

  const getX = (index: number) => paddingLeft + (index / 5) * innerWidth;
  const getY = (price: number) => paddingTop + (1 - (price - minPrice) / (maxPrice - minPrice)) * innerHeight;

  // Build SVG path for revealed days
  const points = STOCK_DATA.days.slice(0, revealedCount).map((d, i) => ({
    x: getX(i),
    y: getY(d.price),
    price: d.price,
    day: d.shortDay,
    open: d.open,
    high: d.high,
    low: d.low,
    close: d.close,
    volume: d.volume,
  }));

  const linePath = points.reduce((acc, pt, idx) => {
    if (idx === 0) return `M ${pt.x} ${pt.y}`;
    // Smooth Bezier curve between financial points
    const prev = points[idx - 1];
    const cpX1 = prev.x + (pt.x - prev.x) * 0.45;
    const cpX2 = prev.x + (pt.x - prev.x) * 0.55;
    return `${acc} C ${cpX1} ${prev.y}, ${cpX2} ${pt.y}, ${pt.x} ${pt.y}`;
  }, "");

  const areaPath = points.length > 0
    ? `${linePath} L ${points[points.length - 1].x} ${paddingTop + innerHeight} L ${points[0].x} ${paddingTop + innerHeight} Z`
    : "";

  // Tuesday (Buy) and Friday (Sell) coordinates
  const buyPoint = { x: getX(1), y: getY(1) };
  const sellPoint = { x: getX(4), y: getY(6) };

  // Subtle breathing animation for active markers
  const markerPulse = 0.85 + 0.15 * Math.sin((frame / 12) * Math.PI);

  const buyMarkerOpacity = interpolate(frame, [0, 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        backgroundColor: "#0D1117",
        borderRadius: 20,
        border: "1px solid rgba(255, 255, 255, 0.14)",
        boxShadow: "0 25px 80px rgba(0, 0, 0, 0.75), inset 0 1px 0 rgba(255, 255, 255, 0.1)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        fontFamily: "'Segoe UI', Roboto, -apple-system, sans-serif",
        color: "#F5F3EB",
      }}
    >
      {/* Terminal Title Bar */}
      <div
        style={{
          height: 48,
          backgroundColor: "#161B22",
          borderBottom: "1px solid rgba(255, 255, 255, 0.08)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "0 22px",
          fontSize: 13,
          letterSpacing: 1.2,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <div style={{ display: "flex", gap: 7 }}>
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#FF5F56" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#FFBD2E" }} />
            <div style={{ width: 10, height: 10, borderRadius: "50%", backgroundColor: "#27C93F" }} />
          </div>
          <span style={{ color: "#C6F36B", fontWeight: 800 }}>NOVA.IN</span>
          <span style={{ color: "rgba(255, 255, 255, 0.3)" }}>|</span>
          <span style={{ color: "#F5F3EB", fontWeight: 700 }}>NOVA TECHNOLOGIES LTD</span>
          <span style={{ color: "#8B949E", fontSize: 12 }}>· HISTORICAL 6-DAY WINDOW</span>
        </div>

        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <span style={{ color: "#8B949E", fontSize: 12 }}>DATA FEED:</span>
          <span style={{ color: "#C6F36B", fontWeight: 700, fontSize: 12 }}>● VERIFIED HISTORICAL</span>
          <span style={{ color: "#8B949E", fontSize: 12 }}>NSE/BSE</span>
        </div>
      </div>

      {/* Terminal Metric Ribbon */}
      <div
        style={{
          padding: "14px 22px",
          backgroundColor: "#11161D",
          borderBottom: "1px solid rgba(255, 255, 255, 0.06)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "baseline", gap: 14 }}>
          <span style={{ fontSize: 32, fontWeight: 900, color: "#F5F3EB", letterSpacing: 0.5 }}>
            ₹{STOCK_DATA.days[Math.min(activeDayIndex, revealedCount - 1)].price}.00
          </span>
          <span style={{ color: "#8B949E", fontSize: 14, fontWeight: 600 }}>
            {STOCK_DATA.days[Math.min(activeDayIndex, revealedCount - 1)].day} Close
          </span>
        </div>

        <div style={{ display: "flex", gap: 24, fontSize: 13, color: "#8B949E" }}>
          <div>
            <span>6-DAY HIGH: </span>
            <span style={{ color: "#C6F36B", fontWeight: 700 }}>₹7.00 (MON)</span>
          </div>
          <div>
            <span>6-DAY LOW: </span>
            <span style={{ color: "#FFAA70", fontWeight: 700 }}>₹1.00 (TUE)</span>
          </div>
          <div>
            <span>VOL: </span>
            <span style={{ color: "#F5F3EB", fontWeight: 600 }}>14.12M</span>
          </div>
          <div>
            <span>CURRENCY: </span>
            <span style={{ color: "#F5F3EB", fontWeight: 600 }}>INR (₹)</span>
          </div>
        </div>
      </div>

      {/* Main Terminal Body: Left Chart + Right Historical Price Log */}
      <div style={{ display: "flex", flex: 1, position: "relative" }}>
        {/* Left: Financial Chart */}
        <div style={{ flex: 1, padding: "16px 10px 10px 20px", position: "relative" }}>
          <svg
            viewBox={`0 0 ${chartWidth} ${chartHeight}`}
            style={{ width: "100%", height: "100%", overflow: "visible" }}
          >
            <defs>
              <linearGradient id="areaGlow" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#C6F36B" stopOpacity="0.25" />
                <stop offset="70%" stopColor="#C6F36B" stopOpacity="0.04" />
                <stop offset="100%" stopColor="#C6F36B" stopOpacity="0" />
              </linearGradient>

              <filter id="lineGlow" x="-20%" y="-20%" width="140%" height="140%">
                <feGaussianBlur stdDeviation="4" result="glow" />
                <feComposite in="SourceGraphic" in2="glow" operator="over" />
              </filter>
            </defs>

            {/* Horizontal Gridlines & Price Labels */}
            {[7, 6, 5, 4, 3, 2, 1].map((p) => {
              const y = getY(p);
              const isHighlight =
                (highlightTuesday && p === 1) || (highlightFriday && p === 6);
              return (
                <g key={p}>
                  <line
                    x1={paddingLeft}
                    y1={y}
                    x2={paddingLeft + innerWidth}
                    y2={y}
                    stroke={
                      isHighlight
                        ? "rgba(198, 243, 107, 0.35)"
                        : "rgba(255, 255, 255, 0.08)"
                    }
                    strokeWidth={isHighlight ? 1.5 : 1}
                    strokeDasharray={isHighlight ? "none" : "4 4"}
                  />
                  <text
                    x={paddingLeft - 14}
                    y={y + 4}
                    fill={isHighlight ? "#C6F36B" : "#8B949E"}
                    fontSize={13}
                    fontWeight={isHighlight ? 800 : 500}
                    textAnchor="end"
                    fontFamily="monospace"
                  >
                    ₹{p}.00
                  </text>
                </g>
              );
            })}

            {/* Vertical Day Gridlines & Day Labels */}
            {STOCK_DATA.days.map((d, i) => {
              const x = getX(i);
              const isRevealed = i < revealedCount;
              const isActive = i === activeDayIndex;
              return (
                <g key={d.day}>
                  <line
                    x1={x}
                    y1={paddingTop}
                    x2={x}
                    y2={paddingTop + innerHeight}
                    stroke={
                      isActive
                        ? "rgba(198, 243, 107, 0.3)"
                        : "rgba(255, 255, 255, 0.05)"
                    }
                    strokeWidth={isActive ? 1.5 : 1}
                  />

                  {/* Day Axis Label */}
                  <text
                    x={x}
                    y={paddingTop + innerHeight + 26}
                    fill={
                      isActive
                        ? "#C6F36B"
                        : isRevealed
                        ? "#F5F3EB"
                        : "rgba(255,255,255,0.25)"
                    }
                    fontSize={14}
                    fontWeight={isActive || isRevealed ? 800 : 500}
                    textAnchor="middle"
                  >
                    {d.shortDay}
                  </text>

                  {/* Date Subtitle */}
                  <text
                    x={x}
                    y={paddingTop + innerHeight + 42}
                    fill="#8B949E"
                    fontSize={11}
                    textAnchor="middle"
                  >
                    {d.dateStr}
                  </text>

                  {/* Volume Bar at Bottom */}
                  {isRevealed && (
                    <rect
                      x={x - 12}
                      y={paddingTop + innerHeight - parseFloat(d.volume) * 8}
                      width={24}
                      height={parseFloat(d.volume) * 8}
                      fill={
                        d.price >= (STOCK_DATA.days[Math.max(0, i - 1)]?.price || 0)
                          ? "rgba(198, 243, 107, 0.22)"
                          : "rgba(255, 170, 112, 0.22)"
                      }
                      rx={2}
                    />
                  )}
                </g>
              );
            })}

            {/* Filled Area Gradient */}
            {areaPath && <path d={areaPath} fill="url(#areaGlow)" />}

            {/* Primary Financial Price Line */}
            {linePath && (
              <path
                d={linePath}
                fill="none"
                stroke="#C6F36B"
                strokeWidth={3.5}
                strokeLinecap="round"
                strokeLinejoin="round"
                filter="url(#lineGlow)"
              />
            )}

            {/* Price Nodes */}
            {points.map((pt, i) => {
              const isTue = i === 1;
              const isFri = i === 4;
              return (
                <g key={i}>
                  <circle
                    cx={pt.x}
                    cy={pt.y}
                    r={isTue || isFri ? 7 : 5}
                    fill={isTue ? "#C6F36B" : isFri ? "#C6F36B" : "#161B22"}
                    stroke="#C6F36B"
                    strokeWidth={2.5}
                  />

                  {/* Price Tag above or below node (hidden when dedicated marker flag is shown) */}
                  {!(isTue && showBuyMarker) && !(isFri && showSellMarker) && (
                    <>
                      <rect
                        x={pt.x - 24}
                        y={isTue ? pt.y + 14 : pt.y - 32}
                        width={48}
                        height={22}
                        rx={6}
                        fill="#161B22"
                        stroke={isTue || isFri ? "#C6F36B" : "rgba(255, 255, 255, 0.2)"}
                        strokeWidth={1}
                      />
                      <text
                        x={pt.x}
                        y={isTue ? pt.y + 29 : pt.y - 17}
                        fill={isTue || isFri ? "#C6F36B" : "#F5F3EB"}
                        fontSize={13}
                        fontWeight={800}
                        textAnchor="middle"
                        fontFamily="monospace"
                      >
                        ₹{pt.price}
                      </text>
                    </>
                  )}
                </g>
              );
            })}

            {/* SCENE 3 & 5: Visual Profit Connector Bracket (Tuesday ₹1 to Friday ₹6) */}
            {showProfitConnector && (
              <g opacity={buyMarkerOpacity}>
                {/* Horizontal reference baseline from Tue ₹1 to Fri */}
                <line
                  x1={buyPoint.x}
                  y1={buyPoint.y}
                  x2={sellPoint.x}
                  y2={buyPoint.y}
                  stroke="rgba(198, 243, 107, 0.4)"
                  strokeWidth={1.5}
                  strokeDasharray="4 4"
                />

                {/* Vertical profit measurement line at Friday */}
                <line
                  x1={sellPoint.x}
                  y1={sellPoint.y}
                  x2={sellPoint.x}
                  y2={buyPoint.y}
                  stroke="#C6F36B"
                  strokeWidth={2.5}
                />

                {/* Vertical Profit Bracket Caps */}
                <line
                  x1={sellPoint.x - 8}
                  y1={sellPoint.y}
                  x2={sellPoint.x + 8}
                  y2={sellPoint.y}
                  stroke="#C6F36B"
                  strokeWidth={2.5}
                />
                <line
                  x1={sellPoint.x - 8}
                  y1={buyPoint.y}
                  x2={sellPoint.x + 8}
                  y2={buyPoint.y}
                  stroke="#C6F36B"
                  strokeWidth={2.5}
                />

                {/* Profit Callout Badge */}
                <g transform={`translate(${sellPoint.x + 18}, ${(sellPoint.y + buyPoint.y) / 2 - 18})`}>
                  <rect
                    width={140}
                    height={36}
                    rx={8}
                    fill="#11161D"
                    stroke="#C6F36B"
                    strokeWidth={1.5}
                    filter="drop-shadow(0 4px 12px rgba(0,0,0,0.5))"
                  />
                  <text
                    x={70}
                    y={16}
                    fill="#8B949E"
                    fontSize={10}
                    fontWeight={700}
                    letterSpacing={1}
                    textAnchor="middle"
                  >
                    MAX SPREAD
                  </text>
                  <text
                    x={70}
                    y={29}
                    fill="#C6F36B"
                    fontSize={14}
                    fontWeight={900}
                    textAnchor="middle"
                    fontFamily="monospace"
                  >
                    +₹5.00 (+500%)
                  </text>
                </g>
              </g>
            )}

            {/* SCENE 3: Subtle BUY Marker at Tuesday ₹1 */}
            {showBuyMarker && (
              <g transform={`translate(${buyPoint.x}, ${buyPoint.y})`} opacity={buyMarkerOpacity}>
                <circle
                  r={18 * markerPulse}
                  fill="none"
                  stroke="#C6F36B"
                  strokeWidth={1.5}
                  opacity={0.6}
                />
                <circle r={5} fill="#C6F36B" />

                {/* Buy Execution Flag (positioned cleanly above node) */}
                <g transform="translate(-50, -48)">
                  <rect
                    width={100}
                    height={32}
                    rx={6}
                    fill="#161B22"
                    stroke="#C6F36B"
                    strokeWidth={1.5}
                  />
                  <text
                    x={50}
                    y={21}
                    fill="#C6F36B"
                    fontSize={13}
                    fontWeight={900}
                    letterSpacing={1.5}
                    textAnchor="middle"
                  >
                    ▲ BUY @ ₹1
                  </text>
                </g>
              </g>
            )}

            {/* SCENE 5: Subtle SELL Marker at Friday ₹6 */}
            {showSellMarker && (
              <g transform={`translate(${sellPoint.x}, ${sellPoint.y})`} opacity={buyMarkerOpacity}>
                <circle
                  r={18 * markerPulse}
                  fill="none"
                  stroke="#FFAA70"
                  strokeWidth={1.5}
                  opacity={0.6}
                />
                <circle r={5} fill="#FFAA70" />

                {/* Sell Execution Flag (positioned cleanly above node) */}
                <g transform="translate(-50, -48)">
                  <rect
                    width={100}
                    height={32}
                    rx={6}
                    fill="#161B22"
                    stroke="#FFAA70"
                    strokeWidth={1.5}
                  />
                  <text
                    x={50}
                    y={21}
                    fill="#FFAA70"
                    fontSize={13}
                    fontWeight={900}
                    letterSpacing={1.5}
                    textAnchor="middle"
                  >
                    ▼ SELL @ ₹6
                  </text>
                </g>
              </g>
            )}
          </svg>
        </div>

        {/* Right Sidebar: Historical Daily Prices Table (Explicitly displays 6 days) */}
        <div
          style={{
            width: 250,
            backgroundColor: "#11161D",
            borderLeft: "1px solid rgba(255, 255, 255, 0.08)",
            padding: "16px 18px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          <div
            style={{
              color: "#8B949E",
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: 2,
              marginBottom: 4,
            }}
          >
            HISTORICAL PRICE LOG
          </div>

          {STOCK_DATA.days.map((d, index) => {
            const isRevealed = index < revealedCount;
            const isBuy = showBuyMarker && index === 1;
            const isSell = showSellMarker && index === 4;

            let bgColor = "rgba(255, 255, 255, 0.02)";
            let borderColor = "rgba(255, 255, 255, 0.05)";
            let priceColor = isRevealed ? "#F5F3EB" : "#65717D";

            if (isBuy) {
              bgColor = "rgba(198, 243, 107, 0.12)";
              borderColor = "#C6F36B";
              priceColor = "#C6F36B";
            } else if (isSell) {
              bgColor = "rgba(255, 170, 112, 0.12)";
              borderColor = "#FFAA70";
              priceColor = "#FFAA70";
            }

            return (
              <div
                key={d.day}
                style={{
                  padding: "10px 14px",
                  borderRadius: 8,
                  backgroundColor: bgColor,
                  border: `1px solid ${borderColor}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: isRevealed ? 1 : 0.35,
                  transition: "all 0.2s ease",
                }}
              >
                <div>
                  <div style={{ fontSize: 13, fontWeight: 700, color: isBuy || isSell ? borderColor : "#F5F3EB" }}>
                    {d.day}
                  </div>
                  <div style={{ fontSize: 10, color: "#8B949E" }}>{d.dateStr}</div>
                </div>

                <div style={{ textAlign: "right" }}>
                  <div style={{ fontSize: 16, fontWeight: 900, color: priceColor, fontFamily: "monospace" }}>
                    ₹{d.price}
                  </div>
                  {isBuy && (
                    <div style={{ fontSize: 10, fontWeight: 800, color: "#C6F36B", letterSpacing: 1 }}>
                      BUY POINT
                    </div>
                  )}
                  {isSell && (
                    <div style={{ fontSize: 10, fontWeight: 800, color: "#FFAA70", letterSpacing: 1 }}>
                      SELL POINT
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>

        {/* SCENE 6: Clean Realistic Trade Analysis Confirmation Card Overlay */}
        {showTradeSummary && (
          <div
            style={{
              position: "absolute",
              top: 40,
              left: 40,
              right: 290,
              bottom: 40,
              backgroundColor: "rgba(13, 17, 23, 0.96)",
              border: "2px solid #C6F36B",
              borderRadius: 16,
              boxShadow: "0 20px 60px rgba(0,0,0,0.8), 0 0 35px rgba(198, 243, 107, 0.15)",
              padding: "26px 32px",
              display: "flex",
              flexDirection: "column",
              justifyContent: "space-between",
              backdropFilter: "blur(14px)",
              zIndex: 50,
            }}
          >
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ color: "#C6F36B", fontSize: 13, fontWeight: 800, letterSpacing: 3 }}>
                  HISTORICAL TRADE EXECUTION REPORT
                </span>
                <span style={{ color: "#8B949E", fontSize: 12 }}>REF: #TR-NOVA-OPT</span>
              </div>
              <div style={{ fontSize: 26, fontWeight: 900, color: "#F5F3EB", marginTop: 8 }}>
                NOVA Technologies (1-Share Lot)
              </div>
            </div>

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }}>
              <div
                style={{
                  padding: "16px 20px",
                  backgroundColor: "rgba(198, 243, 107, 0.08)",
                  border: "1px solid rgba(198, 243, 107, 0.3)",
                  borderRadius: 12,
                }}
              >
                <div style={{ color: "#8B949E", fontSize: 12, fontWeight: 700, letterSpacing: 1.5 }}>
                  BUY ENTRY (TUESDAY)
                </div>
                <div style={{ color: "#C6F36B", fontSize: 32, fontWeight: 900, marginTop: 4, fontFamily: "monospace" }}>
                  ₹1
                </div>
                <div style={{ color: "#8B949E", fontSize: 11, marginTop: 2 }}>Historical Minimum Price</div>
              </div>

              <div
                style={{
                  padding: "16px 20px",
                  backgroundColor: "rgba(255, 170, 112, 0.08)",
                  border: "1px solid rgba(255, 170, 112, 0.3)",
                  borderRadius: 12,
                }}
              >
                <div style={{ color: "#8B949E", fontSize: 12, fontWeight: 700, letterSpacing: 1.5 }}>
                  SELL EXIT (FRIDAY)
                </div>
                <div style={{ color: "#FFAA70", fontSize: 32, fontWeight: 900, marginTop: 4, fontFamily: "monospace" }}>
                  ₹6
                </div>
                <div style={{ color: "#8B949E", fontSize: 11, marginTop: 2 }}>Subsequent Peak After Entry</div>
              </div>
            </div>

            <div
              style={{
                padding: "20px 24px",
                borderRadius: 12,
                background: "linear-gradient(135deg, rgba(198, 243, 107, 0.16) 0%, rgba(22, 27, 34, 0.95) 100%)",
                border: "1px solid #C6F36B",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div>
                <div style={{ color: "#8B949E", fontSize: 12, fontWeight: 800, letterSpacing: 2 }}>
                  NET MAXIMUM PROFIT
                </div>
                <div style={{ color: "#C6F36B", fontSize: 36, fontWeight: 900, letterSpacing: 1, fontFamily: "monospace" }}>
                  ₹5 PER SHARE
                </div>
              </div>

              <div style={{ textAlign: "right" }}>
                <div style={{ color: "#C6F36B", fontSize: 26, fontWeight: 900, fontFamily: "monospace" }}>
                  +500.0%
                </div>
                <div style={{ color: "#8B949E", fontSize: 11 }}>Optimal Single Trade Return</div>
              </div>
            </div>

            <div style={{ color: "#8B949E", fontSize: 12, display: "flex", justifyContent: "space-between" }}>
              <span>STRATEGY: SINGLE TRANSACTION (BUY ONCE, SELL ONCE)</span>
              <span>NO PREDICTION · HISTORICAL ANALYSIS</span>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

