import React from "react";
import {
  AbsoluteFill,
  Audio,
  interpolate,
  staticFile,
  useCurrentFrame,
  Easing,
} from "remotion";
import { CityGrid3D } from "../components/dijkstra/CityGrid3D";
import { CityNode3D } from "../components/dijkstra/CityNode3D";
import { Road3D } from "../components/dijkstra/Road3D";
import { RelaxationCard3D, RelaxationStepData } from "../components/dijkstra/RelaxationCard3D";
import { DijkstraHUD } from "../components/dijkstra/DijkstraHUD";
import { RealWorldHUD } from "../components/dijkstra/RealWorldHUD";
import { GrovixDijkstraEnding } from "../components/dijkstra/GrovixDijkstraEnding";
import sentenceTimings from "../../public/dijkstra/sentence_timings.json";

// 5 Real-world Locations (Miniature 3D City Layout)
const LOCATIONS = {
  HOME: {
    id: "HOME",
    label: "YOUR HOME",
    icon: "🏠",
    x: 230,
    y: 1220,
    isStart: true,
  },
  JUNCTION: {
    id: "JUNCTION",
    label: "MAIN ROAD JUNCTION",
    icon: "🛣️",
    x: 500,
    y: 1390,
  },
  MARKET: {
    id: "MARKET",
    label: "CITY MARKET",
    icon: "🏬",
    x: 430,
    y: 950,
  },
  HOSPITAL: {
    id: "HOSPITAL",
    label: "CITY HOSPITAL",
    icon: "🏥",
    x: 750,
    y: 1070,
  },
  STATION: {
    id: "STATION",
    label: "RAILWAY STATION",
    icon: "🚆",
    x: 880,
    y: 740,
    isDest: true,
  },
};

