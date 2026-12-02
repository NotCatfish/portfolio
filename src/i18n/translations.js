export const translations = {
  en: {
    nav: { work: 'Work', about: 'About', contact: 'Contact', resume: 'Resume' },
    hero: {
      name: 'Indraneel Samanta',
      tagline1: 'Architecting ',
      tagline2: 'resilient AI systems',
      tagline3: ' & high-throughput pipelines.',
      desc: 'AI, Machine Learning & Data Systems Engineer. B.Tech student in Artificial Intelligence & Machine Learning (AIML) at DJSCE, Mumbai. Specializing in causal machine learning, sub-millisecond Hybrid RAG architectures, and memory-frugal data pipelines.',
      explore: 'Explore Work',
      downloadResume: 'Download Resume'
    },
    about: {
      title: 'Engineering from <span class="italic text-sakura">first principles</span>.',
      p1: 'I specialize in <span class="text-sakura font-medium">Data Science</span>, <span class="text-sakura font-medium">causal machine learning</span>, and high-performance retrieval architectures. From <span class="text-ink-900 dark:text-snow-100 font-medium">exploratory data analysis (EDA)</span>, statistical inference, and hypothesis testing to <span class="text-ink-900 dark:text-snow-100 font-medium">causal feature engineering</span>, I extract actionable intelligence from complex datasets and build predictive models with <span class="text-sakura font-medium">zero lookahead bias</span>.',
      p2: 'I design systems with strict computational discipline: evaluating performance empirically through <span class="text-ink-900 dark:text-snow-100 font-medium">benchmark logs</span>, modeling A/B testing and financial utility simulations, and slashing memory footprints through <span class="text-sakura font-medium">algorithmic downcasting</span> and <span class="text-ink-900 dark:text-snow-100 font-medium">PostgreSQL buffer streaming</span>. Whether architecting sub-millisecond <span class="text-sakura font-medium">Hybrid RAG</span> engines or low-latency FastAPI microservices, I prioritize deterministic reliability and resource frugality.',
      quoteHighlight: '"First make it exist, then make it right, then make it beautiful."',
      quoteSubtext: 'Every optimization, cache boundary, and decision threshold must be empirically proven, computationally frugal, and mathematically grounded.',
      quote: '"First make it exist, then make it right, then make it beautiful. Every optimization, cache boundary, and decision threshold must be empirically proven, computationally frugal, and mathematically grounded."',
      core: 'Technical Arsenal',
      prog: 'Programming & Core Systems',
      data: 'Data Science & Analytics',
      tools: 'Machine Learning & Generative AI',
      algo: 'MLOps, Cloud & Backend',
      skillCategories: [
        {
          title: 'Data Science & Analytics',
          items: [
            'Exploratory Data Analysis (EDA), Statistical Analysis',
            'Hypothesis & A/B Testing, Financial Utility Simulation',
            'Feature Engineering, Algorithmic Downcasting',
            'Pandas, NumPy, Plotly, Seaborn'
          ]
        },
        {
          title: 'Machine Learning & Generative AI',
          items: [
            'Hybrid RAG (Dense BGE-Small + Sparse BM25 RRF)',
            'Supervised ML (XGBoost, Scikit-Learn), Optuna',
            'FastEmbed (ONNX), Cross-Encoder Reranking',
            'Vector DBs (Qdrant), Multi-Provider LLM Streaming'
          ]
        },
        {
          title: 'Programming & Core Systems',
          items: [
            'Python, SQL (PostgreSQL, SQLite)',
            'C++, C (OOP), TypeScript, DSA',
            'PostgreSQL Buffer Streaming (COPY), CTE Optimization'
          ]
        },
        {
          title: 'MLOps, Cloud & Backend',
          items: [
            'AWS, Docker, CI/CD (GitHub Actions)',
            'FastAPI (Async Microservices), DVC',
            'Pytest (TDD), WebCrypto Vault, IndexedDB, Linux'
          ]
        }
      ]
    },
    projects: {
      title: 'Selected <span class="italic text-sakura">Work</span>.',
      github: 'GitHub ↗',
      live: 'Live ↗',
      items: [
        {
          title: 'StudyML Academic Intelligence & RAG Platform',
          category: 'AI Systems & Hybrid RAG',
          description: 'Hybrid Dense (BGE-Small) + Sparse (BM25 RRF) RAG retrieval engine with Cross-Encoder reranking achieving 100.0% Hit Rate@5 and 1.0000 MRR, multi-tier semantic caching (<1.10 ms), and client-side AES-GCM-256 encrypted LLM streaming.',
          tech: 'FastAPI, Qdrant, React 19, TypeScript, ONNX, PostgreSQL',
          live: 'https://studyml-live.vercel.app/',
          github: 'https://github.com/NotCatfish/StudyML'
        },
        {
          title: 'Spotify Data Engineering & ML Pipeline',
          category: 'Causal ML & High-Throughput ETL',
          description: 'Causal 19-feature skip-prediction ML pipeline (0.858 ROC-AUC, ≥80% precision) with 84.7% numeric downcasting, 9,157x Map-Reduce memory reduction, and financial utility A/B testing.',
          tech: 'AWS, Docker, XGBoost, Optuna, FastAPI, PostgreSQL, DVC',
          github: 'https://github.com/NotCatfish/Spotify-Analytics-Pipeline'
        },
        {
          title: 'Otakufy (Japanese Learning Platform)',
          category: 'Full-Stack NLP & Relational DB',
          description: 'High-performance Japanese learning platform with 14,082 master row ETL reconciliation (100% solvability parity), 74.6x CTE query speedup, Kuroshiro morphological NLP, and IndexedDB SRS.',
          tech: 'Next.js 16, PostgreSQL, Supabase, NLP (Kuroshiro), IndexedDB',
          live: 'https://otakufy.vercel.app/',
          github: 'https://github.com/NotCatfish/Otakufy'
        }
      ]
    },
    contact: {
      subtitle: "What's Next?",
      title: 'Get In <span class="italic text-sakura">Touch</span>.',
      desc: 'I am actively targeting a 2027 tech internship as a Data Scientist or AI Systems Engineer, and am open to engineering opportunities and collaborations. Whether you have a technical question or want to discuss a project, my inbox is always open.',
      formName: 'Name',
      formEmail: 'Email',
      formMessage: 'Message',
      sendBtn: 'Send Message',
      sendingBtn: 'Sending...',
      sentBtn: 'Message Sent!',
      successMsg: 'Thank you! Your message has been sent successfully.',
      errorMsg: 'Something went wrong. Please try again or reach out on LinkedIn.',
      directEmail: 'Direct Email',
      profNet: 'Professional Networks'
    },
    footer: {
      text: 'DESIGNED WITH 禅 (ZEN) IN MIND'
    },
    resume: {
      name: 'Indraneel Samanta',
      contact: [
        { label: 'LinkedIn', href: 'https://linkedin.com/in/indraneel-samanta' },
        { label: 'GitHub', href: 'https://github.com/NotCatfish' },
        { label: 'Portfolio', href: 'https://indraneelsamanta.vercel.app/' }
      ],
      education: {
        title: 'Education',
        items: [
          {
            school: 'Dwarkadas J. Sanghvi College of Engineering (DJSCE)',
            degree: 'Bachelor of Technology in Artificial Intelligence and Machine Learning (AIML)',
            date: '2024 – 2028 (Expected)'
          }
        ],
      },
      skills: {
        title: 'Skills & Competencies',
        items: [
          { category: 'Programming Languages & Core', text: 'Python, C, C++ (OOP), SQL (PostgreSQL, SQLite), TypeScript, Data Structures & Algorithms (DSA)' },
          { category: 'Machine Learning & Generative AI', text: 'Supervised ML (XGBoost, Scikit-Learn), Optuna Hyperparameter Tuning, Hybrid RAG (Dense BGE-Small + Sparse BM25 RRF), Cross-Encoder Reranking, FastEmbed (ONNX), LLM APIs (Gemini 2.5 Flash, Groq Llama 3.3, GPT-4o), Vector DBs (Qdrant)' },
          { category: 'Data Engineering & Analytics', text: 'ETL Pipelines, Feature Engineering, Algorithmic Downcasting, PostgreSQL Buffer Streaming (COPY), CTE Query Optimization, A/B Testing & Financial Utility Simulation, Exploratory Data Analysis (EDA), Pandas, NumPy' },
          { category: 'MLOps, Cloud & Systems', text: 'FastAPI (Async Microservices), Docker, Data Version Control (DVC), Automated CI/CD (GitHub Actions), Pytest (TDD), Git, IndexedDB Local Storage, Supabase, Linux' },
          { category: 'Spoken Languages', text: 'English (Fluent), Japanese (JLPT N1 Preparation), Hindi (Fluent), Bengali (Native)' }
        ]
      },
      projects: {
        title: 'Technical Projects',
        items: [
          {
            name: 'StudyML Academic Intelligence & RAG Platform',
            link: 'https://github.com/NotCatfish/StudyML',
            role: 'FastAPI, Qdrant, React 19, TypeScript',
            tech: 'Tech Stack: FastAPI, Qdrant, FastEmbed (ONNX), PostgreSQL, React 19, TypeScript',
            points: [
              '<strong>Architected a hybrid Dense + Sparse RAG retrieval engine</strong> combining 384-dim BAAI/bge-small-en-v1.5, Qdrant/bm25 RRF, and MiniLM-L-6-v2 Cross-Encoder reranking, achieving <strong>100.0% Hit Rate@5</strong>, <strong>100.0% Context Precision@5</strong>, and <strong>1.0000 MRR</strong> across 192 exam queries (80–93 ms RRF p50).',
              '<strong>Slashed repeat query latency to 0.04 ms (L1) and 1.10 ms (L2)</strong> by layering a thread-safe SHA-256 TTLCache (10,000 keys) over a Qdrant <code>semantic_cache</code> (0.88 cosine threshold across 54 master guides), with FastEmbed ONNX warm RSS optimized <strong>&lt;420 MB</strong>.',
              '<strong>Engineered client-direct multi-provider LLM streaming</strong> (Gemini 2.5 Flash with dynamic thinking budget, Groq Llama 3.3 70B, GPT-4o) with a WebCrypto <strong>AES-GCM-256</strong> client vault (600,000 PBKDF2 iterations) and offline IndexedDB hybrid search (22/22 tests passing).',
              '<strong>Built a header-aware Markdown AST ETL pipeline</strong> transforming <strong>924 MB (1,249 files, 672k words)</strong> into deterministic chunks (380–480 tokens), indexing <strong>8,030 vectors in Qdrant</strong> and populating <strong>7,285 PYQs across 67 subjects</strong> in PostgreSQL.'
            ]
          },
          {
            name: 'Spotify Data Engineering & ML Pipeline',
            link: 'https://github.com/NotCatfish/Spotify-Analytics-Pipeline',
            role: 'Python, XGBoost, Optuna, Docker, AWS',
            tech: 'Tech Stack: Python, XGBoost, Optuna, Docker, AWS, PostgreSQL, FastAPI, DVC',
            points: [
              '<strong>Engineered a 19-feature causal skip-prediction pipeline</strong> achieving <strong>0.858 ROC-AUC</strong> and <strong>&ge;80.0% precision</strong> across 126,800 chronological streams, eliminating temporal leakage via expanding <code>cumsum/cumcount</code> Laplace target encoding (<code>weight=20</code>).',
              '<strong>Optimized dataset memory footprint by 84.7% (277 MB to 42.5 MB)</strong> using algorithmic numeric downcasting, accelerated 340+ genre aggregations by <strong>&gt;316x (&lt;0.05s)</strong> via compiled BLAS dot products, and cut Map-Reduce RAM by <strong>9,157x (1.6 GB to 0.18 MB)</strong>.',
              '<strong>Formulated a Financial Utility A/B Testing Simulator</strong> balancing $0.08/GB CDN savings against $0.05/FP UX penalties, demonstrating a calibrated 0.9234 threshold captures <strong>838 MB of CDN pre-fetch bandwidth</strong> at <strong>79.5% precision</strong> without listener disruption.',
              '<strong>Automated 24/7 serverless shadow evaluation</strong> via GitHub Actions cron (<code>14,47 * * * *</code>), causally replaying 1,385 live API listens across 831 tracks with zero lookahead bias and speeding up bulk exports <strong>281x (15 min to 3.20s)</strong> via PostgreSQL buffer streaming.',
              '<strong>Deployed a Dockerized 7-endpoint FastAPI microservice</strong> delivering <strong>3.48 ms median (4.49 ms P95) CPU inference latency</strong>, backed by 24/24 passing Pytests, automated GitHub Actions CI/CD, and DVC artifact versioning.'
            ]
          },
          {
            name: 'Otakufy Japanese NLP & Relational Platform',
            link: 'https://github.com/NotCatfish/Otakufy',
            role: 'Next.js 16, PostgreSQL, Kuroshiro',
            tech: 'Tech Stack: Next.js 16, PostgreSQL, Kuroshiro, Supabase, IndexedDB',
            points: [
              '<strong>Built an automated JSON-to-PostgreSQL ETL and reconciliation pipeline</strong> auditing 14,249 raw records down to 14,082 master rows (15,261 playable instances), repairing 1,500+ data-quality defects to guarantee <strong>100.0% solvability parity</strong> with 0 SQL/JSON mismatches.',
              '<strong>Accelerated random quiz query execution by 74.6x</strong> across 14,082 curriculum records by replacing multi-second SQL <code>ORDER BY random()</code> full-table scans with <strong>indexed CTE slice queries</strong>.',
              '<strong>Integrated a Japanese morphological NLP pipeline</strong> using Kuroshiro and 12 Kuromoji MeCab/IPADIC dictionaries (~18.8 MB) with furigana hint masking, and engineered an adaptive <strong>Spaced Repetition System (SRS)</strong> mastery state machine backed by LocalForage IndexedDB (v14).'
            ]
          }
        ]
      },
      experience: {
        title: 'Co-Curricular Activities',
        items: [
          {
            role: 'Logistics & Operations Co-committee',
            company: 'Google Developer Student Club (GDSC) DJSCE',
            date: 'Oct 2025 – Present',
            points: [
              '<strong>Led a 5-member operations team managing technical infrastructure and logistics</strong> for collegiate hackathons supporting <strong>350+ attendees</strong>, and coordinated corporate communications to secure industry sponsorships.'
            ]
          }
        ]
      },
      certifications: {
        title: 'Certifications',
        items: [
          {
            name: 'Flutter and Dart: Developing iOS, Android, and Mobile Apps',
            date: 'Sep 2026',
            issuer: 'IBM | Authorized by IBM & offered through Coursera | Credential ID: DK3SDNDUQHAR',
            link: 'https://coursera.org/verify/DK3SDNDUQHAR'
          },
          {
            name: 'Artificial Intelligence Training',
            date: 'Oct 2025',
            issuer: 'Acmegrade (Rendezvous IIT Delhi) | Credential ID: AGC25090066'
          }
        ]
      }
    }
  },
  jp: {
    nav: { work: '実績', about: '自己紹介', contact: '連絡先', resume: '履歴書' },
    hero: {
      name: 'サマンタ・インドラニール',
      tagline1: '数理的厳密さと',
      tagline2: '高スループット',
      tagline3: 'なAIシステムを設計する。',
      desc: 'AI・機械学習・データシステムエンジニア。ムンバイのDJSCEにて人工知能・機械学習（AIML）のB.Tech学生。因果機械学習、サブミリ秒ハイブリッドRAG、メモリ効率の高いデータパイプラインを専門とします。',
      explore: '実績を見る',
      downloadResume: '履歴書をダウンロード'
    },
    about: {
      title: '第一原理に基づく<span class="text-sakura">エンジニアリング</span>。',
      p1: '<span class="text-sakura font-medium">データサイエンス</span>、<span class="text-sakura font-medium">因果機械学習</span>、そして高性能な情報検索アーキテクチャを専門としています。<span class="text-ink-900 dark:text-snow-100 font-medium">探索的データ分析（EDA）</span>、統計的推論、仮説検定から<span class="text-ink-900 dark:text-snow-100 font-medium">因果特徴量エンジニアリング</span>まで、複雑なデータセットから実用的なインサイトを抽出し、<span class="text-sakura font-medium">ルックアヘッドバイアスを排除した</span>予測モデルを構築します。',
      p2: '厳格な計算規律をもってシステムを設計します。<span class="text-ink-900 dark:text-snow-100 font-medium">ベンチマークログ</span>による実証的検証、A/Bテストや財務効用シミュレーションの数理モデル化、そして<span class="text-sakura font-medium">アルゴリズム的ダウンキャスト</span>と<span class="text-ink-900 dark:text-snow-100 font-medium">PostgreSQLバッファストリーミング</span>による徹底的なメモリ圧縮を実施。<span class="text-sakura font-medium">サブミリ秒ハイブリッドRAG</span>から低レイテンシFastAPIマイクロサービスまで、決定論的な信頼性と省リソース性を両立させます。',
      quoteHighlight: '「まず存在させ、次に正しくし、最後に美しくする。」',
      quoteSubtext: 'すべての最適化、キャッシュ境界、決定閾値は、実験データによって裏付けられ、計算効率が高く、論理的に正当化されなければならない。',
      quote: '「まず存在させ、次に正しくし、最後に美しくする。すべての最適化、キャッシュ境界、決定閾値は、実験データによって裏付けられ、計算効率が高く、論理的に正当化されなければならない。」',
      core: '技術スタック・基盤',
      prog: 'プログラミング言語・基盤システム',
      data: 'データサイエンス・分析',
      tools: '機械学習・生成AI',
      algo: 'MLOps・クラウド・バックエンド',
      skillCategories: [
        {
          title: 'データサイエンス・分析',
          items: [
            '探索的データ分析 (EDA), 統計分析',
            '仮説検定・A/Bテスト, 財務効用シミュレーション',
            '特徴量エンジニアリング, アルゴリズム的ダウンキャスト',
            'Pandas, NumPy, Plotly, Seaborn'
          ]
        },
        {
          title: '機械学習・生成AI',
          items: [
            'ハイブリッドRAG (Dense BGE-Small + Sparse BM25 RRF)',
            '教師あり学習 (XGBoost, Scikit-Learn), Optuna',
            'FastEmbed (ONNX), Cross-Encoderリランキング',
            'ベクトルDB (Qdrant), マルチプロバイダーLLMストリーミング'
          ]
        },
        {
          title: 'プログラミング言語・基盤システム',
          items: [
            'Python, SQL (PostgreSQL, SQLite)',
            'C++, C (OOP), TypeScript, DSA',
            'PostgreSQLバッファストリーミング (COPY), CTEクエリ最適化'
          ]
        },
        {
          title: 'MLOps・クラウド・バックエンド',
          items: [
            'AWS, Docker, CI/CD (GitHub Actions)',
            'FastAPI (非同期マイクロサービス), DVC',
            'Pytest (TDD), WebCrypto暗号化, IndexedDB, Linux'
          ]
        }
      ]
    },
    projects: {
      title: '厳選された<span class="text-sakura">実績</span>。',
      github: 'GitHub ↗',
      live: 'ライブ ↗',
      items: [
        {
          title: 'StudyML 学術インテリジェンス・RAGプラットフォーム',
          category: 'AIシステム & ハイブリッドRAG',
          description: 'Dense (BGE-Small) + Sparse (BM25 RRF) ハイブリッド検索とCross-Encoderリランキングを統合し、Hit Rate@5 100%、MRR 1.0000、サブミリ秒セマンティックキャッシュ、AES-GCM-256暗号化LLMストリーミングを実現。',
          tech: 'FastAPI, Qdrant, React 19, TypeScript, ONNX, PostgreSQL',
          live: 'https://studyml-live.vercel.app/',
          github: 'https://github.com/NotCatfish/StudyML'
        },
        {
          title: 'Spotify データエンジニアリング・MLパイプライン',
          category: '因果機械学習 & 高スループットETL',
          description: '19特徴量の因果スキップ予測モデル（0.858 ROC-AUC、適合率80%以上）。84.7%の数値ダウンキャスト、9,157倍のMap-Reduceメモリ削減、財務効用A/Bテストを実装。',
          tech: 'AWS, Docker, XGBoost, Optuna, FastAPI, PostgreSQL, DVC',
          github: 'https://github.com/NotCatfish/Spotify-Analytics-Pipeline'
        },
        {
          title: 'Otakufy (日本語学習プラットフォーム)',
          category: 'フルスタックNLP & リレーショナルDB',
          description: '14,082行のETL照合（整合性100%）、CTEクエリによる74.6倍高速化、Kuroshiro形態素解析、IndexedDB間隔反復学習（SRS）を搭載した日本語学習プラットフォーム。',
          tech: 'Next.js 16, PostgreSQL, Supabase, NLP (Kuroshiro), IndexedDB',
          live: 'https://otakufy.vercel.app/',
          github: 'https://github.com/NotCatfish/Otakufy'
        }
      ]
    },
    contact: {
      subtitle: '次は何ですか？',
      title: 'お<span class="text-sakura">問い合わせ</span>',
      desc: '2027年のデータサイエンティスト／AIシステムエンジニアのインターンシップを目指しており、技術的な機会やコラボレーションを歓迎しています。ご質問やプロジェクトのご相談など、お気軽にご連絡ください。',
      formName: 'お名前',
      formEmail: 'メールアドレス',
      formMessage: 'メッセージ',
      sendBtn: 'メッセージを送信',
      sendingBtn: '送信中...',
      sentBtn: '送信完了！',
      successMsg: 'ありがとうございます！メッセージが正常に送信されました。',
      errorMsg: 'エラーが発生しました。もう一度お試しいただくか、LinkedInにてご連絡ください。',
      directEmail: '直接メール',
      profNet: 'プロフェッショナルネットワーク'
    },
    footer: {
      text: '禅（ZEN）の心でデザインされました'
    },
    resume: {
      name: 'インドラニール・サマンタ',
      contact: [
        { label: 'LinkedIn', href: 'https://linkedin.com/in/indraneel-samanta' },
        { label: 'GitHub', href: 'https://github.com/NotCatfish' },
        { label: 'ポートフォリオ', href: 'https://indraneelsamanta.vercel.app/' }
      ],
      education: {
        title: '学歴',
        items: [
          {
            school: 'Dwarkadas J. Sanghvi 工科大学 (DJSCE)',
            degree: '人工知能・機械学習（AIML）学士課程',
            date: '2024 -- 2028 (卒業予定)'
          }
        ],
      },
      skills: {
        title: 'スキル・技術スタック',
        items: [
          { category: 'プログラミング言語・基盤', text: 'Python, C, C++ (OOP), SQL (PostgreSQL, SQLite), TypeScript, データ構造・アルゴリズム (DSA)' },
          { category: '機械学習・生成AI', text: '教師あり学習 (XGBoost, Scikit-Learn), Optuna (ハイパーパラメータ最適化), ハイブリッドRAG (Dense BGE-Small + Sparse BM25 RRF), Cross-Encoderリランキング, FastEmbed (ONNX), LLM API (Gemini 2.5 Flash, Groq Llama 3.3, GPT-4o), ベクトルDB (Qdrant)' },
          { category: 'データエンジニアリング・分析', text: 'ETLパイプライン, 特徴量エンジニアリング, アルゴリズム的ダウンキャスト, PostgreSQLバッファストリーミング (COPY), CTEクエリ最適化, A/Bテスト・財務効用シミュレーション, 探索的データ分析 (EDA), Pandas, NumPy' },
          { category: 'MLOps・クラウド・システム', text: 'FastAPI (非同期マイクロサービス), Docker, Data Version Control (DVC), 自動CI/CD (GitHub Actions), Pytest (TDD), Git, IndexedDBローカルストレージ, Supabase, Linux' },
          { category: '使用言語', text: '英語（流暢）, 日本語（JLPT N1準備中）, ヒンディー語（流暢）, ベンガル語（ネイティブ）' }
        ]
      },
      projects: {
        title: 'テクニカルプロジェクト',
        items: [
          {
            name: 'StudyML 学術インテリジェンス・RAGプラットフォーム',
            link: 'https://github.com/NotCatfish/StudyML',
            role: 'FastAPI, Qdrant, React 19, TypeScript',
            tech: '技術スタック: FastAPI, Qdrant, FastEmbed (ONNX), PostgreSQL, React 19, TypeScript',
            points: [
              '<strong>Dense + Sparse ハイブリッドRAG検索エンジンを設計</strong>：384次元のBAAI/bge-small-en-v1.5、Qdrant/bm25 RRF、MiniLM-L-6-v2 Cross-Encoderリランキングを統合し、192件の試験クエリ全体で<strong>Hit Rate@5 100.0%</strong>、<strong>Context Precision@5 100.0%</strong>、<strong>MRR 1.0000</strong>を達成（RRF p50: 80–93 ms）。',
              'スレッドセーフなSHA-256 TTLCache（10,000キー）とQdrant <code>semantic_cache</code>（54件のマスターガイド全体でコサイン類似度0.88閾値）を階層化し、<strong>再検索レイテンシを0.04 ms (L1) および1.10 ms (L2) に短縮</strong>。FastEmbed ONNXのウォームRSSを<strong>420 MB未満</strong>に最適化。',
              '<strong>クライアント直接のマルチプロバイダーLLMストリーミングを構築</strong>（動的思考バジェット付きGemini 2.5 Flash、Groq Llama 3.3 70B、GPT-4o）。WebCrypto <strong>AES-GCM-256</strong> クライアントボールト（PBKDF2 600,000回反復）とオフラインIndexedDBハイブリッド検索を実装（22/22テスト合格）。',
              '<strong>Markdown AST ETLパイプラインを構築</strong>：924 MB（1,249ファイル、672,890語）を決定論的チャンク（380–480トークン）に変換し、Qdrantに<strong>8,030個のベクトルをインデックス化</strong>、PostgreSQLに<strong>67教科7,285問の過去問</strong>を格納。'
            ]
          },
          {
            name: 'Spotify データエンジニアリング・MLパイプライン',
            link: 'https://github.com/NotCatfish/Spotify-Analytics-Pipeline',
            role: 'Python, XGBoost, Optuna, Docker, AWS',
            tech: '技術スタック: Python, XGBoost, Optuna, Docker, AWS, PostgreSQL, FastAPI, DVC',
            points: [
              '<strong>19特徴量の因果スキップ予測パイプラインを構築</strong>：時系列展開 <code>cumsum/cumcount</code> Laplaceターゲットエンコーディング（<code>weight=20</code>）により時間的リークを排除し、126,800件の時系列ストリーム全体で<strong>0.858 ROC-AUC</strong>および<strong>適合率80.0%以上</strong>を達成。',
              'アルゴリズム的数値ダウンキャストにより<strong>データセットメモリフットプリントを84.7%削減（277 MBから42.5 MB）</strong>し、コンパイル済みBLASドット積で340以上のジャンル集計を<strong>316倍以上高速化（0.05秒未満）</strong>、時系列Map-ReduceのRAMを<strong>9,157分の1（1.6 GBから0.18 MB）に削減</strong>。',
              '<strong>財務効用A/Bテストシミュレーターを構築</strong>：CDN削減額（$0.08/GB）とユーザー体験損失（$0.05/誤検知）を数理モデル化し、最適化された0.9234閾値によりリスナー体験を損なうことなく<strong>適合率79.5%で838 MBのCDN先読み帯域幅を削減</strong>。',
              'GitHub Actions cron（<code>14,47 * * * *</code>）により<strong>24時間365日のサーバーレスシャドウ評価を自動化</strong>：ルックアヘッドバイアスなしで831曲・1,385件のライブAPI再生を因果再生し、PostgreSQLバッファストリーミングで一括エクスポートを<strong>281倍（15分から3.20秒）に高速化</strong>。',
              'Dockerでコンテナ化した<strong>7エンドポイントのFastAPIマイクロサービスを展開</strong>し、<strong>3.48 msの中央値（4.49 ms P95）CPU推論レイテンシ</strong>を達成。24/24項目のPytest、GitHub Actions CI/CD、DVCアーティファクト管理で品質を担保。'
            ]
          },
          {
            name: 'Otakufy 日本語NLP・リレーショナルプラットフォーム',
            link: 'https://github.com/NotCatfish/Otakufy',
            role: 'Next.js 16, PostgreSQL, Kuroshiro',
            tech: '技術スタック: Next.js 16, PostgreSQL, Kuroshiro, Supabase, IndexedDB',
            points: [
              '<strong>自動JSON-to-PostgreSQL ETL・照合パイプラインを構築</strong>：14,249件の生レコードを14,082件のマスター行（15,261件のプレイ可能問題）に監査し、1,500件以上のデータ品質不備を修正してSQL/JSON不一致0件の<strong>100.0%解答可能整合性</strong>を達成。',
              '低速なSQLの <code>ORDER BY random()</code> テーブルスキャンを<strong>インデックス付きCTEスライスクエリ</strong>に置換し、14,082件のカリキュラム全体で<strong>ランダムクイズ取得を74.6倍高速化</strong>。',
              'Kuroshiroと12のKuromoji MeCab/IPADIC辞書（~18.8 MB）を用いて試験時ヒントマスク付き<strong>日本語形態素解析NLPパイプラインを統合</strong>し、LocalForage IndexedDB (v14) を基盤とする適応型<strong>間隔反復システム (SRS)</strong> ステートマシンを設計。'
            ]
          }
        ]
      },
      experience: {
        title: '課外活動',
        items: [
          {
            role: 'ロジスティクス・運営共同委員',
            company: 'Google Developer Student Club (GDSC) DJSCE',
            date: '2025年10月 -- 現在',
            points: [
              '<strong>5名の運営チームを率いて技術インフラとロジスティクスを統括</strong>し、350名以上の参加者を支える大学ハッカソンの会場手配・ライブ運営を調整。企業渉外を通じて協賛獲得と学内展開を推進。'
            ]
          }
        ]
      },
      certifications: {
        title: '資格・修了証',
        items: [
          {
            name: 'Flutter and Dart: Developing iOS, Android, and Mobile Apps',
            date: '2026年9月',
            issuer: 'IBM（Coursera提供） | 認証ID: DK3SDNDUQHAR',
            link: 'https://coursera.org/verify/DK3SDNDUQHAR'
          },
          {
            name: '人工知能（AI）トレーニング',
            date: '2025年10月',
            issuer: 'Acmegrade (Rendezvous IIT Delhi) | 認証ID: AGC25090066'
          }
        ]
      }
    }
  }
};
