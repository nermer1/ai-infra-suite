import React from 'react';

const SpecTable = ({ employees, activeUsers, vramCapacity, modelVramCost, remainingVram, kvCachePerUser, finalGpuText, totalPower, bandwidth, concurrencyRatio, tflops, useCase, hallucinationRisk, docVqaScore }) => {
    return (
        <div className="flex flex-col xl:flex-row gap-8 mb-8">
            <div className="flex-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">하드웨어 인프라 요구사항</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr>
                                <th className="w-1/4 py-3 px-2 text-sm font-semibold text-gray-500 border-b border-gray-200">상세 항목</th>
                                <th className="w-[15%] py-3 px-2 text-sm font-semibold text-gray-500 border-b border-gray-200">계산 수치</th>
                                <th className="w-[15%] py-3 px-2 text-sm font-semibold text-gray-500 border-b border-gray-200">단위</th>
                                <th className="w-[45%] py-3 px-2 text-sm font-semibold text-gray-500 border-b border-gray-200">산출 근거</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-3 px-2 text-gray-700">전체 사용자 규모</td>
                                <td className="py-3 px-2 font-bold text-gray-900">{employees}</td>
                                <td className="py-3 px-2 text-gray-600">명</td>
                                <td className="py-3 px-2 text-gray-500 text-xs">회사 총 임직원 수</td>
                            </tr>
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-3 px-2 text-gray-700">예상 동시 부하</td>
                                <td className="py-3 px-2 font-bold text-gray-900">{activeUsers}</td>
                                <td className="py-3 px-2 text-gray-600">명</td>
                                <td className="py-3 px-2 text-gray-500 text-xs">전체의 {concurrencyRatio}% 동시 접속 가정</td>
                            </tr>
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-3 px-2 text-gray-700">GPU 물리 메모리</td>
                                <td className="py-3 px-2 font-bold text-gray-900">{vramCapacity}</td>
                                <td className="py-3 px-2 text-gray-600">GB</td>
                                <td className="py-3 px-2 text-gray-500 text-xs">선택한 하드웨어의 총 VRAM</td>
                            </tr>
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-3 px-2 text-gray-700">모델 점유 메모리</td>
                                <td className="py-3 px-2 font-bold text-gray-900">{modelVramCost}</td>
                                <td className="py-3 px-2 text-gray-600">GB</td>
                                <td className="py-3 px-2 text-gray-500 text-xs">LLM 가중치 로딩에 필요한 최소 용량</td>
                            </tr>
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-3 px-2 text-gray-700">가용 KV 캐시 영역</td>
                                <td className="py-3 px-2 font-bold text-gray-900">{remainingVram > 0 ? remainingVram.toFixed(2) : "0.00"}</td>
                                <td className="py-3 px-2 text-gray-600">GB</td>
                                <td className="py-3 px-2 text-gray-500 text-xs">문맥 유지를 위해 남은 여유 공간</td>
                            </tr>
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-3 px-2 text-gray-700">사용자당 캐시 비용</td>
                                <td className="py-3 px-2 font-bold text-gray-900">{kvCachePerUser.toFixed(4)}</td>
                                <td className="py-3 px-2 text-gray-600">GB</td>
                                <td className="py-3 px-2 text-gray-500 text-xs">입력 문서 길이에 따른 메모리 점유</td>
                            </tr>
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-3 px-2 text-gray-700">메모리 대역폭</td>
                                <td className="py-3 px-2 font-bold text-gray-900">{bandwidth}</td>
                                <td className="py-3 px-2 text-gray-600">GB/s</td>
                                <td className="py-3 px-2 text-gray-500 text-xs">토큰 생성 속도에 직결되는 하드웨어 스펙</td>
                            </tr>
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-3 px-2 text-gray-700">순수 연산 능력</td>
                                <td className="py-3 px-2 font-bold text-gray-900">{tflops}</td>
                                <td className="py-3 px-2 text-gray-600">TFLOPS</td>
                                <td className="py-3 px-2 text-gray-500 text-xs">이미지 분석(Prefill) 속도 결정 스펙</td>
                            </tr>
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-3 px-2 text-gray-700">총 예상 소비 전력</td>
                                <td className="py-3 px-2 font-bold text-gray-900">{totalPower > 0 ? totalPower.toLocaleString() : "0"}</td>
                                <td className="py-3 px-2 text-gray-600">W</td>
                                <td className="py-3 px-2 text-gray-500 text-xs">필요 GPU 대수 기준 합산 (TDP)</td>
                            </tr>
                            <tr className="border-b border-gray-100 last:border-none bg-blue-50 rounded-lg">
                                <td className="py-3 px-2 font-semibold text-blue-900 rounded-l-lg">최종 산출 결과</td>
                                <td className="py-3 px-2 font-extrabold text-blue-700">{finalGpuText}</td>
                                <td className="py-3 px-2 text-blue-600"></td>
                                <td className="py-3 px-2 text-blue-600 text-xs rounded-r-lg">인프라 구축 권장 사양</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <div className="flex-1 bg-white p-6 rounded-2xl shadow-sm border border-gray-200">
                <h3 className="text-lg font-bold text-gray-800 mb-4 pb-2 border-b border-gray-200">선택된 AI 모델 역량 평가</h3>
                <div className="overflow-x-auto">
                    <table className="w-full text-left border-collapse">
                        <thead>
                            <tr>
                                <th className="w-1/4 py-3 px-2 text-sm font-semibold text-gray-500 border-b border-gray-200">평가 지표</th>
                                <th className="w-[35%] py-3 px-2 text-sm font-semibold text-gray-500 border-b border-gray-200">평가 결과</th>
                                <th className="w-[40%] py-3 px-2 text-sm font-semibold text-gray-500 border-b border-gray-200">비고</th>
                            </tr>
                        </thead>
                        <tbody className="text-sm">
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-4 px-2 text-gray-700 font-medium">권장 도입 비즈니스</td>
                                <td className="py-4 px-2 font-bold text-amber-600">{useCase}</td>
                                <td className="py-4 px-2 text-gray-500 text-xs">해당 모델 지능으로 안전하게 커버 가능한 실무 영역</td>
                            </tr>
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-4 px-2 text-gray-700 font-medium">오답(할루시네이션) 위험도</td>
                                <td className="py-4 px-2 font-bold text-red-500">
                                    {hallucinationRisk ? (
                                        <>
                                            <div>{hallucinationRisk.split(' (')[0]}</div>
                                            <div className="text-[0.75rem] text-red-400 mt-1 font-normal">
                                                ({hallucinationRisk.split(' (')[1]}
                                            </div>
                                        </>
                                    ) : null}
                                </td>
                                <td className="py-4 px-2 text-gray-500 text-xs">실제 서비스 시 치명적인 글자/숫자 누락 및 창조 확률</td>
                            </tr>
                            <tr className="border-b border-gray-100 last:border-none">
                                <td className="py-4 px-2 text-gray-700 font-medium">공인 문서 이해도 (DocVQA)</td>
                                <td className="py-4 px-2 font-bold text-emerald-600">{docVqaScore}</td>
                                <td className="py-4 px-2 text-gray-500 text-xs">글로벌 AI 벤치마크 (이미지 내 텍스트/표/구조 이해력)</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default SpecTable;
