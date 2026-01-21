import React, { useState, useRef, useEffect } from 'react';

interface Tab {
  id: string;
  label: string;
  count?: number;
}

interface TabSelectorProps {
  tabs: Tab[];
  activeTab: string;
  onChange: (tabId: string) => void;
  className?: string;
}

const TabSelector: React.FC<TabSelectorProps> = ({ tabs, activeTab, onChange, className = '' }) => {
  const [indicatorStyle, setIndicatorStyle] = useState({ left: 0, width: 0 });
  const tabRefs = useRef<{ [key: string]: HTMLButtonElement | null }>({});

  useEffect(() => {
    const activeTabElement = tabRefs.current[activeTab];
    if (activeTabElement) {
      setIndicatorStyle({
        left: activeTabElement.offsetLeft,
        width: activeTabElement.offsetWidth,
      });
    }
  }, [activeTab, tabs]);

  return (
    <div className={`relative inline-flex flex-wrap bg-white rounded-xl shadow-md border border-gray-200 p-1.5 ${className}`}>
      {/* Sliding indicator background */}
      <div
        className="absolute top-1.5 h-[calc(100%-0.75rem)] bg-brand-principal rounded-lg shadow-lg transition-all duration-300 ease-out"
        style={{
          left: `${indicatorStyle.left}px`,
          width: `${indicatorStyle.width}px`,
        }}
      />

      {/* Tabs */}
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        
        return (
          <button
            key={tab.id}
            ref={(el) => (tabRefs.current[tab.id] = el)}
            onClick={() => onChange(tab.id)}
            className={`
              relative z-10 px-3 sm:px-6 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-medium 
              transition-all duration-300 ease-out whitespace-nowrap
              ${isActive 
                ? 'text-white' 
                : 'text-gray-700 hover:text-gray-900'
              }
            `}
          >
            <span className="flex items-center gap-1.5 sm:gap-2">
              <span className="truncate">{tab.label}</span>
              {tab.count !== undefined && (
                <span 
                  className={`
                    px-1.5 sm:px-2 py-0.5 rounded-full text-[10px] sm:text-xs font-semibold
                    transition-all duration-300
                    ${isActive 
                      ? 'bg-white/20 text-white' 
                      : 'bg-gray-100 text-gray-600'
                    }
                  `}
                >
                  {tab.count}
                </span>
              )}
            </span>
          </button>
        );
      })}
    </div>
  );
};

export default TabSelector;
