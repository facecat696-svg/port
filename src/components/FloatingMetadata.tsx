import React, { useState, useEffect, useRef } from "react";

interface ItemData {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  width: number;
  height: number;
  render: (systemTime: string) => React.ReactNode;
}

export default function FloatingMetadata({ systemTime }: { systemTime: string }) {
  const [items, setItems] = useState<ItemData[]>([]);
  const requestRef = useRef<number>(0);

  useEffect(() => {
    const initialItems: ItemData[] = [
      {
        id: 1,
        x: 5,
        y: 10,
        vx: 0.02,
        vy: 0.015,
        width: 22,
        height: 12,
        render: (time) => (
          <>
            <p className="font-bold text-accent-custom/40">SYSTEM METADATA OVERFLOW:</p>
            <p>HOST_NAME: Core OS Core v3</p>
            <p>LOCATION: Remote / Nigeria</p>
            <p>DB_CONNECTIONS: SQLx Pool (Healthy)</p>
            <p>TIME_TICKER: {time}</p>
          </>
        ),
      },
      {
        id: 2,
        x: 60,
        y: 20,
        vx: -0.015,
        vy: 0.02,
        width: 22,
        height: 12,
        render: () => (
          <>
            <p className="font-bold text-purple-400/40">MEMORY ALLOCATION:</p>
            <p>HEAP_USAGE: 45.2 MB</p>
            <p>GARBAGE_COLLECTOR: MARK_AND_SWEEP</p>
            <p>FRAG_RATIO: 0.02%</p>
          </>
        ),
      },
      {
        id: 3,
        x: 40,
        y: 70,
        vx: 0.025,
        vy: -0.015,
        width: 22,
        height: 12,
        render: () => (
          <>
            <p className="font-bold text-blue-400/40">NETWORK PACKET SNIFFER:</p>
            <p>INGRESS: 2.4 kbps</p>
            <p>EGRESS: 1.1 kbps</p>
            <p>DROPPED_PACKETS: 0</p>
            <p>LATENCY_P99: 14ms</p>
          </>
        ),
      },
      {
        id: 4,
        x: 10,
        y: 60,
        vx: 0.015,
        vy: -0.02,
        width: 22,
        height: 12,
        render: () => (
          <>
            <p className="font-bold text-success-custom/40">SECURITY AUDIT LOG:</p>
            <p>LAST_SCAN: 24s ago</p>
            <p>VULNERABILITIES: NONE</p>
            <p>ENCRYPTION: AES-256-GCM</p>
            <p>FIREWALL: ACTIVE</p>
          </>
        ),
      },
      {
        id: 5,
        x: 70,
        y: 80,
        vx: -0.02,
        vy: -0.01,
        width: 22,
        height: 12,
        render: () => (
          <>
            <p className="font-bold text-orange-400/40">THREAD POOL STATUS:</p>
            <p>ACTIVE_THREADS: 12</p>
            <p>IDLE_THREADS: 4</p>
            <p>DEADLOCKS: 0</p>
            <p>QUEUE_LENGTH: 0</p>
          </>
        ),
      }
    ];
    setItems(initialItems);
  }, []);

  const updatePositions = () => {
    setItems((prevItems) => {
      if (prevItems.length === 0) return prevItems;
      const newItems = prevItems.map((item) => ({ ...item }));
      
      for (let i = 0; i < newItems.length; i++) {
        let item = newItems[i];
        item.x += item.vx;
        item.y += item.vy;

        if (item.x <= 0 || item.x + item.width >= 100) {
          item.vx *= -1;
          item.x = Math.max(0, Math.min(item.x, 100 - item.width));
        }
        if (item.y <= 0 || item.y + item.height >= 100) {
          item.vy *= -1;
          item.y = Math.max(0, Math.min(item.y, 100 - item.height));
        }
      }

      return newItems;
    });

    requestRef.current = requestAnimationFrame(updatePositions);
  };

  useEffect(() => {
    requestRef.current = requestAnimationFrame(updatePositions);
    return () => {
      if (requestRef.current) cancelAnimationFrame(requestRef.current);
    };
  }, []);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {items.map((item) => (
        <div
          key={item.id}
          className="absolute text-[10px] font-mono text-muted-custom/20 hidden md:block select-none max-w-xs space-y-1 transition-transform duration-0"
          style={{
            left: `${item.x}%`,
            top: `${item.y}%`,
            width: `${item.width}%`,
            willChange: 'transform, left, top'
          }}
        >
          {item.render(systemTime)}
        </div>
      ))}
    </div>
  );
}
