import React, { useState } from 'react';
import VlmSimulator from './components/VlmSimulator';
import IdcEstimator from './components/IdcEstimator';

function App() {
  const [activeTab, setActiveTab] = useState('simulator');

  return (
    <div className="flex h-screen bg-gray-100 font-sans">
      {/* Sidebar */}
      <div className="w-64 bg-gray-900 border-r border-gray-800 flex flex-col p-6 shrink-0">
        <div className="text-white text-xl font-bold mb-8 flex items-center">
          <svg className="w-6 h-6 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path>
          </svg>
          관리자 메뉴
        </div>
        
        <nav className="flex flex-col gap-2 flex-1">
          <button 
            className={`text-left px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'simulator' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
            onClick={() => setActiveTab('simulator')}
          >
            VLM 인프라 시뮬레이터
          </button>
          <button 
            className={`text-left px-4 py-3 rounded-xl font-medium transition-colors ${activeTab === 'idc' ? 'bg-blue-600 text-white shadow-md' : 'text-gray-400 hover:bg-gray-800 hover:text-white'}`}
            onClick={() => setActiveTab('idc')}
          >
            IDC 코로케이션 견적기
          </button>
        </nav>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 overflow-y-auto bg-gray-100 p-8">
        <div className="max-w-7xl mx-auto">
          {activeTab === 'simulator' ? (
            <div className="animate-fade-in">
              <VlmSimulator />
            </div>
          ) : (
            <div className="animate-fade-in">
              <IdcEstimator />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