export const GrovixDijkstraAlgorithm: React.FC = () => {
  const frame = useCurrentFrame();
  const timeSec = frame / 30;

  // Find active subtitle sentence from JSON timings
  const currentSentence = sentenceTimings.find(
    (s) => timeSec >= s.start && timeSec <= s.end
  );
  const subtitleText = currentSentence ? currentSentence.text : "";

  // Dynamic Scene Timecodes (Frames)
  // Scene 1: 0 - 685 (The Navigation Problem)
  // Scene 2: 685 - 1450 (Build the Graph)
  // Scene 3: 1450 - 2250 (Initialization)
  // Scene 4: 2250 - 3180 (Explore Your Home)
  // Scene 5: 3180 - 4140 (Explore Main Road Junction)
  // Scene 6: 4140 - 5100 (Explore City Market)
  // Scene 7: 5100 - 5910 (Explore City Hospital)
  // Scene 8: 5910 - 6840 (Destination Confirmed & Final Shortest Route)
  // Scene 9: 6840 - 7140 (Real-World Applications)
  // Scene 10: 7140 - 7455 (Grovix Brand Ending)

  const isScene1 = frame < 685;
  const isScene2 = frame >= 685 && frame < 1450;
  const isScene3 = frame >= 1450 && frame < 2250;
  const isScene4 = frame >= 2250 && frame < 3180;
  const isScene5 = frame >= 3180 && frame < 4140;
  const isScene6 = frame >= 4140 && frame < 5100;
  const isScene7 = frame >= 5100 && frame < 5910;
  const isScene8 = frame >= 5910 && frame < 6840;
  const isScene9 = frame >= 6840 && frame < 7140;
  const isScene10 = frame >= 7140;

  // Determine Node Distance States based on exact algorithmic execution
  let distHome: number | string = isScene1 || isScene2 ? "-" : 0;
  let distJunction: number | string = isScene1 || isScene2 ? "-" : isScene3 ? "∞" : "1m";
  let distMarket: number | string =
    isScene1 || isScene2
      ? "-"
      : isScene3
      ? "∞"
      : isScene4
      ? "4m"
      : "3m"; // Updated to 3m in Scene 5
  let distHospital: number | string =
    isScene1 || isScene2
      ? "-"
      : isScene3 || isScene4
      ? "∞"
      : isScene5
      ? "6m"
      : "4m"; // Updated to 4m in Scene 6
  let distStation: number | string =
    isScene1 || isScene2
      ? "-"
      : isScene3 || isScene4 || isScene5
      ? "∞"
      : isScene6
      ? "10m"
      : "7m"; // Updated to 7m in Scene 7

  // Strikethrough previous values
  let prevDistMarket: number | string | undefined = undefined;
  if (frame >= 3500 && frame < 5100) {
    prevDistMarket = "4m"; // Showing 4 crossed out
  }

  let prevDistHospital: number | string | undefined = undefined;
  if (frame >= 4450 && frame < 5910) {
    prevDistHospital = "6m"; // Showing 6 crossed out
  }

  let prevDistStation: number | string | undefined = undefined;
  if (frame >= 5400 && frame < 6840) {
    prevDistStation = "10m"; // Showing 10 crossed out
  }

  // Active Node being visited / explored
  const activeNodeId = isScene4
    ? "HOME"
    : isScene5
    ? "JUNCTION"
    : isScene6
    ? "MARKET"
    : isScene7
    ? "HOSPITAL"
    : isScene8
    ? "STATION"
    : null;

  // Settled / Visited Nodes
  const isVisitedHome = frame >= 2250;
  const isVisitedJunction = frame >= 3180;
  const isVisitedMarket = frame >= 4140;
  const isVisitedHospital = frame >= 5100;
  const isVisitedStation = frame >= 5910;

  // Final Shortest Path Active State (Home → Junction → Market → Hospital → Station)
  const isFinalRouteActive = isScene8;

  // Active relaxation calculation card data
  let relaxationStep: RelaxationStepData | null = null;
  if (isScene4 && frame >= 2500 && frame < 2850) {
    relaxationStep = {
      title: "EXPLORE: HOME ➔ JUNCTION",
      fromNode: "HOME",
      fromDist: 0,
      toNode: "JUNCTION",
      toOldDist: "∞",
      edgeWeight: 1,
      newDist: 1,
      isUpdated: true,
      statusText: "SHORTEST PATH DISCOVERED: 1 MINUTE",
    };
  } else if (isScene4 && frame >= 2850 && frame < 3180) {
    relaxationStep = {
      title: "EXPLORE: HOME ➔ CITY MARKET",
      fromNode: "HOME",
      fromDist: 0,
      toNode: "MARKET",
      toOldDist: "∞",
      edgeWeight: 4,
      newDist: 4,
      isUpdated: true,
      statusText: "PATH DISCOVERED: 4 MINUTES",
    };
  } else if (isScene5 && frame >= 3400 && frame < 3800) {
    relaxationStep = {
      title: "EXPLORE: JUNCTION ➔ CITY MARKET",
      fromNode: "JUNCTION",
      fromDist: 1,
      toNode: "MARKET",
      toOldDist: "4m",
      edgeWeight: 2,
      newDist: 3,
      isUpdated: true,
      statusText: "FASTER ROUTE FOUND! (3m < 4m)",
    };
  } else if (isScene5 && frame >= 3800 && frame < 4140) {
    relaxationStep = {
      title: "EXPLORE: JUNCTION ➔ CITY HOSPITAL",
      fromNode: "JUNCTION",
      fromDist: 1,
      toNode: "HOSPITAL",
      toOldDist: "∞",
      edgeWeight: 5,
      newDist: 6,
      isUpdated: true,
      statusText: "PATH DISCOVERED: 6 MINUTES",
    };
  } else if (isScene6 && frame >= 4350 && frame < 4750) {
    relaxationStep = {
      title: "EXPLORE: MARKET ➔ CITY HOSPITAL",
      fromNode: "MARKET",
      fromDist: 3,
      toNode: "HOSPITAL",
      toOldDist: "6m",
      edgeWeight: 1,
      newDist: 4,
      isUpdated: true,
      statusText: "IMPROVED ROUTE! (4m < 6m)",
    };
  } else if (isScene6 && frame >= 4750 && frame < 5100) {
    relaxationStep = {
      title: "EXPLORE: MARKET ➔ RAILWAY STATION",
      fromNode: "MARKET",
      fromDist: 3,
      toNode: "STATION",
      toOldDist: "∞",
      edgeWeight: 7,
      newDist: 10,
      isUpdated: true,
      statusText: "PATH DISCOVERED: 10 MINUTES",
    };
  } else if (isScene7 && frame >= 5300 && frame < 5910) {
    relaxationStep = {
      title: "EXPLORE: HOSPITAL ➔ RAILWAY STATION",
      fromNode: "HOSPITAL",
      fromDist: 4,
      toNode: "STATION",
      toOldDist: "10m",
      edgeWeight: 3,
      newDist: 7,
      isUpdated: true,
      statusText: "OPTIMAL ROUTE FOUND! (7m < 10m)",
    };
  }

  // Phase Title for DijkstraHUD
  let phaseTitle = "SCENE 1: THE NAVIGATION PROBLEM";
  let phaseSubtitle = "Find Fastest Route to Railway Station";
  if (isScene2) {
    phaseTitle = "SCENE 2: CITY GRAPH MODEL";
    phaseSubtitle = "Intersections = Nodes · Roads = Weights";
  } else if (isScene3) {
    phaseTitle = "SCENE 3: INITIALIZATION";
    phaseSubtitle = "Home: 0 · All Others: Infinity (∞)";
  } else if (isScene4) {
    phaseTitle = "SCENE 4: EXPLORE YOUR HOME";
    phaseSubtitle = "Min unvisited neighbor: Junction (1 min)";
  } else if (isScene5) {
    phaseTitle = "SCENE 5: EXPLORE MAIN ROAD JUNCTION";
    phaseSubtitle = "Update Market: 4 ➔ 3 min · Hospital = 6 min";
  } else if (isScene6) {
    phaseTitle = "SCENE 6: EXPLORE CITY MARKET";
    phaseSubtitle = "Update Hospital: 6 ➔ 4 min · Station = 10 min";
  } else if (isScene7) {
    phaseTitle = "SCENE 7: EXPLORE CITY HOSPITAL";
    phaseSubtitle = "Update Station: 10 ➔ 7 min (New Minimum!)";
  } else if (isScene8) {
    phaseTitle = "SCENE 8: DESTINATION CONFIRMED!";
    phaseSubtitle = "Optimal Shortest Route: 7 Minutes";
  } else if (isScene9) {
    phaseTitle = "SCENE 9: REAL-WORLD SYSTEMS";
    phaseSubtitle = "GPS Navigation · Routing · Logistics";
  } else if (isScene10) {
    phaseTitle = "GROVIX.TECH";
    phaseSubtitle = "Shortest Path. Smarter Decisions.";
  }

  // Camera perspective & aerial zoom
  const cameraScale = interpolate(
    frame,
    [0, 685, 1450, 2250, 3180, 4140, 5100, 5910, 6840],
    [1.0, 1.05, 1.0, 1.08, 1.1, 1.08, 1.12, 1.0, 0.95],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.bezier(0.25, 0.1, 0.25, 1) }
  );

  const cameraPanY = interpolate(
    frame,
    [0, 685, 2250, 3180, 4140, 5100, 5910],
    [0, -20, -50, -30, -10, -20, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  // Background Music Volume: subtle background bed (0.012)
  const bgmVolume = interpolate(
    frame,
    [0, 30, 7200, 7455],
    [0, 0.014, 0.014, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#02050E",
        overflow: "hidden",
      }}
    >
      {/* 1. MASTER AUDIO TRACK (Mastered Voiceover) */}
      <Audio
        src={staticFile("dijkstra/dijkstra_voiceover.mp3")}
        volume={1.0}
      />

      {/* 2. SUBTLE TECH BACKGROUND MUSIC */}
      <Audio
        src={staticFile("tech-bgm.wav")}
        volume={bgmVolume}
        loop
      />

      {/* 3. 3D CYBERPERSPECTIVE GRID FLOOR */}
      <CityGrid3D />

      {/* 4. MAIN 3D CITY ENVIRONMENT & GRAPH LAYER */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          transform: `scale(${cameraScale}) translateY(${cameraPanY}px)`,
          transformOrigin: "540px 1100px",
          transition: "transform 0.4s ease-out",
        }}
      >
        <svg
          width={1080}
          height={1920}
          style={{ position: "absolute", top: 0, left: 0 }}
        >
          {/* DEFINITIONS & NEON GLOW FILTERS */}
          <defs>
            <filter id="neonGlowCyan" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="14" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            <filter id="neonGlowLime" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="8" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="18" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          {/* 7 UNDIRECTED WEIGHTED ROADS */}
          {/* Road 1: HOME ↔ JUNCTION (1 min) — Part of Shortest Path */}
          <Road3D
            id="HOME-JUNCTION"
            from={LOCATIONS.HOME}
            to={LOCATIONS.JUNCTION}
            weight={1}
            isActive={isScene4 || (isScene5 && frame < 3300)}
            isExploring={isScene4}
            isShortest={isFinalRouteActive}
            isDimmed={isFinalRouteActive ? false : isScene9 || isScene10}
            labelOffsetY={-22}
          />

          {/* Road 2: HOME ↔ MARKET (4 min) */}
          <Road3D
            id="HOME-MARKET"
            from={LOCATIONS.HOME}
            to={LOCATIONS.MARKET}
            weight={4}
            isActive={isScene4 && frame >= 2850}
            isExploring={isScene4 && frame >= 2850}
            isShortest={false}
            isDimmed={isFinalRouteActive || isScene9 || isScene10}
            labelOffsetY={-24}
          />

          {/* Road 3: JUNCTION ↔ MARKET (2 min) — Part of Shortest Path */}
          <Road3D
            id="JUNCTION-MARKET"
            from={LOCATIONS.JUNCTION}
            to={LOCATIONS.MARKET}
            weight={2}
            isActive={isScene5 && frame >= 3400 && frame < 3800}
            isExploring={isScene5 && frame >= 3400 && frame < 3800}
            isShortest={isFinalRouteActive}
            isDimmed={isFinalRouteActive ? false : isScene9 || isScene10}
            labelOffsetY={-22}
          />

          {/* Road 4: JUNCTION ↔ HOSPITAL (5 min) */}
          <Road3D
            id="JUNCTION-HOSPITAL"
            from={LOCATIONS.JUNCTION}
            to={LOCATIONS.HOSPITAL}
            weight={5}
            isActive={isScene5 && frame >= 3800}
            isExploring={isScene5 && frame >= 3800}
            isShortest={false}
            isDimmed={isFinalRouteActive || isScene9 || isScene10}
            labelOffsetY={-22}
          />

          {/* Road 5: MARKET ↔ HOSPITAL (1 min) — Part of Shortest Path */}
          <Road3D
            id="MARKET-HOSPITAL"
            from={LOCATIONS.MARKET}
            to={LOCATIONS.HOSPITAL}
            weight={1}
            isActive={isScene6 && frame >= 4350 && frame < 4750}
            isExploring={isScene6 && frame >= 4350 && frame < 4750}
            isShortest={isFinalRouteActive}
            isDimmed={isFinalRouteActive ? false : isScene9 || isScene10}
            labelOffsetY={-24}
          />

          {/* Road 6: MARKET ↔ STATION (7 min) */}
          <Road3D
            id="MARKET-STATION"
            from={LOCATIONS.MARKET}
            to={LOCATIONS.STATION}
            weight={7}
            isActive={isScene6 && frame >= 4750}
            isExploring={isScene6 && frame >= 4750}
            isShortest={false}
            isDimmed={isFinalRouteActive || isScene9 || isScene10}
            labelOffsetY={-26}
          />

          {/* Road 7: HOSPITAL ↔ STATION (3 min) — Part of Shortest Path */}
          <Road3D
            id="HOSPITAL-STATION"
            from={LOCATIONS.HOSPITAL}
            to={LOCATIONS.STATION}
            weight={3}
            isActive={isScene7}
            isExploring={isScene7}
            isShortest={isFinalRouteActive}
            isDimmed={isFinalRouteActive ? false : isScene9 || isScene10}
            labelOffsetY={-24}
          />

          {/* 5 CITY LOCATION HUBS / NODES (Rendered with depth ordering from back to front) */}
          {/* Node 1: RAILWAY STATION (y: 740 - background destination) */}
          <CityNode3D
            {...LOCATIONS.STATION}
            height={115}
            dist={distStation}
            prevDist={prevDistStation}
            isActive={activeNodeId === "STATION"}
            isVisited={isVisitedStation}
            isFinalPath={isFinalRouteActive}
          />

          {/* Node 2: CITY MARKET (y: 950) */}
          <CityNode3D
            {...LOCATIONS.MARKET}
            height={95}
            dist={distMarket}
            prevDist={prevDistMarket}
            isActive={activeNodeId === "MARKET"}
            isVisited={isVisitedMarket}
            isFinalPath={isFinalRouteActive}
          />

          {/* Node 3: CITY HOSPITAL (y: 1070) */}
          <CityNode3D
            {...LOCATIONS.HOSPITAL}
            height={100}
            dist={distHospital}
            prevDist={prevDistHospital}
            isActive={activeNodeId === "HOSPITAL"}
            isVisited={isVisitedHospital}
            isFinalPath={isFinalRouteActive}
          />

          {/* Node 4: YOUR HOME (y: 1220 - foreground starting point) */}
          <CityNode3D
            {...LOCATIONS.HOME}
            height={85}
            dist={distHome}
            isActive={activeNodeId === "HOME"}
            isVisited={isVisitedHome}
            isFinalPath={isFinalRouteActive}
          />

          {/* Node 5: MAIN ROAD JUNCTION (y: 1390 - closest foreground) */}
          <CityNode3D
            {...LOCATIONS.JUNCTION}
            height={90}
            dist={distJunction}
            isActive={activeNodeId === "JUNCTION"}
            isVisited={isVisitedJunction}
            isFinalPath={isFinalRouteActive}
          />
        </svg>

        {/* SCENE 1 NAVIGATION APP OVERLAY */}
        {isScene1 && (
          <div
            style={{
              position: "absolute",
              top: 340,
              left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(6, 14, 34, 0.92)",
              backdropFilter: "blur(20px)",
              WebkitBackdropFilter: "blur(20px)",
              borderRadius: 22,
              padding: "24px 34px",
              border: "1.5px solid #00E5FF",
              boxShadow: "0 20px 50px rgba(0,0,0,0.8), 0 0 25px rgba(0,229,255,0.3)",
              textAlign: "center",
              width: 820,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: 2,
                color: "#C6F36B",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              NAVIGATION APP · ROUTE QUERY
            </div>
            <div
              style={{
                fontSize: 32,
                fontWeight: 900,
                color: "#FFFFFF",
                marginBottom: 8,
              }}
            >
              YOUR HOME ➔ RAILWAY STATION
            </div>
            <div
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: "#00E5FF",
              }}
            >
              WHICH ROUTE TAKES THE LEAST TIME?
            </div>
          </div>
        )}

        {/* SCENE 8 FINAL ROUTE CONFIRMED BANNER */}
        {isScene8 && (
          <div
            style={{
              position: "absolute",
              top: 330,
              left: "50%",
              transform: "translateX(-50%)",
              background: "rgba(6, 14, 34, 0.94)",
              backdropFilter: "blur(24px)",
              WebkitBackdropFilter: "blur(24px)",
              borderRadius: 24,
              padding: "26px 36px",
              border: "2px solid #C6F36B",
              boxShadow: "0 20px 60px rgba(0,0,0,0.85), 0 0 35px rgba(198, 243, 107, 0.35)",
              textAlign: "center",
              width: 880,
            }}
          >
            <div
              style={{
                fontSize: 13,
                fontWeight: 800,
                letterSpacing: 2.5,
                color: "#C6F36B",
                textTransform: "uppercase",
                marginBottom: 6,
              }}
            >
              OPTIMAL SHORTEST PATH CONFIRMED
            </div>
            <div
              style={{
                fontSize: 24,
                fontWeight: 900,
                color: "#FFFFFF",
                marginBottom: 10,
                letterSpacing: 0.8,
              }}
            >
              HOME ➔ JUNCTION ➔ MARKET ➔ HOSPITAL ➔ STATION
            </div>
            <div
              style={{
                fontSize: 36,
                fontWeight: 900,
                color: "#C6F36B",
                textShadow: "0 0 20px #C6F36B",
              }}
            >
              TOTAL TIME = 7 MINUTES
            </div>
          </div>
        )}

        {/* 3D RELAXATION CALCULATION CARD (Scenes 4 - 7) */}
        {relaxationStep && (
          <RelaxationCard3D step={relaxationStep} visible={true} />
        )}
      </div>

      {/* 5. REAL-WORLD APPLICATIONS (Scene 9) */}
      <RealWorldHUD visible={isScene9} />

      {/* 6. GROVIX BRAND OUTRO (Scene 10) */}
      <GrovixDijkstraEnding visible={isScene10} />

      {/* 7. DIJKSTRA HUD & DYNAMIC SUBTITLES OVERLAY */}
      <DijkstraHUD
        phaseTitle={phaseTitle}
        phaseSubtitle={phaseSubtitle}
        nodesState={[
          { id: "HOME", dist: distHome, isVisited: isVisitedHome, isActive: activeNodeId === "HOME" },
          { id: "JUNCTION", dist: distJunction, isVisited: isVisitedJunction, isActive: activeNodeId === "JUNCTION" },
          { id: "MARKET", dist: distMarket, isVisited: isVisitedMarket, isActive: activeNodeId === "MARKET" },
          { id: "HOSPITAL", dist: distHospital, isVisited: isVisitedHospital, isActive: activeNodeId === "HOSPITAL" },
          { id: "STATION", dist: distStation, isVisited: isVisitedStation, isActive: activeNodeId === "STATION" },
        ]}
        currentSubtitle={subtitleText}
        visible={!isScene10}
      />
    </AbsoluteFill>
  );
};

