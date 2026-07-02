import React from 'react';

const GuideModal = ({ onClose }) => {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
            <div className="bg-white rounded-2xl shadow-2xl max-w-5xl w-full max-h-[90vh] flex flex-col overflow-hidden" onClick={(e) => e.stopPropagation()}>
                
                {/* Header */}
                <div className="flex justify-between items-center p-6 border-b border-gray-200 bg-gray-50">
                    <h2 className="text-xl font-bold text-gray-800 flex items-center">
                        <svg className="w-6 h-6 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
                        </svg>
                        VLM 인프라 사이징 산출 근거 및 가이드
                    </h2>
                    <button 
                        className="text-gray-400 hover:text-gray-600 transition-colors text-2xl leading-none font-bold p-2" 
                        onClick={onClose}
                    >
                        &times;
                    </button>
                </div>

                {/* Body */}
                <div className="p-6 overflow-y-auto">
                    <p className="text-gray-600 mb-6 bg-blue-50 p-4 rounded-xl border border-blue-100 text-sm">
                        본 시뮬레이터는 최신 VLM 아키텍처와 Roofline 성능 모델을 기반으로 설계되었습니다.
                    </p>
                    
                    <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">1. 주요 인프라 산출 공식</h3>
                    <div className="overflow-x-auto mb-8 border border-gray-200 rounded-xl">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-500 font-semibold">
                                <tr>
                                    <th className="py-3 px-4 border-b border-gray-200 w-1/6">구분</th>
                                    <th className="py-3 px-4 border-b border-gray-200 w-1/5">평가 항목</th>
                                    <th className="py-3 px-4 border-b border-gray-200 w-1/3">산출 공식 및 기준</th>
                                    <th className="py-3 px-4 border-b border-gray-200">핵심 포인트</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 px-4"><span className="bg-purple-100 text-purple-700 py-1 px-2 rounded-md font-bold text-xs">VRAM</span></td>
                                    <td className="py-3 px-4 text-gray-800 font-medium">모델 가중치</td>
                                    <td className="py-3 px-4 text-gray-600 bg-gray-50 font-mono text-xs">파라미터 수 &times; 2 Bytes (FP16 기준)</td>
                                    <td className="py-3 px-4 text-gray-500 text-xs">예산 효율을 위해 <b>INT4/INT8 양자화</b> 기준 적용 (예: 72B 모델 &rarr; 약 40GB로 압축)</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 px-4"><span className="bg-purple-100 text-purple-700 py-1 px-2 rounded-md font-bold text-xs">VRAM</span></td>
                                    <td className="py-3 px-4 text-gray-800 font-medium">KV Cache</td>
                                    <td className="py-3 px-4 text-gray-600 bg-gray-50 font-mono text-xs">4 &times; Layers &times; (HiddenSize/AttnHeads) &times; KVHeads &times; Tokens</td>
                                    <td className="py-3 px-4 text-gray-500 text-xs">사용자당 필요한 문맥 메모리. 최신 <b>GQA 아키텍처</b>를 반영해 계산</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 px-4"><span className="bg-orange-100 text-orange-700 py-1 px-2 rounded-md font-bold text-xs">속도 (Latency)</span></td>
                                    <td className="py-3 px-4 text-gray-800 font-medium">Prefill (입력 처리)</td>
                                    <td className="py-3 px-4 text-gray-600 bg-gray-50 font-mono text-xs">(입력토큰 &times; 파라미터수 &times; 2) / (TFLOPS &times; 10^12 &times; 0.5)</td>
                                    <td className="py-3 px-4 text-gray-500 text-xs">연산력(Compute) 병목. OCR 복잡도에 따른 오버헤드(1.5~5.0배) 반영</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 px-4"><span className="bg-orange-100 text-orange-700 py-1 px-2 rounded-md font-bold text-xs">속도 (Latency)</span></td>
                                    <td className="py-3 px-4 text-gray-800 font-medium">Decode (출력 생성)</td>
                                    <td className="py-3 px-4 text-gray-600 bg-gray-50 font-mono text-xs">출력토큰 / ((대역폭 / (파라미터수 &times; 2)) &times; 0.6)</td>
                                    <td className="py-3 px-4 text-gray-500 text-xs">메모리 대역폭(Bandwidth) 병목. 모델이 클수록 대역폭 소모가 큼</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 px-4"><span className="bg-emerald-100 text-emerald-700 py-1 px-2 rounded-md font-bold text-xs">확장성</span></td>
                                    <td className="py-3 px-4 text-gray-800 font-medium">필요 GPU 대수</td>
                                    <td className="py-3 px-4 text-gray-600 bg-gray-50 font-mono text-xs">활성 사용자 수 / GPU 1대당 최대 수용 인원</td>
                                    <td className="py-3 px-4 text-gray-500 text-xs">활성 사용자 = 임직원수 &times; 동시접속률. 수용 인원은 (잔여VRAM / KVCache) 기준</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">2. 모델 역량 평가 기준</h3>
                    <div className="overflow-x-auto border border-gray-200 rounded-xl">
                        <table className="w-full text-left border-collapse">
                            <thead className="bg-gray-50 text-xs uppercase text-gray-500 font-semibold">
                                <tr>
                                    <th className="py-3 px-4 border-b border-gray-200 w-1/4">평가 지표</th>
                                    <th className="py-3 px-4 border-b border-gray-200 w-1/4">평가 기준</th>
                                    <th className="py-3 px-4 border-b border-gray-200">도입 명분</th>
                                </tr>
                            </thead>
                            <tbody className="text-sm">
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 px-4 font-medium text-emerald-600">공인 문서 이해도 (DocVQA)</td>
                                    <td className="py-3 px-4 text-gray-600">글로벌 AI 시각 질의응답 벤치마크 점수</td>
                                    <td className="py-3 px-4 text-gray-500 text-xs">복잡한 표, 다국어, 워터마크 인식 능력을 수치로 증명 (72B 모델은 GPT-4o급인 94.5점 기록)</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 px-4 font-medium text-red-500">오답(할루시네이션) 위험도</td>
                                    <td className="py-3 px-4 text-gray-600">숫자 누락 및 텍스트 창조 확률</td>
                                    <td className="py-3 px-4 text-gray-500 text-xs">금융, 회계 분야는 속도나 비용보다 '치명적 오류 방지'가 우선이므로 대형 모델(72B) 필수 도입</td>
                                </tr>
                                <tr className="border-b border-gray-100">
                                    <td className="py-3 px-4 font-medium text-amber-600">권장 도입 비즈니스</td>
                                    <td className="py-3 px-4 text-gray-600">체급별 안전한 실무 투입(Use-case) 매핑</td>
                                    <td className="py-3 px-4 text-gray-500 text-xs">"작고 싼 게 최고"라는 함정을 피하고, 리스크에 맞는 적정 체급을 선택하도록 경영진 의사결정 가이드라인 제공</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default GuideModal;
