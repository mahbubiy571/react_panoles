import React, { useState, Suspense } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Html } from "@react-three/drei";
import Scene from "./components/Scene";
import { tourData } from "./data/store";
import "./App.css";

function App() {
  const [tourStarted, setTourStarted] = useState(false);
  const [currentRoom, setCurrentRoom] = useState(tourData.initialRoom);
  const [currentFloor, setCurrentFloor] = useState(1);
  const [showControls, setShowControls] = useState(true);
  const [isTransitioning, setIsTransitioning] = useState(false);

  // Qavatni o'zgartirish
  const handleFloorChange = (floor) => {
    if (floor === currentFloor) return;

    setIsTransitioning(true);

    setTimeout(() => {
      setCurrentFloor(floor);

      // Har qavatning 1-xonasiga o'tish
      const firstRoomOfFloor = {
        1: "room1_1",
        2: "room2_1",
        3: "room3_1",
      };

      setCurrentRoom(firstRoomOfFloor[floor]);

      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 500);
  };

  // Xonani o'zgartirish
  const handleRoomChange = (newRoomId) => {
    const newRoom = tourData.rooms[newRoomId];
    if (!newRoom || newRoomId === currentRoom) return;

    setIsTransitioning(true);

    setTimeout(() => {
      setCurrentRoom(newRoomId);
      setCurrentFloor(newRoom.floor);

      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 500);
  };

  // HOME tugmasi
  const handleGoHome = () => {
    setIsTransitioning(true);

    setTimeout(() => {
      setTourStarted(false);
      setCurrentRoom(tourData.initialRoom);
      setCurrentFloor(1);

      setTimeout(() => {
        setIsTransitioning(false);
      }, 50);
    }, 500);
  };

  // BOSHLANG'ICH EKRAN
  if (!tourStarted) {
    return (
      <div className="splash-screen">
        <img src="/building.jpg" alt="Bino" className="building-image" />
        <div className="splash-overlay"></div>
        <div className="splash-content">
          <h1>🏢 Bino Virtual Turi</h1>
          <p>360° ichki ko'rinishga xush kelibsiz</p>
          <button
            className="start-tour-btn"
            onClick={() => setTourStarted(true)}
          >
            ▶ Turni Boshlash
          </button>
        </div>
      </div>
    );
  }

  // ASOSIY TUR
  return (
    <div className="app-container">
      <div
        className={`transition-overlay ${isTransitioning ? "active" : ""}`}
      ></div>

      {/* YUQORI PANEL */}
      <header className="top-bar">
        <div className="logo">
          <h1>Virtual Tur</h1>
        </div>
        <div className="room-info">
          <span className="room-name">
            {tourData.rooms[currentRoom]?.title || "Xona topilmadi"}
          </span>
        </div>
        <div className="top-actions">
          <button
            className="home-btn"
            onClick={handleGoHome}
            disabled={isTransitioning}
            title="Boshlanish sahifasiga qaytish"
          >
            🏠 Bosh sahifa
          </button>
          <button
            className="help-btn"
            onClick={() => setShowControls(!showControls)}
          >
            ❓ Yordam
          </button>
        </div>
      </header>

      {/* QAVATLAR MENYUSI */}
      <div className="floor-selector">
        <h3>Qavatlar</h3>
        {[1, 2, 3].map((floor) => (
          <button
            key={floor}
            className={`floor-btn ${currentFloor === floor ? "active" : ""}`}
            onClick={() => handleFloorChange(floor)}
            disabled={isTransitioning}
          >
            {floor}-qavat
          </button>
        ))}
      </div>

      {/* KOMPAS */}
      <div className="compass">
        <div className="compass-needle">
          <span className="north">N</span>
        </div>
      </div>

      {/* BOSHQARUV KO'RSATMALARI */}
      {showControls && (
        <div className="controls-guide">
          <h3>🎮 Boshqaruv</h3>
          <ul>
            <li>🖱️ Sichqoncha - Atrofga qarash</li>
            <li>🟢 Yashil tugmalar - Xonaga o'tish</li>
            <li>📍 Chap menyu - Qavatni tanlash</li>
            <li>🏠 Home tugma - Boshiga qaytish</li>
          </ul>
          <button onClick={() => setShowControls(false)}>Yopish</button>
        </div>
      )}

      {/* PASTKI PANEL */}
      <div className="bottom-bar">
        <span>
          🧭 {currentFloor}-qavat | {tourData.rooms[currentRoom]?.title}
        </span>
      </div>

      {/* 3D CANVAS */}
      <Canvas camera={{ position: [0, 0, 0.1], fov: 75 }}>
        <OrbitControls
          enableZoom={false}
          rotateSpeed={-0.5}
          enableDamping={true}
          dampingFactor={0.05}
          enabled={!isTransitioning}
        />

        <Suspense
          fallback={
            <Html center>
              <div className="loader">
                <div className="spinner"></div>
                <p>Yuklanmoqda...</p>
              </div>
            </Html>
          }
        >
          <Scene currentRoomId={currentRoom} onChangeRoom={handleRoomChange} />
        </Suspense>
      </Canvas>
    </div>
  );
}

export default App;
