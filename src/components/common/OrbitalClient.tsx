import React, { useRef, useState } from 'react';
import { customClients } from '../../data/MockData';
import './OrbitalClientsAdvanced.css';

interface Client {
  id: number;
  name: string;
  role: string;
  company: string;
  image: string;
  description?: string;
}

interface OrbitalClientsProps {
  clients?: Client[];
  showLogo?: boolean;
  pauseOnHover?: boolean;
  backgroundImage?: string;
}

const OrbitalClientsAdvanced: React.FC<OrbitalClientsProps> = ({
  showLogo = true,
  pauseOnHover = true,
  backgroundImage,
}) => {
  const [hoveredClient, setHoveredClient] = useState<number | null>(null);
  const [hoveredOrbit, setHoveredOrbit] = useState<number | null>(null);
  const [isPaused, setIsPaused] = useState(false);
  const [popupPosition, setPopupPosition] = useState<{
    [key: number]: 'above' | 'below' | 'right' | 'left';
  }>({});
  const clientRefs = useRef<{ [key: number]: HTMLDivElement | null }>({});

  const clients = customClients;
  const orbit1 = clients.slice(0, 3);
  const orbit2 = clients.slice(3, 6);
  const orbit3 = clients.slice(6, 9);

  const checkPopupPosition = (clientId: number) => {
    const clientElement = clientRefs.current[clientId];
    if (clientElement) {
      const rect = clientElement.getBoundingClientRect();
      const popupWidth = 220;
      const popupHeight = 200;
      const threshold = popupHeight + 20;

      let position: 'above' | 'below' | 'right' | 'left' = 'above';

      // Vertical position check
      if (rect.top < threshold) position = 'below';

      // Horizontal overflow check
      if (rect.left < popupWidth / 2) {
        position = 'right'; // too close to left edge
      } else if (rect.right + popupWidth / 2 > window.innerWidth) {
        position = 'left'; // too close to right edge
      }

      setPopupPosition((prev) => ({ ...prev, [clientId]: position }));
    }
  };

  const handleMouseEnter = (clientId: number, orbitIndex: number) => {
    checkPopupPosition(clientId);
    setHoveredClient(clientId);
    setHoveredOrbit(orbitIndex);
    if (pauseOnHover) setIsPaused(true);
  };

  const handleMouseLeave = () => {
    setHoveredClient(null);
    setHoveredOrbit(null);
    if (pauseOnHover) setIsPaused(false);
  };

  const renderClient = (
    client: Client,
    index: number,
    total: number,
    orbitIndex: number
  ) => {
    const angle = (360 / total) * index;
    const isHovered = hoveredClient === client.id;
    const popupPos = popupPosition[client.id];

    return (
      <div
        key={client.id}
        ref={(el) => (clientRefs.current[client.id] = el)}
        className={`client-wrapper orbit-${orbitIndex}-wrapper ${
          isHovered ? 'is-hovered' : ''
        }`}
        style={
          {
            '--angle': `${angle}deg`,
            animationPlayState: isPaused ? 'paused' : 'running',
          } as React.CSSProperties
        }
      >
        <div className="client-item">
          <div className="hover-glow"></div>
          <div
            className="client-avatar"
            onMouseEnter={() => handleMouseEnter(client.id, orbitIndex)}
            onMouseLeave={handleMouseLeave}
            onTouchStart={() => handleMouseEnter(client.id, orbitIndex)}
            onTouchEnd={handleMouseLeave}
          >
            <img loading="lazy"
              src={client.image}
              alt={client.name}
              className="client-image"
              onError={(e) => {
                e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                  client.name
                )}&background=random`;
              }}
            />
          </div>
          {isHovered && (
            <div
              className={`popup-container ${
                popupPos === 'below'
                  ? 'show-below'
                  : popupPos === 'right'
                    ? 'show-right'
                    : popupPos === 'left'
                      ? 'show-left'
                      : ''
              }`}
            >
              <div className="popup-content">
                <div className="client-name">{client.name}</div>
                <div className="client-role">{client.role}</div>
                <div className="client-company">{client.company}</div>
                {client.description && (
                  <div className="client-description">{client.description}</div>
                )}
              </div>
              <div className="popup-arrow"></div>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="orbital-clients-container min-h-[50vh] sm:min-h-[100vh]">
      {backgroundImage && (
        <>
          <div
            className="background-image"
            style={{ backgroundImage: `url(${backgroundImage})` }}
          />
          <div className="background-overlay" />
        </>
      )}
      {showLogo && (
        <div className="logo-watermark">
          <div className="logo-text">GLOW</div>
        </div>
      )}
      <div
        className={`orbits-wrapper ${
          hoveredClient !== null ? 'has-hovered-client' : ''
        }`}
      >
        <div
          className={`orbit orbit-1 ${hoveredOrbit === 1 ? 'is-hovered-orbit' : ''}`}
        >
          {orbit1.map((client, index) =>
            renderClient(client, index, orbit1.length, 1)
          )}
        </div>
        <div
          className={`orbit orbit-2 ${hoveredOrbit === 2 ? 'is-hovered-orbit' : ''}`}
        >
          {orbit2.map((client, index) =>
            renderClient(client, index, orbit2.length, 2)
          )}
        </div>
        <div
          className={`orbit orbit-3 ${hoveredOrbit === 3 ? 'is-hovered-orbit' : ''}`}
        >
          {orbit3.map((client, index) =>
            renderClient(client, index, orbit3.length, 3)
          )}
        </div>
      </div>
    </div>
  );
};

export default OrbitalClientsAdvanced;
