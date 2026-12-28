// n name, short footer name, d description, ro roles, f Foundation syllabus, p Practitioner syllabus, pj project
export const TRACKS = [
  {
    n: 'AI Data & Retrieval Engineering',
    short: 'Data & Retrieval',
    d: 'Ingestion, embeddings, vector search and production RAG.',
    ro: ['Data Engineer for AI', 'Vector Database & Retrieval Architect'],
    f: [
      'Automated ETL/ELT ingestion pipelines',
      'Data cleaning, schema validation and PII scrubbing',
      'Recursive and semantic document chunking',
      'Dense embedding generation',
      'Vector indexing algorithms (HNSW, IVF) in Qdrant, Milvus and pgvector',
      'Hybrid retrieval: BM25, dense vectors and metadata filtering',
    ],
    p: [
      'High-throughput streaming ingestion',
      'Index freshness and incremental updates',
      'Retrieval recall vs. p99 latency optimization',
      'Multi-source knowledge graphs',
      'Production RAG context architecture',
    ],
    pj: 'Applied Retrieval Project',
  },
  {
    n: 'Production AI & MLOps Engineering',
    short: 'Production & MLOps',
    d: 'Serving, packaging, tracking and shipping AI services.',
    ro: ['LLMOps / MLOps Engineer', 'Full-Stack AI Application Engineer'],
    f: [
      'Asynchronous FastAPI service design',
      'Token streaming and context-window management',
      'Structured output validation',
      'Docker containerization',
      'Model packaging and inference runtimes (ONNX Runtime, vLLM)',
      'Experiment tracking and model/prompt registries (MLflow)',
    ],
    p: [
      'CI/CD automation for AI services',
      'Latency vs. batch throughput tuning',
      'Live telemetry and request tracing',
      'Token and compute cost visibility',
      'Automated rollback strategies',
    ],
    pj: 'Production AI Service Project',
  },
  {
    n: 'AI Quality, Evaluation & Drift Governance',
    short: 'Quality & Drift',
    d: 'Evaluation harnesses, calibration, guardrails and drift.',
    ro: ['AI Evaluation & Quality Engineer', 'AI Reliability & Monitoring Specialist'],
    f: [
      'Statistical hypothesis testing, confidence intervals and bootstrap resampling',
      'Failure taxonomy design',
      'Golden dataset curation',
      'Deterministic and LLM-as-a-Judge evaluation harnesses (Ragas, DeepEval, Promptfoo)',
      'Probability calibration and regression testing',
    ],
    p: [
      'Production drift monitoring: input data drift, embedding shift, concept drift',
      'Hallucination and safety guardrails',
      'Automated CI/CD evaluation gates',
      'Reliability auditing',
    ],
    pj: 'Evaluation & Drift Governance Project',
  },
]

export const TBD = 'The individual tasks are still to be defined by the club.'
