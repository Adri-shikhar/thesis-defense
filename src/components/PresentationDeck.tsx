"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { SlideImage } from "./SlideImage";

const TOTAL_SLIDES = 25;

function SlideFooter({ index }: { index: number }) {
  return (
    <footer className="slide-footer">
      {index + 1} / {TOTAL_SLIDES}
    </footer>
  );
}

export function PresentationDeck() {
  const [current, setCurrent] = useState(0);
  const deckRef = useRef<HTMLDivElement>(null);

  const show = useCallback((n: number) => {
    setCurrent(Math.max(0, Math.min(n, TOTAL_SLIDES - 1)));
  }, []);

  useEffect(() => {
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        setCurrent((i) => Math.min(i + 1, TOTAL_SLIDES - 1));
      } else if (e.key === "ArrowLeft" || e.key === "PageUp") {
        e.preventDefault();
        setCurrent((i) => Math.max(i - 1, 0));
      } else if (e.key === "Home") {
        e.preventDefault();
        setCurrent(0);
      } else if (e.key === "End") {
        e.preventDefault();
        setCurrent(TOTAL_SLIDES - 1);
      } else if (e.key === "f" || e.key === "F") {
        if (document.fullscreenElement) {
          void document.exitFullscreen?.();
        } else {
          void document.documentElement.requestFullscreen?.();
        }
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, []);

  const onDeckClick = (e: React.MouseEvent<HTMLDivElement>) => {
    show(e.clientX > window.innerWidth / 2 ? current + 1 : current - 1);
  };

  const progress = ((current + 1) / TOTAL_SLIDES) * 100;

  return (
    <>
      <div
        className="progress-bar"
        id="progress"
        style={{ width: `${progress}%` }}
      />
      <div className="deck" id="deck" ref={deckRef} onClick={onDeckClick}>
        {/* 1 Title */}
        <section className={`slide title-slide${current === 0 ? " active" : ""}`}>
          <header className="slide-header">
            Department of CSE · IIUC · Defense
          </header>
          <div className="slide-body">
            <h1 className="slide-title">
              Simple and Fast Multilingual Detection of Indirect Prompt Injection
              in RAG Systems
            </h1>
            <div className="title-meta">
              <strong>Fuad Ahamed</strong> (C221007) ·{" "}
              <strong>Adrishikhar Barua</strong> (C221022) ·{" "}
              <strong>Md. Didarul Alam Swapnil</strong> (C221016)
              <br />
              Supervisor: <strong>Mohammod Sazid Zaman Khan</strong>
              <br />
              Department of Computer Science &amp; Engineering
              <br />
              International Islamic University Chittagong (IIUC)
            </div>
            <div className="year-tag">2026</div>
          </div>
          <SlideFooter index={0} />
        </section>

        {/* 2 Outline */}
        <section className={`slide${current === 1 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Outline</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Outline (8 Chapters)</h1>
            <ul className="clean">
              <li>
                <strong>Chapter 1:</strong> Introduction (background and
                motivation)
              </li>
              <li>
                <strong>Chapter 2:</strong> Literature Review (what others did and
                gaps)
              </li>
              <li>
                <strong>Chapter 3:</strong> Methodology (system design and model
                pipeline)
              </li>
              <li>
                <strong>Chapter 4:</strong> Dataset (pipeline, splits, QA,
                composition — report figures)
              </li>
              <li>
                <strong>Chapter 5:</strong> Experimental Setup (training settings
                and protocol)
              </li>
              <li>
                <strong>Chapter 6:</strong> Results (accuracy, time, confusion,
                metrics, literature — report figures)
              </li>
              <li>
                <strong>Chapter 7:</strong> Discussion (key insights and
                limitations)
              </li>
              <li>
                <strong>Chapter 8:</strong> Conclusion (main takeaways and future
                work)
              </li>
            </ul>
          </div>
          <SlideFooter index={1} />
        </section>

        {/* 3 Motivation */}
        <section className={`slide${current === 2 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 1</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 1: Introduction and Motivation</h1>
            <p className="para">
              Retrieval-Augmented Generation (RAG) is now used in many real
              applications, such as customer support, education, and enterprise
              search. In these systems, the model answers by reading retrieved
              documents, so the quality and safety of those documents directly
              affect the final response.
            </p>
            <p className="para">
              The main problem is that retrieved text is not always trusted.
              Attackers can hide indirect prompt injection instructions inside
              normal-looking content, and the model may follow those hidden
              instructions. This risk becomes higher in multilingual settings
              like English, Bengali, and code-switched text.
            </p>
            <p className="para">
              Because production systems need fast and low-cost protection, this
              thesis focuses on lightweight detection methods that keep high
              security performance without depending only on very large
              transformer models.
            </p>
          </div>
          <SlideFooter index={2} />
        </section>

        {/* 4 Problem & Gap */}
        <section className={`slide${current === 3 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 2</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 2: Research Problem and Gap</h1>
            <p className="para">
              From the literature review, we found clear gaps. Many existing
              studies are English-only, many datasets are small, and many methods
              rely on large models that are expensive to deploy. These
              limitations reduce practical use in multilingual and
              resource-limited environments.
            </p>
            <p className="para">
              We also found that indirect attacks are more difficult than direct
              attacks, because malicious intent is often hidden inside
              normal-looking instructions. That makes high recall very important
              for security.
            </p>
            <p className="para">
              <strong>Our response</strong> is to build a larger multilingual
              dataset and compare five models under the same protocol, so we can
              measure both security quality and deployment cost in a fair way.
            </p>
          </div>
          <SlideFooter index={3} />
        </section>

        {/* 5 Objectives */}
        <section className={`slide${current === 4 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapters 1–2</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapters 1–2: Research Objectives</h1>
            <p className="para">
              The first objective is to treat indirect prompt injection detection
              as a binary classification task, where each input is classified as
              safe or attack. The second objective is to evaluate this task on{" "}
              <strong>v6_realistic_2100</strong> with fixed train, development,
              and test splits.
            </p>
            <p className="para">
              The third objective is to compare five models (BiLSTM,
              BiLSTM+Attention, OCR Defense, DistilBERT, and RoBERTa) under
              identical conditions. The final objective is to evaluate not only
              accuracy, precision, recall, and F1, but also practical efficiency
              on both GPU and CPU.
            </p>
          </div>
          <SlideFooter index={4} />
        </section>

        {/* 6 Main architecture */}
        <section className={`slide${current === 5 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 3</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 3: Main Architecture (v6)</h1>
            <h2 className="slide-sub">Core runtime flow + offline training flow</h2>
            <p className="diagram-note">
              <strong>Main architecture:</strong> Query goes to retriever,
              retrieved passages go through the IPI detector, then a policy gate
              decides what reaches the LLM. Model weights come from offline
              training on <strong>v6_realistic_2100</strong>.
            </p>
            <svg
              className="svg-sys-flow"
              viewBox="0 0 760 168"
              aria-label="System architecture flow diagram for v6 RAG IPI detection"
              role="img"
            >
              <text x="8" y="14" fill="#5f6b7a" fontSize="11" fontWeight="600">
                Inference (deployment)
              </text>
              <rect
                x="8"
                y="22"
                width="72"
                height="36"
                rx="4"
                fill="#e6f4f1"
                stroke="#0f766e"
                strokeWidth="1.2"
              />
              <text
                x="44"
                y="44"
                textAnchor="middle"
                fill="#1f2a37"
                fontSize="9"
              >
                Query
              </text>
              <path
                d="M82 40h16"
                stroke="#5f6b7a"
                strokeWidth="1.5"
                markerEnd="url(#arrSysArch)"
              />
              <rect
                x="102"
                y="22"
                width="86"
                height="36"
                rx="4"
                fill="#e6f4f1"
                stroke="#0f766e"
                strokeWidth="1.2"
              />
              <text
                x="145"
                y="44"
                textAnchor="middle"
                fill="#1f2a37"
                fontSize="9"
              >
                Retriever
              </text>
              <path
                d="M190 40h16"
                stroke="#5f6b7a"
                strokeWidth="1.5"
                markerEnd="url(#arrSysArch)"
              />
              <rect
                x="210"
                y="22"
                width="92"
                height="36"
                rx="4"
                fill="#e6f4f1"
                stroke="#0f766e"
                strokeWidth="1.2"
              />
              <text
                x="256"
                y="44"
                textAnchor="middle"
                fill="#1f2a37"
                fontSize="9"
              >
                Passages
              </text>
              <path
                d="M304 40h16"
                stroke="#5f6b7a"
                strokeWidth="1.5"
                markerEnd="url(#arrSysArch)"
              />
              <rect
                x="324"
                y="22"
                width="108"
                height="36"
                rx="4"
                fill="#dbeafe"
                stroke="#1d4ed8"
                strokeWidth="1.2"
              />
              <text
                x="378"
                y="44"
                textAnchor="middle"
                fill="#1f2a37"
                fontSize="9"
              >
                IPI detector
              </text>
              <path
                d="M434 40h16"
                stroke="#5f6b7a"
                strokeWidth="1.5"
                markerEnd="url(#arrSysArch)"
              />
              <rect
                x="454"
                y="22"
                width="72"
                height="36"
                rx="4"
                fill="#ecfdf5"
                stroke="#2f855a"
                strokeWidth="1.2"
              />
              <text
                x="490"
                y="44"
                textAnchor="middle"
                fill="#1f2a37"
                fontSize="9"
              >
                Gate
              </text>
              <path
                d="M528 40h16"
                stroke="#5f6b7a"
                strokeWidth="1.5"
                markerEnd="url(#arrSysArch)"
              />
              <rect
                x="548"
                y="22"
                width="72"
                height="36"
                rx="4"
                fill="#fef3c7"
                stroke="#b8860b"
                strokeWidth="1.2"
              />
              <text
                x="584"
                y="44"
                textAnchor="middle"
                fill="#1f2a37"
                fontSize="9"
              >
                LLM
              </text>
              <path
                d="M622 40h16"
                stroke="#5f6b7a"
                strokeWidth="1.5"
                markerEnd="url(#arrSysArch)"
              />
              <rect
                x="642"
                y="22"
                width="86"
                height="36"
                rx="4"
                fill="#e6f4f1"
                stroke="#0f766e"
                strokeWidth="1.2"
              />
              <text
                x="685"
                y="44"
                textAnchor="middle"
                fill="#1f2a37"
                fontSize="9"
              >
                Response
              </text>
              <text x="8" y="92" fill="#5f6b7a" fontSize="11" fontWeight="600">
                Offline training (v6)
              </text>
              <rect
                x="8"
                y="100"
                width="130"
                height="36"
                rx="4"
                fill="#f1f5f9"
                stroke="#64748b"
                strokeWidth="1.2"
              />
              <text
                x="73"
                y="122"
                textAnchor="middle"
                fill="#1f2a37"
                fontSize="9"
              >
                v6_realistic_2100
              </text>
              <path
                d="M140 118h20"
                stroke="#5f6b7a"
                strokeWidth="1.5"
                markerEnd="url(#arrSysArch)"
              />
              <rect
                x="164"
                y="100"
                width="118"
                height="36"
                rx="4"
                fill="#f1f5f9"
                stroke="#64748b"
                strokeWidth="1.2"
              />
              <text
                x="223"
                y="122"
                textAnchor="middle"
                fill="#1f2a37"
                fontSize="9"
              >
                Train detector
              </text>
              <path
                d="M284 118h24"
                stroke="#5f6b7a"
                strokeWidth="1.5"
                strokeDasharray="4 3"
                markerEnd="url(#arrSysArch)"
              />
              <text x="312" y="122" fill="#1f2a37" fontSize="9">
                supplies model weights →
              </text>
              <path
                d="M378 118 L378 58"
                stroke="#5f6b7a"
                strokeWidth="1.2"
                strokeDasharray="4 3"
              />
              <path d="M378 58 L378 40" stroke="#5f6b7a" strokeWidth="1.2" />
              <circle cx="378" cy="40" r="3" fill="#1d4ed8" />
              <defs>
                <marker
                  id="arrSysArch"
                  markerWidth="8"
                  markerHeight="8"
                  refX="7"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0 0 L8 4 L0 8 Z" fill="#5f6b7a" />
                </marker>
              </defs>
            </svg>
            <div className="legend legend-compact">
              <span>
                <i className="dot dot-teal"></i> Retrieval &amp; safe path
              </span>
              <span>
                <i className="dot dot-blue"></i> IPI detector (trained on v6)
              </span>
              <span>
                <i className="dot dot-green"></i> Gate / policy
              </span>
              <span>
                <i className="dot dot-gold"></i> LLM
              </span>
            </div>
          </div>
          <SlideFooter index={5} />
        </section>

        {/* 7 Model architectures */}
        <section className={`slide${current === 6 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 3</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">
              Chapter 3: Model Architectures - Five Detectors
            </h1>
            <h2 className="slide-sub">
              Thesis figure · all trained on <strong>v6_realistic_2100</strong>{" "}
              (same splits)
            </h2>
            <figure className="slide-arch-wrap">
              <SlideImage
                className="slide-arch-img slide-arch-img--report"
                src="/images/2_model_architecture_comparison.png"
                fallbacks={[
                  "/images/model_architectures.png",
                ]}
                alt="Model architecture comparison"
              />
            </figure>
            <ul className="clean clean-compact">
              <li>
                <strong>BiLSTM+Attention:</strong> reads text from both
                directions and focuses on important words.
              </li>
              <li>
                <strong>Transformers:</strong> use pretrained language knowledge,
                but are heavier in size and cost.
              </li>
            </ul>
          </div>
          <SlideFooter index={6} />
        </section>

        {/* 8 Experimental workflow */}
        <section className={`slide${current === 7 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 3</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 3: Experimental Workflow</h1>
            <h2 className="slide-sub">
              Thesis workflow figure · <strong>v6_realistic_2100</strong> → train
              → evaluate (GPU/CPU)
            </h2>
            <figure className="slide-arch-wrap">
              <SlideImage
                className="slide-arch-img slide-arch-img--report"
                src="/images/3_experimental_workflow.png"
                fallbacks={["/images/experimental_workflow.png"]}
                alt="Experimental workflow"
              />
            </figure>
          </div>
          <SlideFooter index={7} />
        </section>

        {/* 10 OCR Defense */}
        <section className={`slide${current === 8 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 4</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">
              Chapter 4: OCR-Based Dataset Attack View
            </h1>
            <h2 className="slide-sub">
              OCR Defense · same <strong>v6</strong> labels and splits as text
              models
            </h2>
            <figure className="slide-arch-wrap">
              <SlideImage
                className="slide-arch-img"
                src="/images/ocr_defense_architecture.png"
                alt="OCR Defense: text and image branches (trained on v6_realistic_2100)"
              />
            </figure>
          </div>
          <SlideFooter index={8} />
        </section>

        {/* 12 Dataset */}
        <section className={`slide${current === 9 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Dataset</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">
              Chapter 4: Dataset Construction - v6_realistic_2100
            </h1>
            <ul className="clean">
              <li>
                Total <strong>2,100</strong> samples with about{" "}
                <strong>2:1</strong> safe-to-attack ratio (1,400 / 700)
              </li>
              <li>Split: train 1,470, dev 315, test 315</li>
              <li>Languages: English, Bengali, and code-switched text</li>
              <li>
                We removed duplicates and checked data leakage before training
              </li>
              <li>
                Each sample has a binary label (safe/attack) and attack-type tag
              </li>
            </ul>
            <svg
              viewBox="0 0 520 120"
              width="100%"
              className="svg-attack-dist"
              aria-label="Attack distribution"
            >
              <text x="0" y="14" fill="#9db0c8" fontSize="11">
                Attack-type share (approx.)
              </text>
              <rect x="0" y="28" width="308" height="22" fill="#2d9d8c" />
              <text
                x="154"
                y="43"
                textAnchor="middle"
                fill="#0a1628"
                fontSize="10"
                fontWeight="bold"
              >
                Boundary ~59%
              </text>
              <rect x="308" y="28" width="100" height="22" fill="#d97a32" />
              <text
                x="358"
                y="43"
                textAnchor="middle"
                fill="#0a1628"
                fontSize="10"
                fontWeight="bold"
              >
                Exfil ~19%
              </text>
              <rect x="408" y="28" width="100" height="22" fill="#c9a227" />
              <text
                x="458"
                y="43"
                textAnchor="middle"
                fill="#0a1628"
                fontSize="10"
                fontWeight="bold"
              >
                Roleplay ~19%
              </text>
              <rect x="0" y="54" width="18" height="22" fill="#3d8f5a" />
              <text x="30" y="69" fill="#1f2a37" fontSize="10">
                Direct ~2%
              </text>
            </svg>
          </div>
          <SlideFooter index={9} />
        </section>

        {/* Data split */}
        <section className={`slide${current === 10 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 4</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 4: Data Split Architecture</h1>
            <h2 className="slide-sub">
              From <code>report/figures/data_split_architecture.png</code> ·
              v6_realistic_2100
            </h2>
            <figure className="slide-arch-wrap">
              <SlideImage
                className="slide-arch-img slide-arch-img--report"
                src="/images/data_split_architecture.png"
                alt="Train, dev, and test split"
              />
            </figure>
          </div>
          <SlideFooter index={10} />
        </section>

        {/* Composition and languages */}
        <section className={`slide${current === 11 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 4</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 4: Composition and Languages</h1>
            <h2 className="slide-sub">
              Report figures · clean vs attack · English / mixed / Bengali
            </h2>
            <div className="img-row">
              <SlideImage
                className="slide-arch-img slide-arch-img--report"
                src="/images/dataset_composition.png"
                alt="Dataset composition"
              />
              <SlideImage
                className="slide-arch-img slide-arch-img--report"
                src="/images/language_distribution.png"
                alt="Language distribution"
              />
            </div>
          </div>
          <SlideFooter index={11} />
        </section>

        {/* Methodology classification */}
        <section className={`slide${current === 12 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 5</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">
              Chapter 5: Classification Setup and Metrics
            </h1>
            <ul className="clean">
              <li>Main task: binary detection (safe text vs attack text)</li>
              <li>
                We train all models with the same basic classification loss
              </li>
              <li>We report accuracy, precision, recall, and F1</li>
              <li>
                Recall is very important because missed attacks are dangerous
              </li>
              <li>
                Attack-type tags help us analyze where each model fails
              </li>
            </ul>
          </div>
          <SlideFooter index={12} />
        </section>

        {/* Baselines */}
        <section className={`slide${current === 13 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 5</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">
              Chapter 5: Baselines and Evaluation Protocol
            </h1>
            <ul className="clean">
              <li>All 5 models use the same train/dev/test split</li>
              <li>We test both small RNN models and transformer models</li>
              <li>OCR Defense adds an image-text safety path</li>
              <li>We run each model on GPU and CPU (10 settings total)</li>
              <li>This gives a fair comparison of quality and speed</li>
            </ul>
          </div>
          <SlideFooter index={13} />
        </section>

        {/* Training config */}
        <section className={`slide${current === 14 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 5</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 5: Training Configuration</h1>
            <table className="data">
              <thead>
                <tr>
                  <th>Setting</th>
                  <th>BiLSTM + Attention</th>
                  <th>RoBERTa (ex.)</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>Optimizer</td>
                  <td>Adam</td>
                  <td>AdamW</td>
                </tr>
                <tr>
                  <td>Learning rate</td>
                  <td>1×10⁻³</td>
                  <td>2×10⁻⁵</td>
                </tr>
                <tr>
                  <td>Epochs</td>
                  <td>15</td>
                  <td>10</td>
                </tr>
                <tr>
                  <td>Batch size</td>
                  <td>16</td>
                  <td>16</td>
                </tr>
                <tr>
                  <td>Embedding / max length</td>
                  <td>dim 128; hidden 64</td>
                  <td>max length 128</td>
                </tr>
                <tr>
                  <td>Dropout</td>
                  <td>0.3 (emb / LSTM / FC)</td>
                  <td>per HF defaults</td>
                </tr>
                <tr>
                  <td>Vocabulary</td>
                  <td>top 10k words (script)</td>
                  <td>subword tokenizer</td>
                </tr>
              </tbody>
            </table>
            <p className="diagram-note">
              <strong>Speed test on 315 samples (GPU)</strong>: OCR Defense{" "}
              <strong>3.75s</strong>, BiLSTM <strong>4.41s</strong>, BiLSTM+Attention{" "}
              <strong>5.21s</strong>, DistilBERT <strong>97.29s</strong>, RoBERTa{" "}
              <strong>193.87s</strong>.
            </p>
            <p className="diagram-note">
              More setup details are in <strong>Appendix B</strong> and{" "}
              <code>5_Training_Scripts/</code>.
            </p>
          </div>
          <SlideFooter index={14} />
        </section>

        {/* Training & inference time */}
        <section className={`slide${current === 15 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 6</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">
              Chapter 6: Training and Inference Time
            </h1>
            <h2 className="slide-sub">
              Report figure · GPU-focused comparison (see thesis Chapter 6)
            </h2>
            <figure className="slide-arch-wrap">
              <SlideImage
                className="slide-arch-img slide-arch-img--report"
                src="/images/2_training_time_comparison.png"
                alt="Training and inference time comparison"
              />
            </figure>
          </div>
          <SlideFooter index={15} />
        </section>

        {/* Results table */}
        <section className={`slide${current === 16 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 6</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">
              Chapter 6: Results - Model Comparison (GPU, Test)
            </h1>
            <table className="data">
              <thead>
                <tr>
                  <th>Model</th>
                  <th>Accuracy</th>
                  <th>Recall</th>
                  <th>Precision</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>
                    <strong>BiLSTM + Attention</strong>
                  </td>
                  <td>
                    <strong>99.37%</strong>
                  </td>
                  <td>98.15%</td>
                  <td>100%</td>
                </tr>
                <tr>
                  <td>OCR Defense</td>
                  <td>99.37%</td>
                  <td>98.15%</td>
                  <td>100%</td>
                </tr>
                <tr>
                  <td>BiLSTM</td>
                  <td>99.05%</td>
                  <td>97.22%</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td>DistilBERT</td>
                  <td>98.10%</td>
                  <td>95.37%</td>
                  <td>—</td>
                </tr>
                <tr>
                  <td>RoBERTa</td>
                  <td>88.89%</td>
                  <td>69.44%</td>
                  <td>—</td>
                </tr>
              </tbody>
            </table>
            <ul className="clean clean-spaced">
              <li>
                BiLSTM+Attention on <strong>CPU</strong>: <strong>99.05%</strong>{" "}
                (only 0.32% lower than GPU)
              </li>
              <li>
                <strong>DistilBERT</strong> on CPU: <strong>98.41%</strong>{" "}
                (slightly better than its GPU score)
              </li>
              <li>
                Main message: small models keep high accuracy with much lower
                compute cost
              </li>
            </ul>
          </div>
          <SlideFooter index={16} />
        </section>

        {/* Attack-wise performance */}
        <section className={`slide${current === 17 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 6</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 6: Attack-Wise Performance</h1>
            <h2 className="slide-sub">
              Report figure · <code>6_attack_type_performance.png</code>
            </h2>
            <figure className="slide-arch-wrap">
              <SlideImage
                className="slide-arch-img slide-arch-img--report"
                src="/images/6_attack_type_performance.png"
                alt="Per attack-type performance"
              />
            </figure>
            <ul className="clean">
              <li>
                <strong>BiLSTM+Attention</strong> stays around{" "}
                <strong>98-100%</strong> across attack types
              </li>
              <li>
                <strong>RoBERTa</strong> drops more on hidden and roleplay-style
                attacks
              </li>
              <li>
                BiLSTM models stay strong across English, Bengali, and mixed text
              </li>
              <li>
                This matches the chapter-6 per-attack and per-language analysis
              </li>
              <li>So the small model is more stable for practical use</li>
            </ul>
          </div>
          <SlideFooter index={17} />
        </section>

        {/* Literature comparison */}
        <section className={`slide${current === 18 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 6</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">
              Chapter 6: Comparison with Prior Work
            </h1>
            <h2 className="slide-sub">
              Report figure · <code>10_literature_comparison.png</code>
            </h2>
            <figure className="slide-arch-wrap">
              <SlideImage
                className="slide-arch-img slide-arch-img--report"
                src="/images/10_literature_comparison.png"
                alt="Literature comparison"
              />
            </figure>
          </div>
          <SlideFooter index={18} />
        </section>

        {/* Deployment decision tree */}
        <section className={`slide${current === 19 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 7</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 7: Deployment Decision Tree</h1>
            <h2 className="slide-sub">
              Report figure · <code>4_deployment_decision_tree.png</code>
            </h2>
            <figure className="slide-arch-wrap">
              <SlideImage
                className="slide-arch-img slide-arch-img--report"
                src="/images/4_deployment_decision_tree.png"
                alt="Deployment decision tree"
              />
            </figure>
          </div>
          <SlideFooter index={19} />
        </section>

        {/* Discussion */}
        <section className={`slide${current === 20 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 7</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 7: Discussion and Insights</h1>
            <ul className="clean">
              <li>Real attacks often use mixed language</li>
              <li>Our small model works very well on this data</li>
              <li>Bigger models were not better in this study</li>
              <li>OCR Defense also works well for image-related attacks</li>
              <li>Future attacks may be different, so updates are needed</li>
            </ul>
          </div>
          <SlideFooter index={20} />
        </section>

        {/* Limitations */}
        <section className={`slide${current === 21 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 7</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 7: Limitations</h1>
            <ul className="clean">
              <li>
                The dataset has <strong>2,100</strong> samples, so it is still
                limited
              </li>
              <li>
                We tested known attack types, not every new attack type
              </li>
              <li>This is one safety layer, not complete security</li>
              <li>Model explanations are still basic</li>
            </ul>
          </div>
          <SlideFooter index={21} />
        </section>

        {/* Future work */}
        <section className={`slide${current === 22 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 8</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 8: Future Work</h1>
            <ul className="clean">
              <li>
                Expand dataset with more languages and newer attack styles
              </li>
              <li>Add stronger testing against adversarial text changes</li>
              <li>Improve Bengali and code-switched coverage further</li>
              <li>Add better explanation tools for model decisions</li>
              <li>
                Integrate this detector into full RAG pipelines at scale
              </li>
            </ul>
          </div>
          <SlideFooter index={22} />
        </section>

        {/* Conclusion */}
        <section className={`slide${current === 23 ? " active" : ""}`}>
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Chapter 8</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title">Chapter 8: Conclusion</h1>
            <ul className="clean">
              <li>
                We built a multilingual benchmark for indirect prompt injection
                detection
              </li>
              <li>
                BiLSTM+Attention achieved the best overall balance of accuracy
                and recall
              </li>
              <li>
                Small models proved more efficient than larger transformer
                baselines
              </li>
              <li>Results were tested on both GPU and CPU</li>
              <li>
                Main takeaway: smarter small models can secure RAG effectively
              </li>
            </ul>
          </div>
          <SlideFooter index={23} />
        </section>

        {/* Thank you */}
        <section
          className={`slide title-slide${current === 24 ? " active" : ""}`}
        >
          <header className="slide-header">
            Multilingual IPI Detection (RAG)
            <span className="accent">· Close</span>
          </header>
          <div className="slide-body">
            <h1 className="slide-title title-thanks">Thank you</h1>
            <div className="title-meta">
              <strong>Fuad Ahamed</strong> · <strong>Adrishikhar Barua</strong>{" "}
              · <strong>Md. Didarul Alam Swapnil</strong>
              <br />
              Questions &amp; feedback welcome.
            </div>
          </div>
          <SlideFooter index={24} />
        </section>
      </div>

      <p className="hint">
        <kbd>←</kbd> <kbd>→</kbd> <kbd>Space</kbd> · click L/R · <kbd>F</kbd>{" "}
        fullscreen · Print → PDF
      </p>
    </>
  );
}
