import React from 'react';

const SummaryDashboard = ({ activeUsers, tokens, maxConcurrent, finalGpuText, remainingVram, totalPrice, latency }) => {
    return (
        <div className="flex flex-col h-full justify-between">
            <div>
                <h2 className="text-xl font-bold text-gray-800 mb-6 border-b border-gray-200 pb-2">예상 견적 요약</h2>
                
                <div className="space-y-4 mb-6">
                    <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-600">예상 동시 접속</div>
                        <div className="font-medium text-gray-800"><span>{activeUsers}</span>명</div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-600">대당 최대 처리량</div>
                        <div className="font-medium text-gray-800"><span>{remainingVram > 0 ? `${maxConcurrent}` : "0"}</span>명</div>
                    </div>
                    
                    <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-600">1건당 소요시간</div>
                        <div className="font-medium text-amber-600"><span>{remainingVram > 0 ? `${latency}초` : "측정불가"}</span></div>
                    </div>

                    <div className="flex justify-between items-center">
                        <div className="text-sm text-gray-600">필요 GPU 대수</div>
                        <div className="font-bold text-gray-900"><span>{finalGpuText}</span></div>
                    </div>
                </div>

                <div className="bg-blue-50 border border-blue-100 rounded-xl p-4 mb-4">
                    <h3 className="text-sm font-bold text-blue-800 mb-1">💡 팁</h3>
                    <p className="text-xs text-blue-600 leading-relaxed">
                        실제 GPU 필요 대수는 모델의 크기, 컨텍스트 길이, 사용자의 동시 접속 비율에 따라 달라집니다. 
                        안정적인 리소스 운영을 위해 최소 요구 대수보다 1대 더 구성하는 것을 권장합니다.
                    </p>
                </div>
            </div>

            <div>
                <div className="border-t border-gray-200 pt-4 mb-2">
                    <div className="text-sm font-semibold text-gray-600 mb-1">예상 도입 예산 (GPU)</div>
                    <div className="text-3xl font-extrabold text-emerald-600 text-right">
                        <span>{totalPrice > 0 ? `₩${totalPrice.toLocaleString()}` : "₩0"}</span>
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
    );
};

export default SummaryDashboard;
