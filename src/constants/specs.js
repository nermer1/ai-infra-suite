export const GPU_SPECS = {
  "3090": { 
    id: "3090", 
    name: "RTX 3090 (24GB)", 
    vram: 24, 
    multiplier: 1.0, 
    bandwidth: 936, // GB/s
    tdp: 350,       // Watts
    price: 2500000, // KRW
    tflops: 35
  },
  "4090": { 
    id: "4090", 
    name: "RTX 4090 (24GB)", 
    vram: 24, 
    multiplier: 1.5,
    bandwidth: 1008, // GB/s
    tdp: 450,        // Watts
    price: 3500000,  // KRW
    tflops: 82
  },
  "5090": { 
    id: "5090", 
    name: "RTX 5090 (32GB)", 
    vram: 32, 
    multiplier: 2.2, // 4090 대비 약 1.5배 상승 가정
    bandwidth: 1792, // GB/s (GDDR7)
    tdp: 600,        // Watts
    price: 4500000,  // KRW
    tflops: 130
  },
  "RTX6000Ada": {
    id: "RTX6000Ada",
    name: "RTX 6000 Ada (48GB)",
    vram: 48,
    multiplier: 1.8,
    bandwidth: 960,  // GB/s
    tdp: 300,        // Watts
    price: 10000000, // KRW
    tflops: 91
  },
  "L40S": {
    id: "L40S",
    name: "L40S (48GB)",
    vram: 48,
    multiplier: 2.5,
    bandwidth: 864,  // GB/s
    tdp: 350,        // Watts
    price: 13000000, // KRW
    tflops: 183
  },
  "A100": { 
    id: "A100", 
    name: "A100 (80GB)", 
    vram: 80, 
    multiplier: 2.0,
    bandwidth: 1935, // GB/s
    tdp: 400,        // Watts
    price: 15000000, // KRW
    tflops: 312
  },
  "H100": { 
    id: "H100", 
    name: "H100 (80GB)", 
    vram: 80, 
    multiplier: 4.0, // A100 대비 압도적인 추론 성능
    bandwidth: 3350, // GB/s
    tdp: 700,        // Watts (SXM 기준)
    price: 40000000, // KRW
    tflops: 989
  },
};

export const MODEL_SPECS = {
  "Qwen2_VL_7B": { 
    id: "Qwen2_VL_7B", name: "Qwen2-VL 7B (INT4 양자화, ~8GB VRAM)", vramCost: 8, params: 7,
    layers: 28, hiddenSize: 3584, attentionHeads: 28, kvHeads: 4,
    useCase: "개인용 영수증, 단순 신분증, 택배 송장 처리",
    hallucinationRisk: "🔴 높음 (복잡한 표에서 줄 밀림 위험)",
    docVqaScore: "82.0점 (일반인 수준)"
  },
  "Pixtral_12B": { 
    id: "Pixtral_12B", name: "Pixtral 12B (INT8 양자화, ~14GB VRAM)", vramCost: 14, params: 12,
    layers: 40, hiddenSize: 5120, attentionHeads: 32, kvHeads: 8,
    useCase: "사내 일반 결재 문서, 정형화된 인보이스 처리",
    hallucinationRisk: "🟡 보통 (다국어 혼재 문서에서 오답 주의)",
    docVqaScore: "85.2점 (우수)"
  },
  "LLaVA_1_5_13B": { 
    id: "LLaVA_1_5_13B", name: "LLaVA-1.5 13B (INT8 양자화, ~15GB VRAM)", vramCost: 15, params: 13,
    layers: 40, hiddenSize: 5120, attentionHeads: 40, kvHeads: 40,
    useCase: "영어 위주의 일반 PDF 문서, 학술 논문 텍스트화",
    hallucinationRisk: "🟡 보통 (삐뚤어진 문서나 한국어에서 약점)",
    docVqaScore: "85.5점 (우수)"
  },
  "Qwen2_VL_72B": { 
    id: "Qwen2_VL_72B", name: "Qwen2-VL 72B (INT4 양자화, ~40GB VRAM)", vramCost: 40, params: 72,
    layers: 80, hiddenSize: 8192, attentionHeads: 64, kvHeads: 8,
    useCase: "복잡한 재무제표, 의료 진단서, 법률 계약서 분석",
    hallucinationRisk: "🟢 매우 낮음 (회계/법무 도입 가능 수준)",
    docVqaScore: "94.5점 (거의 완벽, 최상급 성능)"
  },
};

export const DOC_SPECS = {
  "img_1500": { id: "img_1500", name: "영수증/신분증 원본 이미지 1장 (~1,500 토큰)", tokens: 1500 },
  "img_3000": { id: "img_3000", name: "A4 문서 스캔본 1장 (~3,000 토큰)", tokens: 3000 },
  "img_30000": { id: "img_30000", name: "고해상도 PDF 10장 통째로 (~30,000 토큰)", tokens: 30000 },
};

export const TASK_SPECS = {
  "simple": { 
    id: "simple", 
    name: "단순 정보 추출 (가벼운 추론, 출력 200자)", 
    outputTokens: 200, 
    visionOverhead: 1.2 
  },
  "normal": { 
    id: "normal", 
    name: "일반 문서 분석 (보통 추론, 출력 600자)", 
    outputTokens: 600, 
    visionOverhead: 1.5 
  },
  "complex": { 
    id: "complex", 
    name: "복잡한 표/문맥 심층 추론 (무거운 연산, 출력 1500자)", 
    outputTokens: 1500, 
    visionOverhead: 2.5 
  },
};
