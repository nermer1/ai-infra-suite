import React, { useState, useMemo } from 'react';
import { GPU_SPECS, MODEL_SPECS, DOC_SPECS, TASK_SPECS } from '../constants/specs';
import SpecTable from './SpecTable';
import SummaryDashboard from './SummaryDashboard';
import InputForm from './InputForm';
import GuideModal from './GuideModal';

export default function VlmSimulator() {
    const [gpu, setGpu] = useState('A100');
    const [modelSize, setModelSize] = useState('Qwen2_VL_7B');
    const [tokens, setTokens] = useState('img_3000');
    const [employees, setEmployees] = useState('200');
    const [concurrencyRatio, setConcurrencyRatio] = useState('5');
    const [taskComplexity, setTaskComplexity] = useState('normal');
    const [isModalOpen, setIsModalOpen] = useState(false);

    // Calculate metrics based on state
    const metrics = useMemo(() => {
        const numEmployees = parseInt(employees) || 0;

        const currentGpu = GPU_SPECS[gpu] || GPU_SPECS['A100'];
        const currentModel = MODEL_SPECS[modelSize] || MODEL_SPECS['Qwen2_VL_7B'];
        const currentDoc = DOC_SPECS[tokens] || DOC_SPECS['img_3000'];
        const currentTask = TASK_SPECS[taskComplexity] || TASK_SPECS['normal'];

        const numTokens = currentDoc.tokens;

        // 1. GPU VRAM & Model Cost
        const vramCapacity = currentGpu.vram;
        const modelVramCost = currentModel.vramCost;

        // 2. Remaining VRAM
        const remainingVram = vramCapacity - modelVramCost;

        // 3. Exact KV Cache Formula (Bytes -> GB)
        // Formula: 4 (2 for K/V * 2 bytes for FP16) * Layers * Head_Dim * KV_Heads * Tokens
        const headDim = currentModel.hiddenSize / currentModel.attentionHeads;
        const kvCacheBytesPerUser = 4 * currentModel.layers * headDim * currentModel.kvHeads * numTokens;
        const kvCachePerUser = kvCacheBytesPerUser / (1024 ** 3); // Convert to GB

        // 4. Active Users (dynamic %)
        const numConcurrencyRatio = parseInt(concurrencyRatio) || 0;
        const activeUsers = Math.ceil(numEmployees * (numConcurrencyRatio / 100));

        // 5. Latency Estimation (Roofline Model for Time to First Token & Decode)
        const paramsBillion = currentModel.params * 1_000_000_000;
        const tflopsTrillion = currentGpu.tflops * 1_000_000_000_000;
        const prefillUtilization = 0.5;
        const basePrefillTime = (numTokens * paramsBillion * 2) / (tflopsTrillion * prefillUtilization);
        const prefillTime = basePrefillTime * currentTask.visionOverhead;

        // B. Decode Time (Seconds)
        const outputTokens = currentTask.outputTokens;
        const modelSizeGB = currentModel.params * 2;
        const decodeUtilization = 0.6;
        const maxTokensPerSec = currentGpu.bandwidth / modelSizeGB;
        const decodeTime = outputTokens / (maxTokensPerSec * decodeUtilization);

        const latencyPerDocument = (prefillTime + decodeTime).toFixed(2);

        // 6. Concurrent limits and required GPUs
        const multiplier = currentGpu.multiplier;

        let maxConcurrent = 0;
        let gpusNeeded = 0;
        let finalGpuText = "0대";

        if (remainingVram > 0) {
            maxConcurrent = Math.floor((remainingVram / kvCachePerUser) * multiplier);
            if (maxConcurrent < 1) maxConcurrent = 1;

            if (activeUsers === 0) {
                gpusNeeded = 0;
            } else {
                gpusNeeded = Math.ceil(activeUsers / maxConcurrent);
            }
            finalGpuText = gpusNeeded + "대";
        } else {
            finalGpuText = "VRAM 부족";
        }

        const totalPower = gpusNeeded * currentGpu.tdp;
        const totalPrice = gpusNeeded * currentGpu.price;

        return {
            vramCapacity,
            modelVramCost,
            remainingVram,
            kvCachePerUser,
            activeUsers,
            maxConcurrent,
            finalGpuText,
            numTokens,
            numEmployees,
            totalPower,
            totalPrice,
            bandwidth: currentGpu.bandwidth,
            numConcurrencyRatio,
            latencyPerDocument,
            tflops: currentGpu.tflops,
            useCase: currentModel.useCase,
            hallucinationRisk: currentModel.hallucinationRisk,
            docVqaScore: currentModel.docVqaScore
        };
    }, [gpu, modelSize, tokens, employees, concurrencyRatio, taskComplexity]);

    return (
        <div className="flex justify-center items-start w-full pb-10">
            <div className="flex flex-col items-center w-full max-w-6xl">
                
                {/* Top Section: Form + Summary */}
                <div className="w-full bg-white rounded-2xl shadow-xl overflow-hidden flex flex-col md:flex-row mb-8 border border-gray-200">
                    
                    {/* Left: Input Form */}
                    <div className="w-full md:w-3/5 p-6 md:p-8 border-b md:border-b-0 md:border-r border-gray-200">
                    <div className="flex justify-between items-center mb-6 border-b border-gray-200 pb-4">
                        <h2 className="text-xl font-bold text-gray-800 flex items-center">
                            <svg className="w-6 h-6 mr-2 text-blue-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path>
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                            </svg>
                            시뮬레이션 환경 설정
                        </h2>
                        <button 
                            className="bg-gray-100 hover:bg-gray-200 text-gray-700 py-1.5 px-3 rounded-lg text-sm font-semibold transition-colors"
                            onClick={() => setIsModalOpen(true)}
                        >
                            산출 근거
                        </button>
                    </div>

                    <InputForm 
                        gpu={gpu}
                        modelSize={modelSize}
                        tokens={tokens}
                        taskComplexity={taskComplexity}
                        employees={employees}
                        concurrencyRatio={concurrencyRatio}
                        onGpuChange={(e) => setGpu(e.target.value)}
                        onModelChange={(e) => setModelSize(e.target.value)}
                        onDocChange={(e) => setTokens(e.target.value)}
                        onTaskChange={(e) => setTaskComplexity(e.target.value)}
                        onConcurrencyChange={(e) => {
                            let val = e.target.value;
                            if (parseInt(val) > 100) val = '100';
                            if (parseInt(val) < 0 || val.includes('-')) val = '0';
                            setConcurrencyRatio(val);
                        }}
                        onEmpChange={(e) => {
                            let val = e.target.value;
                            if (parseInt(val) > 2000) val = '2000';
                            if (parseInt(val) < 0 || val.includes('-')) val = '0';
                            setEmployees(val);
                        }}
                    />
                    </div>

                    {/* Right: Summary Dashboard */}
                    <div className="w-full md:w-2/5 bg-gray-50 p-6 md:p-8 flex flex-col justify-between">
                        <SummaryDashboard 
                            activeUsers={metrics.activeUsers}
                            tokens={metrics.numTokens}
                            maxConcurrent={metrics.maxConcurrent}
                            finalGpuText={metrics.finalGpuText}
                            remainingVram={metrics.remainingVram}
                            totalPrice={metrics.totalPrice}
                            latency={metrics.latencyPerDocument}
                        />
                    </div>
                </div>

                {/* Bottom Section: Specs */}
                <div className="w-full">
                    <SpecTable 
                        employees={metrics.numEmployees}
                        activeUsers={metrics.activeUsers}
                        vramCapacity={metrics.vramCapacity}
                        modelVramCost={metrics.modelVramCost}
                        remainingVram={metrics.remainingVram}
                        kvCachePerUser={metrics.kvCachePerUser}
                        finalGpuText={metrics.finalGpuText}
                        totalPower={metrics.totalPower}
                        bandwidth={metrics.bandwidth}
                        concurrencyRatio={metrics.numConcurrencyRatio}
                        tflops={metrics.tflops}
                        useCase={metrics.useCase}
                        hallucinationRisk={metrics.hallucinationRisk}
                        docVqaScore={metrics.docVqaScore}
                    />
                </div>
            </div>
            
            {isModalOpen && <GuideModal onClose={() => setIsModalOpen(false)} />}
        </div>
    );
}
