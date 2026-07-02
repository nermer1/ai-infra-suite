import React, { useState, useMemo } from 'react';

const RACK_PRICES = {
    '1u': { title: '1U/2U 일반 유닛', subtitle: '기본 전력: 1A 제공', price: 70000, basePower: 1 },
    'half': { title: '하프 랙 (20U)', subtitle: '기본 전력: 6A 제공', price: 400000, basePower: 6 },
    'full': { title: '풀 랙 (42U)', subtitle: '기본 전력: 11A 제공', price: 700000, basePower: 11 }
};
const EXTRA_POWER_PRICE_PER_AMP = 50000;
const EXTRA_NETWORK_PRICE_PER_10M = 15000;

export default function IdcEstimator() {
    const [rackType, setRackType] = useState('1u');
    const [extraPower, setExtraPower] = useState(0);
    const [bandwidth, setBandwidth] = useState(10);
    const [lineType, setLineType] = useState('shared');

    const updateExtraPower = (change) => {
        let val = extraPower + change;
        if (val < 0) val = 0;
        if (val > 30) val = 30; // matching HTML's max="30"
        setExtraPower(val);
    };

    const formatCurrency = (num) => num.toLocaleString('ko-KR');

    const metrics = useMemo(() => {
        const basePower = RACK_PRICES[rackType].basePower;
        const spaceCost = RACK_PRICES[rackType].price;
        const powerCost = extraPower * EXTRA_POWER_PRICE_PER_AMP;
        
        const extraNetworkUnits = Math.max(0, (bandwidth - 10) / 10);
        let networkCost = extraNetworkUnits * EXTRA_NETWORK_PRICE_PER_10M;
        
        if (lineType === 'dedicated') {
            networkCost = networkCost * 1.5;
        }

        const totalCost = spaceCost + powerCost + networkCost;

        return {
            basePower,
            spaceCost,
            powerCost,
            networkCost,
            totalCost
        };
    }, [rackType, extraPower, bandwidth, lineType]);

    return (
        <div className="flex justify-center items-start w-full">
            <div className="max-w-5xl w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row">
                
                {/* Left: Input Form */}
                <div className="w-full md:w-3/5 p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-200">
                    <h2 class="text-2xl font-bold text-gray-800 mb-6 flex items-center">
                        <svg className="w-6 h-6 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 12h14M5 12a2 2 0 01-2-2V6a2 2 0 012-2h14a2 2 0 012 2v4a2 2 0 01-2 2M5 12a2 2 0 00-2 2v4a2 2 0 002 2h14a2 2 0 002-2v-4a2 2 0 00-2-2m-2-4h.01M17 16h.01"></path>
                        </svg>
                        IDC 코로케이션 견적 설정
                    </h2>

                    {/* 1. Rack Space */}
                    <div className="mb-8">
                        <label className="block text-sm font-semibold text-gray-700 mb-3">1. 랙 상면 공간 (Rack Space)</label>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            {Object.entries(RACK_PRICES).map(([key, info]) => (
                                <label key={key} className="cursor-pointer">
                                    <input 
                                        type="radio" 
                                        name="rackType" 
                                        value={key} 
                                        className="radio-card-input sr-only" 
                                        checked={rackType === key} 
                                        onChange={(e) => setRackType(e.target.value)} 
                                    />
                                    <div className="radio-card-body border-2 border-gray-200 rounded-xl p-4 text-center transition-all">
                                        <div className="font-bold text-gray-800 radio-title mb-1">{info.title}</div>
                                        <div className="text-xs text-gray-500">{info.subtitle}</div>
                                    </div>
                                </label>
                            ))}
                        </div>
                    </div>

                    {/* 2. Extra Power */}
                    <div className="mb-8 p-4 bg-gray-50 rounded-xl border border-gray-100">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-semibold text-gray-700">2. 추가 전력 (Extra Power)</label>
                            <span className="text-xs bg-blue-100 text-blue-800 py-1 px-2 rounded-full font-medium">+1A당 50,000원</span>
                        </div>
                        <div className="text-sm text-gray-600 mb-3">
                            현재 선택된 랙의 <span className="font-bold text-gray-800">기본 {metrics.basePower}A</span> 외에 추가로 필요한 전력을 입력하세요.
                        </div>
                        <div className="flex items-center">
                            <button 
                                type="button" 
                                className="bg-white border border-gray-300 text-gray-600 hover:bg-gray-100 h-10 w-10 rounded-l-lg font-bold text-lg" 
                                onClick={() => updateExtraPower(-1)}
                            >
                                -
                            </button>
                            <input 
                                type="number" 
                                value={extraPower} 
                                min="0" max="30" 
                                className="h-10 w-20 text-center border-t border-b border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500" 
                                onChange={(e) => setExtraPower(parseInt(e.target.value) || 0)} 
                            />
                            <button 
                                type="button" 
                                className="bg-white border border-gray-300 text-gray-600 hover:bg-gray-100 h-10 w-10 rounded-r-lg font-bold text-lg mr-2" 
                                onClick={() => updateExtraPower(1)}
                            >
                                +
                            </button>
                            <span className="font-medium text-gray-700">Ampere (A)</span>
                        </div>
                    </div>

                    {/* 3. Bandwidth */}
                    <div className="mb-8">
                        <div className="flex justify-between items-center mb-2">
                            <label className="block text-sm font-semibold text-gray-700">3. 네트워크 대역폭 (Bandwidth)</label>
                            <span className="text-xs bg-green-100 text-green-800 py-1 px-2 rounded-full font-medium">기본 10Mbps 제공</span>
                        </div>
                        <div className="flex justify-between text-sm text-gray-500 mb-2">
                            <span>10 Mbps</span>
                            <span className="font-bold text-blue-600 text-lg">{bandwidth} Mbps</span>
                            <span>500 Mbps</span>
                        </div>
                        <input 
                            type="range" 
                            min="10" max="500" step="10" 
                            value={bandwidth} 
                            className="w-full appearance-none bg-transparent" 
                            onChange={(e) => setBandwidth(parseInt(e.target.value))} 
                        />
                        <div className="text-xs text-gray-500 mt-2 text-right">+10Mbps 추가 시 15,000원 추가 (기본회선 기준)</div>
                    </div>

                    {/* 4. Line Type */}
                    <div>
                        <label className="block text-sm font-semibold text-gray-700 mb-3">4. 회선 종류 (Line Type)</label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                            <label className="cursor-pointer">
                                <input 
                                    type="radio" name="lineType" value="shared" 
                                    className="radio-card-input sr-only" 
                                    checked={lineType === 'shared'} 
                                    onChange={(e) => setLineType(e.target.value)} 
                                />
                                <div className="radio-card-body border-2 border-gray-200 rounded-xl p-3 text-center transition-all">
                                    <div className="font-bold text-gray-800 radio-title">공유 회선 (기본)</div>
                                    <div className="text-xs text-gray-500 mt-1">일반적인 웹서비스용</div>
                                </div>
                            </label>
                            <label className="cursor-pointer">
                                <input 
                                    type="radio" name="lineType" value="dedicated" 
                                    className="radio-card-input sr-only" 
                                    checked={lineType === 'dedicated'} 
                                    onChange={(e) => setLineType(e.target.value)} 
                                />
                                <div className="radio-card-body border-2 border-gray-200 rounded-xl p-3 text-center transition-all">
                                    <div className="font-bold text-gray-800 radio-title">전용 보장 회선</div>
                                    <div className="text-xs text-gray-500 mt-1">네트워크 단가 1.5배 할증</div>
                                </div>
                            </label>
                        </div>
                    </div>

                </div>

                {/* Right: Summary */}
                <div className="w-full md:w-2/5 bg-gray-50 p-6 md:p-8 flex flex-col justify-between">
                    <div>
                        <h2 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-2">월 예상 견적서</h2>
                        
                        <div className="space-y-4 mb-6">
                            <div className="flex justify-between items-center">
                                <div className="text-sm text-gray-600">상면(공간) 비용</div>
                                <div className="font-medium text-gray-800"><span>{formatCurrency(metrics.spaceCost)}</span>원</div>
                            </div>
                            
                            <div className="flex justify-between items-center">
                                <div className="text-sm text-gray-600">추가 전력 비용 <span className="text-xs text-gray-400 ml-1">(+{extraPower}A)</span></div>
                                <div className="font-medium text-gray-800"><span>{formatCurrency(metrics.powerCost)}</span>원</div>
                            </div>
                            
                            <div className="flex justify-between items-center">
                                <div className="text-sm text-gray-600">네트워크 비용 <span className="text-xs text-gray-400 ml-1">({bandwidth}M, {lineType === 'shared' ? '공유' : '전용'})</span></div>
                                <div className="font-medium text-gray-800"><span>{formatCurrency(metrics.networkCost)}</span>원</div>
                            </div>
                        </div>

                        <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-4">
                            <h3 className="text-sm font-bold text-blue-800 mb-1">💡 팁</h3>
                            <p className="text-xs text-blue-600 leading-relaxed">
                                GPU 서버(예: RTX 6000 세팅) 1대를 입고할 경우, 보통 4U 랙 상면과 최소 6A 이상의 전력이 필요합니다. 
                                서버 스펙에 따른 정확한 전력 계산이 필수적입니다.
                            </p>
                        </div>
                    </div>

                    <div>
                        <div className="border-t border-gray-200 pt-4 mb-2">
                            <div className="text-sm font-semibold text-gray-600 mb-1">총 예상 월 비용 (VAT 별도)</div>
                            <div className="text-3xl font-extrabold text-blue-600 text-right">
                                <span>{formatCurrency(metrics.totalCost)}</span><span className="text-xl text-gray-700 ml-1">원/월</span>
                            </div>
                        </div>
                        <button 
                            type="button" 
                            className="w-full mt-4 bg-gray-800 hover:bg-gray-900 text-white font-bold py-3 px-4 rounded-xl transition duration-200" 
                            onClick={() => alert('견적서가 저장/출력되었습니다. (시뮬레이션)')}
                        >
                            견적 내용 저장/출력
                        </button>
                    </div>
                </div>

            </div>
        </div>
    );
}
