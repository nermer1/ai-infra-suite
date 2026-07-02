import React from 'react';
import { GPU_SPECS, MODEL_SPECS, DOC_SPECS, TASK_SPECS } from '../constants/specs';

const InputForm = ({ gpu, modelSize, tokens, taskComplexity, employees, concurrencyRatio, onGpuChange, onModelChange, onDocChange, onTaskChange, onEmpChange, onConcurrencyChange }) => {
    return (
        <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                    <label htmlFor="gpu" className="block text-sm font-semibold text-gray-700 mb-2">GPU 선택</label>
                    <select 
                        id="gpu" 
                        value={gpu} 
                        onChange={onGpuChange}
                        className="w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none shadow-sm"
                        style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
                    >
                        {Object.values(GPU_SPECS).map(spec => (
                            <option key={spec.id} value={spec.id}>
                                {spec.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="model" className="block text-sm font-semibold text-gray-700 mb-2">LLM 모델 크기</label>
                    <select 
                        id="model" 
                        value={modelSize} 
                        onChange={onModelChange}
                        className="w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none shadow-sm"
                        style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
                    >
                        {Object.values(MODEL_SPECS).map(spec => (
                            <option key={spec.id} value={spec.id}>
                                {spec.name}
                            </option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="tokens" className="block text-sm font-semibold text-gray-700 mb-2">문서 종류 (입력)</label>
                    <select 
                        id="tokens" 
                        value={tokens} 
                        onChange={onDocChange}
                        className="w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none shadow-sm"
                        style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
                    >
                        {Object.values(DOC_SPECS).map(d => (
                            <option key={d.id} value={d.id}>{d.name}</option>
                        ))}
                    </select>
                </div>
                <div>
                    <label htmlFor="taskComplexity" className="block text-sm font-semibold text-gray-700 mb-2">추론 난이도 (출력)</label>
                    <select 
                        id="taskComplexity" 
                        value={taskComplexity} 
                        onChange={onTaskChange}
                        className="w-full bg-white border border-gray-300 text-gray-700 py-3 px-4 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 appearance-none shadow-sm"
                        style={{ backgroundImage: `url("data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='%236b7280' stroke-width='2' stroke-linecap='round' stroke-linejoin='round'><polyline points='6 9 12 15 18 9'></polyline></svg>")`, backgroundRepeat: 'no-repeat', backgroundPosition: 'right 16px center' }}
                    >
                        {Object.values(TASK_SPECS).map(t => (
                            <option key={t.id} value={t.id}>{t.name}</option>
                        ))}
                    </select>
                </div>
            </div>

            <div className="pt-4 border-t border-gray-200">
                <div className="mb-6">
                    <div className="flex justify-between items-center mb-2">
                        <label htmlFor="employees" className="block text-sm font-semibold text-gray-700">회사 전체 임직원 수</label>
                        <span className="text-xs bg-gray-100 text-gray-600 py-1 px-2 rounded-full font-medium">최대 2000명</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <input 
                            type="range" 
                            id="employees" 
                            min="0" 
                            max="2000" 
                            step="10" 
                            value={employees} 
                            onChange={onEmpChange} 
                            className="flex-1 appearance-none bg-transparent"
                        />
                        <input 
                            type="number" 
                            value={employees} 
                            onChange={onEmpChange} 
                            min="0"
                            max="2000"
                            className="w-24 text-center bg-white border border-gray-300 text-gray-700 py-2 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                        />
                    </div>
                </div>

                <div>
                    <div className="flex justify-between items-center mb-2">
                        <label htmlFor="concurrency" className="block text-sm font-semibold text-gray-700">예상 동시 접속률 (%)</label>
                        <span className="text-xs bg-gray-100 text-gray-600 py-1 px-2 rounded-full font-medium">최대 100%</span>
                    </div>
                    <div className="flex items-center gap-4">
                        <input 
                            type="range" 
                            id="concurrency" 
                            min="0" 
                            max="100" 
                            step="1" 
                            value={concurrencyRatio} 
                            onChange={onConcurrencyChange} 
                            className="flex-1 appearance-none bg-transparent"
                        />
                        <input 
                            type="number" 
                            value={concurrencyRatio} 
                            onChange={onConcurrencyChange} 
                            min="0"
                            max="100"
                            className="w-24 text-center bg-white border border-gray-300 text-gray-700 py-2 px-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 shadow-sm"
                        />
                    </div>
                </div>
            </div>
        </div>
    );
};

export default InputForm;
