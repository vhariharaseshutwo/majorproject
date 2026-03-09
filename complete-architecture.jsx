import { useState } from "react";

const PAPERS = {
  RAG: "Generative AI — RAG + Knowledge Graphs",
  LSTM_FUZZY: "Hybrid LSTM-Fuzzy Inference Model",
  ML_FRAUD: "ML Approach — Fraud Detection + Investment",
  AI_ML_PORT: "AI and ML in Portfolio Management",
  AI_ECON: "AI-Driven Economic Analysis",
  AI_MPT: "AI-Enhanced Portfolio Optimization — MPT",
  AI_ADVISOR: "AI-Powered Personalized Financial Advisor",
  AI_PFM: "AI-Powered Personal Finance Management",
  PRED_SIGNALS: "Analysis of Predictive Signals",
  HYBRID_CLOUD: "Analyzing Stock Market Trends — Hybrid AI Cloud",
  WEALTH_MGMT: "AI-Driven Wealth Management — RL + TS + Decision Systems",
  AI_STOCK_ML: "Artificial Intelligence and ML in Stock Market Prediction",
  AUTO_LSTM: "Automated Trading Bot using LSTM",
  XAI_ROBO: "Bringing Explainability to Robo-Advisors",
  XGBOOST_NIFTY: "Return-Risk Visualization + XGBoost — NIFTY 50",
  GA_PSO: "Comparative Analysis — GA + Multi-Variant PSO",
  TCN: "Dynamic Portfolio Optimization — Temporal Convolutional Networks",
  ROBO_DL: "Empowering Robo-Advisors — Deep Learning",
  VOL_HARVEST: "Enhancing Passive Index Investing — Volatility Harvesting",
  EVOPORT: "Evoport — Evolutionary Alpha Discovery + Ensemble Allocation",
  TFT_GA: "Financial Factor Returns — TFT + Genetic Algorithms",
  FINASSIST: "FinAssist — AI Financial Platform + Hybrid Recommender",
  FINXPLORE: "FinXplore — Adaptive Deep RL Framework",
  GA_PORT: "Genetic Algorithm Portfolio Analysis + Optimization",
  ML_IMPL: "Implications of ML in Portfolio Optimization + Risk",
  CONFORMAL: "Integration of Conformal Prediction — Forex Trading",
  CREWAI: "Intelligent Financial Advisory Chatbot — CrewAI",
  INVESTMATE: "InvestMate — AI-Driven Framework + Real-Time Market Analysis",
  DNN_ADVISORY: "Investment Advisory Robotics 2.0 — Deep Neural Networks",
  ML_ALGO: "Leveraging ML Techniques — Algorithmic Trading",
  VOL_LSTM_XGB: "ML for Stock Market Volatility — LSTM + XGBoost",
  ML_MARKETS: "ML Application in Predicting Financial Markets",
  MODEL_COMPLEXITY: "Model Complexity vs Market Friction — OLS vs ML",
  NN_ALGO: "Neural Networks in Algorithmic Trading",
  SLSQP: "Optimisation Techniques — Scipy, SLSQP, MPT",
  POS_RL: "Portfolio Optimization System (POS) — Deep RL",
  PRED_MODEL: "Predictive Modelling — Forecasting to Portfolio Allocation",
  ROBO_BANK: "Predictive Analytics + Robo-Advisers in Modern Banking",
  HEDGE: "Probability-Driven Hedge Ratio Optimization — ML",
  PROSTOCK: "ProStock — Professional Stock Market Navigation Suite",
  RETIRE_XAI: "Retirement Portfolio Allocation — ML + XAI",
  ATTN_CONV: "Revolutionizing Wealth Mgmt — Temporal Attention Conv Network",
  RISK_ASSESS: "Risk Assessment in the Financial Market",
  SENTIMENT: "Sentiment Analysis of Financial News — NLP + ML",
  SMART_ADVISOR: "Smart Investment Strategy Advisor System",
  SMART_BOT: "Smart Trading Bots — ML + RPA",
  RF_LSTM: "Stock Price Trend Prediction — Random Forest + LSTM",
  TIME_SERIES: "Time Series-Driven Investment Forecasting System",
  RL_BOT: "Trading BOT Using Reinforcement Learning",
  DEEP_RL_PORT: "Transforming Portfolio Management — Advanced Deep RL",
  MULTI_AGENT: "A Self-Improving Multi-Agent Framework for Dynamic Portfolio Management",
};

const layers = [
  {
    id: "meta", num: "00", label: "META-ORCHESTRATION LAYER",
    subtitle: "Self-improving brain — coordinates all agents, learns from outcomes without human intervention",
    color: "#FF6B6B", glow: "rgba(255,107,107,0.12)", border: "rgba(255,107,107,0.35)", special: true,
    components: [
      { name: "Multi-Agent Orchestrator", desc: "Master controller spawning and arbitrating all specialized sub-agents in real time", tag: "PAPER", papers: [PAPERS.MULTI_AGENT, PAPERS.CREWAI], libs: ["LangGraph", "CrewAI", "AutoGen"] },
      { name: "Self-Improvement Loop", desc: "Agents evaluate their own P&L contribution, update strategies, retrain on regime shifts autonomously", tag: "PAPER", papers: [PAPERS.MULTI_AGENT, PAPERS.WEALTH_MGMT], libs: ["Meta-RL", "Online Learning"] },
      { name: "Agent Memory & State Store", desc: "Shared episodic + semantic memory across all agents — what worked, what failed, full market context", tag: "BUILD", papers: [PAPERS.MULTI_AGENT], libs: ["Redis", "Pinecone", "ChromaDB"] },
      { name: "Inter-Agent Communication Bus", desc: "Real-time message passing between all agents with priority queuing and conflict resolution", tag: "BUILD", papers: [PAPERS.CREWAI, PAPERS.MULTI_AGENT], libs: ["Kafka", "RabbitMQ"] },
    ]
  },
  {
    id: "data", num: "01", label: "DATA UNIVERSE LAYER",
    subtitle: "Every signal your system will ever need — structured, unstructured, real-time and historical",
    color: "#4ECDC4", glow: "rgba(78,205,196,0.08)", border: "rgba(78,205,196,0.28)",
    components: [
      { name: "Market Data Pipeline", desc: "Real-time OHLCV, tick data, order book depth across equities, ETFs, forex, crypto", tag: "BUILD", papers: [PAPERS.HYBRID_CLOUD, PAPERS.PROSTOCK], libs: ["Zerodha Kite", "Alpaca", "Polygon.io", "Yahoo Finance"] },
      { name: "Financial News + NLP Engine", desc: "RSS feeds, news APIs processed through FinBERT/VADER for per-asset sentiment scoring", tag: "PAPER", papers: [PAPERS.SENTIMENT, PAPERS.RAG], libs: ["FinBERT", "VADER", "NewsAPI"] },
      { name: "Macro Economic Feed", desc: "GDP, CPI, interest rates, PMI, yield curves — input to regime detector and policy simulation", tag: "PAPER", papers: [PAPERS.AI_ECON], libs: ["FRED API", "World Bank API", "Quandl"] },
      { name: "Alternative Data Collector", desc: "Options flow, insider transactions, short interest, earnings transcripts, Reddit/Twitter sentiment", tag: "BUILD", papers: [PAPERS.PRED_SIGNALS, PAPERS.AI_STOCK_ML], libs: ["Unusual Whales", "Finviz", "Reddit API"] },
      { name: "RAG Knowledge Graph", desc: "Entity-relationship graph linking companies, sectors, events, and price movements for LLM reasoning", tag: "PAPER", papers: [PAPERS.RAG], libs: ["Neo4j", "LlamaIndex", "LangChain"] },
      { name: "Time-Series Data Lake", desc: "Persistent sub-millisecond queryable store for all historical and live data", tag: "BUILD", papers: [PAPERS.TIME_SERIES], libs: ["TimescaleDB", "Arctic", "InfluxDB"] },
    ]
  },
  {
    id: "features", num: "02", label: "FEATURE ENGINEERING LAYER",
    subtitle: "Transform raw data into signals that models can learn from — the quality of features determines performance",
    color: "#A8E063", glow: "rgba(168,224,99,0.08)", border: "rgba(168,224,99,0.28)",
    components: [
      { name: "Technical Indicator Engine", desc: "200+ indicators: RSI, MACD, Bollinger, ATR, OBV, Ichimoku — computed in real-time on streaming data", tag: "PAPER", papers: [PAPERS.PRED_SIGNALS, PAPERS.ML_ALGO, PAPERS.PROSTOCK], libs: ["TA-Lib", "Pandas-TA"] },
      { name: "Financial Factor Engine", desc: "Fama-French 5 factors + custom: momentum, quality, value, low-vol, profitability computed daily", tag: "PAPER", papers: [PAPERS.TFT_GA, PAPERS.ML_IMPL], libs: ["QuantLib", "Alphalens"] },
      { name: "Covariance + Correlation Matrix", desc: "Rolling covariance with Ledoit-Wolf shrinkage and dynamic conditional correlation for portfolio construction", tag: "PAPER", papers: [PAPERS.AI_ML_PORT, PAPERS.SLSQP], libs: ["scikit-learn", "PyPortfolioOpt"] },
      { name: "Market Regime Detector", desc: "HMM + clustering to classify market into bull/bear/sideways/high-vol regimes, switching model behaviors automatically", tag: "PAPER", papers: [PAPERS.WEALTH_MGMT, PAPERS.AI_ECON], libs: ["hmmlearn", "sklearn"] },
      { name: "ICA Hidden Pattern Extractor", desc: "Independent Component Analysis to uncover latent factors hidden within price time-series noise", tag: "PAPER", papers: [PAPERS.PRED_SIGNALS], libs: ["sklearn ICA", "FastICA"] },
      { name: "Volatility Surface Builder", desc: "Realized vol, implied vol, GARCH-family models building forward-looking volatility estimates per asset", tag: "PAPER", papers: [PAPERS.VOL_LSTM_XGB, PAPERS.VOL_HARVEST], libs: ["arch", "scipy"] },
    ]
  },
  {
    id: "forecasting", num: "03", label: "FORECASTING ENSEMBLE LAYER",
    subtitle: "Multiple specialized models — each contributing a different predictive edge, combined via stacking",
    color: "#FFD93D", glow: "rgba(255,217,61,0.08)", border: "rgba(255,217,61,0.28)",
    components: [
      { name: "LSTM-Fuzzy Uncertainty Model", desc: "LSTM with fuzzy logic overlay — predicts price direction with calibrated confidence intervals, not just point estimates", tag: "PAPER", papers: [PAPERS.LSTM_FUZZY, PAPERS.AUTO_LSTM], libs: ["TensorFlow/Keras", "scikit-fuzzy"] },
      { name: "Temporal Fusion Transformer", desc: "Multi-horizon forecasting with variable selection, temporal self-attention, and quantile output distribution", tag: "PAPER", papers: [PAPERS.TFT_GA], libs: ["PyTorch Forecasting", "Darts"] },
      { name: "Temporal Convolutional Network", desc: "Dilated causal convolutions for real-time sequential pattern recognition with low inference latency", tag: "PAPER", papers: [PAPERS.TCN, PAPERS.ATTN_CONV], libs: ["PyTorch", "TCN library"] },
      { name: "Random Forest + LSTM Hybrid", desc: "RF captures nonlinear feature interactions; LSTM captures temporal dependencies — averaged for final signal", tag: "PAPER", papers: [PAPERS.RF_LSTM], libs: ["sklearn", "Keras"] },
      { name: "XGBoost Cross-Sectional Ranker", desc: "Gradient boosted trees for cross-sectional stock ranking and weekly top-N selection with feature importance", tag: "PAPER", papers: [PAPERS.XGBOOST_NIFTY, PAPERS.MODEL_COMPLEXITY], libs: ["XGBoost", "LightGBM"] },
      { name: "Volatility Forecaster", desc: "LSTM + XGBoost ensemble specifically trained to predict next-period realized volatility per asset", tag: "PAPER", papers: [PAPERS.VOL_LSTM_XGB], libs: ["arch", "XGBoost"] },
      { name: "Conformal Prediction Wrapper", desc: "Distribution-free coverage guarantees on ALL model outputs — the system knows when not to trust its own predictions", tag: "PAPER", papers: [PAPERS.CONFORMAL], libs: ["MAPIE", "crepes"] },
      { name: "Stacked Ensemble Aggregator", desc: "Meta-learner that dynamically weights and combines all model outputs into a single confidence-scored signal", tag: "PAPER", papers: [PAPERS.EVOPORT, PAPERS.PRED_MODEL], libs: ["sklearn StackingRegressor", "custom weighting"] },
    ]
  },
  {
    id: "agents", num: "04", label: "SPECIALIZED AGENT LAYER",
    subtitle: "Autonomous domain experts — each owns a responsibility, self-evaluates, and reports to the Orchestrator",
    color: "#C77DFF", glow: "rgba(199,125,255,0.08)", border: "rgba(199,125,255,0.28)", special: true,
    components: [
      { name: "📡 Forecasting Agent", desc: "Owns all prediction models. Runs ensemble, resolves conflicts, returns signal + uncertainty to orchestrator", tag: "PAPER", papers: [PAPERS.MULTI_AGENT, PAPERS.WEALTH_MGMT], libs: ["PyTorch", "Darts"] },
      { name: "📰 Macro Intelligence Agent", desc: "Monitors macro indicators, policy changes, and geopolitical events — adjusts portfolio bias accordingly", tag: "PAPER", papers: [PAPERS.AI_ECON, PAPERS.RAG], libs: ["LangChain", "FRED API", "GPT-4"] },
      { name: "⚖️ Portfolio Construction Agent", desc: "Takes signals and constructs optimal weights respecting all constraints: concentration, sector, liquidity, ESG", tag: "PAPER", papers: [PAPERS.AI_MPT, PAPERS.INVESTMATE], libs: ["PyPortfolioOpt", "scipy"] },
      { name: "🛡️ Risk Guardian Agent", desc: "Continuously monitors portfolio risk. Can veto trades, demand hedges, and trigger circuit breakers", tag: "PAPER", papers: [PAPERS.RISK_ASSESS, PAPERS.ML_FRAUD, PAPERS.ML_IMPL], libs: ["Riskfolio-Lib", "custom"] },
      { name: "⚡ Execution Agent", desc: "Manages order routing, timing, slippage minimization — smart order splitting, VWAP scheduling", tag: "PAPER", papers: [PAPERS.SMART_BOT, PAPERS.RL_BOT], libs: ["Alpaca SDK", "Zerodha Kite", "IBKR"] },
      { name: "🔍 Alpha Discovery Agent", desc: "Evolutionary search for new predictive signals using genetic algorithms, tests and validates them in sandbox", tag: "PAPER", papers: [PAPERS.EVOPORT, PAPERS.MULTI_AGENT], libs: ["DEAP", "Optuna", "custom GA"] },
      { name: "💬 Advisory Agent (User-Facing)", desc: "Natural language interface explaining decisions, answering questions, surfacing portfolio insights on demand", tag: "PAPER", papers: [PAPERS.AI_ADVISOR, PAPERS.XAI_ROBO, PAPERS.DNN_ADVISORY, PAPERS.SMART_ADVISOR], libs: ["LangChain", "GPT-4", "Streamlit"] },
      { name: "📊 Reporting Agent", desc: "Generates daily/weekly P&L reports, return attribution, performance breakdown by strategy and factor", tag: "PAPER", papers: [PAPERS.ROBO_BANK, PAPERS.ROBO_DL, PAPERS.FINASSIST], libs: ["Plotly", "Pandas", "WeasyPrint"] },
    ]
  },
  {
    id: "rl", num: "05", label: "REINFORCEMENT LEARNING ENGINE",
    subtitle: "The trading policy that learns directly from market interaction — no human-defined rules",
    color: "#FF9F43", glow: "rgba(255,159,67,0.08)", border: "rgba(255,159,67,0.28)",
    components: [
      { name: "Custom Market Environment (Gym)", desc: "State = portfolio + features; Action = weight vector; Reward = risk-adjusted return minus transaction costs", tag: "PAPER", papers: [PAPERS.POS_RL, PAPERS.FINXPLORE], libs: ["Gymnasium", "FinRL", "custom"] },
      { name: "PPO / SAC Trading Agent", desc: "Proximal Policy Optimization or Soft Actor-Critic trained on decades of historical + simulated market data", tag: "PAPER", papers: [PAPERS.POS_RL, PAPERS.DEEP_RL_PORT, PAPERS.RL_BOT], libs: ["Stable-Baselines3", "RLlib"] },
      { name: "Multi-Asset Portfolio RL Agent", desc: "Single agent simultaneously managing weights across N assets, penalized for excessive turnover and concentration", tag: "PAPER", papers: [PAPERS.DEEP_RL_PORT, PAPERS.FINXPLORE], libs: ["FinRL", "Stable-Baselines3"] },
      { name: "Exploration vs Exploitation Controller", desc: "Adaptive scheduling — explores new strategies in paper sandbox, exploits proven ones in live capital", tag: "PAPER", papers: [PAPERS.FINXPLORE], libs: ["ε-greedy + UCB", "custom scheduler"] },
      { name: "Regime-Conditional Policy Switcher", desc: "Separate RL policies per regime (bull/bear/sideways) — orchestrator selects based on regime detector output", tag: "PAPER", papers: [PAPERS.WEALTH_MGMT, PAPERS.MULTI_AGENT], libs: ["Stable-Baselines3", "hmmlearn"] },
      { name: "Vectorized Backtesting Engine", desc: "Historical simulation with realistic transaction costs, slippage, market impact, and survivorship bias removal", tag: "BUILD", papers: [PAPERS.ML_ALGO, PAPERS.MODEL_COMPLEXITY], libs: ["VectorBT", "Zipline Reloaded", "Backtrader"] },
    ]
  },
  {
    id: "portfolio", num: "06", label: "PORTFOLIO CONSTRUCTION LAYER",
    subtitle: "Translate model signals into optimal weight allocations with mathematical rigor",
    color: "#26de81", glow: "rgba(38,222,129,0.08)", border: "rgba(38,222,129,0.28)",
    components: [
      { name: "MPT + SLSQP Optimizer", desc: "Maximize Sharpe ratio subject to weight, sector, and liquidity constraints via sequential quadratic programming", tag: "PAPER", papers: [PAPERS.SLSQP, PAPERS.AI_MPT], libs: ["scipy.optimize", "PyPortfolioOpt"] },
      { name: "Evolutionary GA/PSO Optimizer", desc: "Handles non-convex objectives — fallback when SLSQP converges to local optima in complex constraint spaces", tag: "PAPER", papers: [PAPERS.GA_PSO, PAPERS.GA_PORT, PAPERS.TFT_GA], libs: ["DEAP", "pyswarm", "pygad"] },
      { name: "Black-Litterman Engine", desc: "Combines market equilibrium returns with model-predicted views via Bayesian blending for stable allocations", tag: "BUILD", papers: [PAPERS.AI_MPT, PAPERS.PRED_MODEL], libs: ["PyPortfolioOpt BL", "custom implementation"] },
      { name: "Risk Parity Allocator", desc: "Equal risk contribution across all positions — defensive baseline when aggregate signal confidence is low", tag: "PAPER", papers: [PAPERS.VOL_HARVEST, PAPERS.RETIRE_XAI], libs: ["Riskfolio-Lib", "PyPortfolioOpt"] },
      { name: "Passive + Volatility Harvest Layer", desc: "Generates alpha from systematic index rebalancing premium and volatility harvesting — low-cost baseline", tag: "PAPER", papers: [PAPERS.VOL_HARVEST], libs: ["custom rebalancing logic"] },
      { name: "Smart Rebalancing Trigger", desc: "Rebalances only when portfolio drifts past threshold OR signal confidence crosses bound — minimizes tax + cost drag", tag: "BUILD", papers: [PAPERS.AI_ML_PORT], libs: ["custom event-driven trigger"] },
    ]
  },
  {
    id: "risk", num: "07", label: "RISK FORTRESS LAYER",
    subtitle: "The layer that keeps you alive when models are wrong — non-negotiable, always active",
    color: "#FC5C65", glow: "rgba(252,92,101,0.08)", border: "rgba(252,92,101,0.28)",
    components: [
      { name: "Multi-Dimensional Risk Monitor", desc: "Real-time VaR, CVaR, max drawdown, beta, Sharpe — continuous alerts when any metric breaches threshold", tag: "PAPER", papers: [PAPERS.RISK_ASSESS, PAPERS.ML_IMPL], libs: ["PyPortfolioOpt", "Riskfolio-Lib", "QuantLib"] },
      { name: "ML Hedge Ratio Optimizer", desc: "Dynamic hedging via ML-predicted optimal hedge ratios — reduces tail risk in volatile and crisis regimes", tag: "PAPER", papers: [PAPERS.HEDGE], libs: ["sklearn", "custom optimization"] },
      { name: "Drawdown Circuit Breaker", desc: "Auto-halts all trading if portfolio drops X% in Y days — thresholds configurable per strategy and risk tier", tag: "BUILD", papers: [PAPERS.RISK_ASSESS], libs: ["custom watchdog daemon"] },
      { name: "Fraud + Anomaly Detector", desc: "ML detection of unusual data feeds, model poisoning, price manipulation, fat-finger order detection", tag: "PAPER", papers: [PAPERS.ML_FRAUD], libs: ["Isolation Forest", "LSTM Autoencoder"] },
      { name: "Kelly + Risk Parity Position Sizer", desc: "Fractional Kelly sizing adjusted for model confidence and portfolio-level correlation — never oversize", tag: "PAPER", papers: [PAPERS.ML_IMPL, PAPERS.HEDGE], libs: ["custom Kelly", "PyPortfolioOpt"] },
      { name: "XAI Explainability Engine", desc: "SHAP values for every trade decision — why did the system act? Required for trust, compliance, and debugging", tag: "PAPER", papers: [PAPERS.XAI_ROBO, PAPERS.RETIRE_XAI], libs: ["SHAP", "LIME", "Captum"] },
      { name: "Stress Test + Scenario Engine", desc: "Simulates 2008 crash, COVID drop, rate shock, liquidity crisis on current portfolio to estimate worst-case loss", tag: "BUILD", papers: [PAPERS.RISK_ASSESS, PAPERS.AI_ECON], libs: ["QuantLib", "Monte Carlo custom"] },
      { name: "Emergency Kill Switch", desc: "Single command flattens all positions, cancels all orders, locks system — manual override always available", tag: "BUILD", papers: [], libs: ["Broker emergency endpoints", "custom watchdog"] },
    ]
  },
  {
    id: "execution", num: "08", label: "EXECUTION ENGINE LAYER",
    subtitle: "From decision to filled order with minimum slippage, maximum reliability, zero data loss",
    color: "#45AAF2", glow: "rgba(69,170,242,0.08)", border: "rgba(69,170,242,0.28)",
    components: [
      { name: "Order Management System (OMS)", desc: "Full order lifecycle management: creation → routing → partial fills → confirmation → reconciliation", tag: "BUILD", papers: [PAPERS.SMART_BOT, PAPERS.RL_BOT], libs: ["custom OMS", "FIX protocol"] },
      { name: "Smart Order Router (VWAP/TWAP)", desc: "Splits large orders into smaller chunks using VWAP/TWAP algorithms to minimize market impact", tag: "PAPER", papers: [PAPERS.NN_ALGO, PAPERS.ML_ALGO], libs: ["custom VWAP/TWAP"] },
      { name: "Broker API Gateway", desc: "Unified interface to multiple brokers with automatic failover — Zerodha / Alpaca / Interactive Brokers", tag: "BUILD", papers: [PAPERS.SMART_BOT], libs: ["kiteconnect", "alpaca-trade-api", "ib_insync"] },
      { name: "RPA Automation Layer", desc: "Robotic Process Automation for non-API tasks: corporate action handling, form submissions, reconciliation", tag: "PAPER", papers: [PAPERS.SMART_BOT], libs: ["Playwright", "Selenium", "pyautogui"] },
      { name: "Paper Trading Sandbox", desc: "Full system shadow-run with simulated capital — validates live strategies before any real deployment", tag: "BUILD", papers: [PAPERS.INVESTMATE], libs: ["Alpaca Paper", "custom simulator"] },
      { name: "Transaction Cost Model", desc: "Pre-trade cost estimation including brokerage, STT, exchange fees, and market impact — vetos trades with negative net ROI", tag: "PAPER", papers: [PAPERS.MODEL_COMPLEXITY], libs: ["custom cost model"] },
    ]
  },
  {
    id: "learning", num: "09", label: "CONTINUOUS LEARNING LAYER",
    subtitle: "The system improves itself — models retrain, strategies adapt, agents evolve without human retuning",
    color: "#FD9644", glow: "rgba(253,150,68,0.08)", border: "rgba(253,150,68,0.28)", special: true,
    components: [
      { name: "Online Learning Pipeline", desc: "Models update weights incrementally as new market data arrives — no full batch retraining required daily", tag: "PAPER", papers: [PAPERS.MULTI_AGENT, PAPERS.WEALTH_MGMT], libs: ["River ML", "custom online LSTM"] },
      { name: "Model Performance Tracker", desc: "Tracks forecast accuracy and Sharpe contribution per model — auto-demotes underperforming models dynamically", tag: "PAPER", papers: [PAPERS.MULTI_AGENT, PAPERS.MODEL_COMPLEXITY], libs: ["MLflow", "Weights & Biases"] },
      { name: "Regime-Triggered Retraining", desc: "When regime detector signals phase change, triggers targeted retraining on new regime data samples only", tag: "PAPER", papers: [PAPERS.MULTI_AGENT, PAPERS.WEALTH_MGMT], libs: ["Airflow", "Prefect"] },
      { name: "Strategy Mutation Engine", desc: "Evolutionary algorithm that mutates existing strategies to discover better-performing variants in simulation sandbox", tag: "PAPER", papers: [PAPERS.EVOPORT, PAPERS.MULTI_AGENT], libs: ["DEAP", "Optuna"] },
      { name: "A/B Strategy Testing Framework", desc: "Runs competing strategies in parallel with paper capital to empirically identify winner before live promotion", tag: "BUILD", papers: [PAPERS.MULTI_AGENT], libs: ["custom AB framework"] },
      { name: "Concept Drift Detector", desc: "CUSUM / ADWIN statistically detects when model predictions diverge from reality — triggers alert or retraining", tag: "BUILD", papers: [PAPERS.ML_MARKETS, PAPERS.AI_STOCK_ML], libs: ["River", "scikit-multiflow"] },
    ]
  },
  {
    id: "interface", num: "10", label: "INTERFACE & MONITORING LAYER",
    subtitle: "Human oversight, complete transparency, real-time performance visibility — you stay in control",
    color: "#26C6DA", glow: "rgba(38,198,218,0.08)", border: "rgba(38,198,218,0.28)",
    components: [
      { name: "Real-Time Performance Dashboard", desc: "Live P&L, Sharpe, Sortino, alpha, beta, drawdown, position map with interactive charts", tag: "PAPER", papers: [PAPERS.XGBOOST_NIFTY, PAPERS.PROSTOCK], libs: ["Streamlit", "Plotly Dash", "Grafana"] },
      { name: "Risk Dashboard", desc: "VaR cones, correlation heatmap, factor exposure, stress test results — risk at a glance", tag: "PAPER", papers: [PAPERS.RISK_ASSESS, PAPERS.ML_IMPL], libs: ["Plotly", "Streamlit"] },
      { name: "Agent Activity Monitor", desc: "Live feed of what every agent is doing, what signals they see, and what decisions they're making right now", tag: "PAPER", papers: [PAPERS.MULTI_AGENT, PAPERS.CREWAI], libs: ["LangSmith", "custom WebSocket feed"] },
      { name: "Natural Language Advisory Interface", desc: '"Why did you buy RELIANCE?" — system explains every decision in plain English with SHAP attribution', tag: "PAPER", papers: [PAPERS.AI_ADVISOR, PAPERS.XAI_ROBO, PAPERS.FINASSIST], libs: ["LangChain", "GPT-4", "Streamlit"] },
      { name: "Personal Finance + Goals Engine", desc: "Connects portfolio decisions to broader financial goals: retirement targets, SIP plans, tax optimization", tag: "PAPER", papers: [PAPERS.AI_PFM, PAPERS.RETIRE_XAI, PAPERS.ROBO_BANK], libs: ["custom goals engine", "Plaid"] },
      { name: "Compliance + Full Audit Trail", desc: "Every decision logged with complete state: inputs, model outputs, agent reasoning, order details — immutable", tag: "BUILD", papers: [PAPERS.XAI_ROBO], libs: ["PostgreSQL", "Elasticsearch"] },
    ]
  },
];

const buildPhases = [
  { phase: "Phase 1", weeks: "1–3", title: "Foundation & Data Infrastructure", color: "#4ECDC4",
    items: ["Market data pipeline (Zerodha/Alpaca)", "TimescaleDB time-series store", "Feature engineering + technical indicators", "Backtesting engine (VectorBT)"],
    deliverable: "Can run historical simulations on clean data" },
  { phase: "Phase 2", weeks: "4–6", title: "Forecasting Models", color: "#FFD93D",
    items: ["LSTM-Fuzzy price forecaster", "XGBoost signal ranker", "Volatility forecaster", "Ensemble aggregator with conformal prediction"],
    deliverable: "Forecasting suite with uncertainty quantification" },
  { phase: "Phase 3", weeks: "7–8", title: "Portfolio Optimizer", color: "#26de81",
    items: ["MPT + SLSQP solver", "GA/PSO fallback optimizer", "Covariance matrix pipeline", "Smart rebalancing trigger"],
    deliverable: "Runs MPT optimization on model-predicted returns" },
  { phase: "Phase 4", weeks: "9–11", title: "RL Trading Agent", color: "#FF9F43",
    items: ["Custom Gym market environment", "PPO agent training on historical data", "Regime-conditional policy switching", "RL + MPT signal blending"],
    deliverable: "RL agent trained and backtested across market regimes" },
  { phase: "Phase 5", weeks: "12–13", title: "Risk Fortress", color: "#FC5C65",
    items: ["VaR/CVaR monitor + circuit breaker", "ML hedge ratio optimizer", "Fraud + anomaly detection", "XAI + SHAP explainability layer"],
    deliverable: "All trades reviewed by risk layer before execution" },
  { phase: "Phase 6", weeks: "14–15", title: "Multi-Agent Orchestration", color: "#C77DFF",
    items: ["Agent framework (CrewAI/LangGraph)", "8 specialized agents per domain", "Inter-agent Kafka message bus", "Macro intelligence + RAG layer"],
    deliverable: "Agents coordinating and producing unified decisions" },
  { phase: "Phase 7", weeks: "16–17", title: "Execution + Paper Trading", color: "#45AAF2",
    items: ["Broker API integration (live)", "OMS + smart order router (VWAP)", "Paper trading sandbox", "Transaction cost model"],
    deliverable: "Full system running in paper mode — zero real capital" },
  { phase: "Phase 8", weeks: "18–20", title: "Continuous Learning + Monitoring", color: "#FD9644",
    items: ["Online learning pipeline", "Concept drift detection (ADWIN)", "Performance + risk dashboards", "NL advisory chatbot (GPT-4)"],
    deliverable: "System self-monitors and self-improves daily" },
  { phase: "Phase 9", weeks: "21+", title: "⚠ Live Deployment — Gated", color: "#FF6B6B",
    items: ["90-day paper trading validation first", "Gradual capital: 1% → 5% → 10% → full", "Kill switch stress-tested", "Compliance audit trail verified"],
    deliverable: "Only after Phase 8 is stable for 90+ days" },
];

const paperMap = [
  { paper: PAPERS.MULTI_AGENT, layer: "00 Meta", comp: "Orchestrator, Self-Improvement Loop, A/B Testing", color: "#FF6B6B" },
  { paper: PAPERS.RAG, layer: "01 Data + 04 Agents", comp: "RAG Knowledge Graph, Macro Intelligence Agent", color: "#4ECDC4" },
  { paper: PAPERS.SENTIMENT, layer: "01 Data", comp: "Financial News + NLP Engine", color: "#4ECDC4" },
  { paper: PAPERS.AI_ECON, layer: "01 Data + 04 Agents", comp: "Macro Feed, Regime Detector, Macro Intelligence Agent", color: "#4ECDC4" },
  { paper: PAPERS.HYBRID_CLOUD, layer: "01 Data", comp: "Market Data Pipeline, Cloud Architecture Pattern", color: "#4ECDC4" },
  { paper: PAPERS.TIME_SERIES, layer: "01 Data", comp: "Time-Series Data Lake", color: "#4ECDC4" },
  { paper: PAPERS.PRED_SIGNALS, layer: "02 Features", comp: "Technical Indicator Engine, ICA Pattern Extractor", color: "#A8E063" },
  { paper: PAPERS.TFT_GA, layer: "02 Features + 03 Forecast", comp: "Financial Factor Engine, Temporal Fusion Transformer", color: "#A8E063" },
  { paper: PAPERS.VOL_LSTM_XGB, layer: "02 Features + 03 Forecast", comp: "Volatility Surface Builder, Volatility Forecaster", color: "#A8E063" },
  { paper: PAPERS.VOL_HARVEST, layer: "02 Features + 06 Portfolio", comp: "Volatility Surface, Passive + Volatility Harvest Layer", color: "#A8E063" },
  { paper: PAPERS.ML_IMPL, layer: "02 Features + 07 Risk", comp: "Covariance Matrix, Risk Monitor, Position Sizer", color: "#A8E063" },
  { paper: PAPERS.LSTM_FUZZY, layer: "03 Forecasting", comp: "LSTM-Fuzzy Uncertainty Model", color: "#FFD93D" },
  { paper: PAPERS.AUTO_LSTM, layer: "03 Forecasting", comp: "LSTM Trading Bot, Automated LSTM Model", color: "#FFD93D" },
  { paper: PAPERS.TCN, layer: "03 Forecasting", comp: "Temporal Convolutional Network", color: "#FFD93D" },
  { paper: PAPERS.ATTN_CONV, layer: "03 Forecasting", comp: "Temporal Attention Conv Network", color: "#FFD93D" },
  { paper: PAPERS.RF_LSTM, layer: "03 Forecasting", comp: "Random Forest + LSTM Hybrid Model", color: "#FFD93D" },
  { paper: PAPERS.XGBOOST_NIFTY, layer: "03 Forecast + 10 Interface", comp: "XGBoost Signal Ranker, Performance Dashboard", color: "#FFD93D" },
  { paper: PAPERS.MODEL_COMPLEXITY, layer: "03 Forecast + 08 Execution", comp: "Ensemble Aggregator, Transaction Cost Model", color: "#FFD93D" },
  { paper: PAPERS.CONFORMAL, layer: "03 Forecasting", comp: "Conformal Prediction Wrapper", color: "#FFD93D" },
  { paper: PAPERS.EVOPORT, layer: "04 Agents + 09 Learning", comp: "Alpha Discovery Agent, Strategy Mutation Engine", color: "#C77DFF" },
  { paper: PAPERS.CREWAI, layer: "00 Meta + 04 Agents", comp: "Multi-Agent Orchestrator, Advisory Agent", color: "#C77DFF" },
  { paper: PAPERS.WEALTH_MGMT, layer: "04 Agents + 05 RL + 09 Learning", comp: "RL Regime Policy, Online Learning Pipeline", color: "#C77DFF" },
  { paper: PAPERS.AI_ADVISOR, layer: "04 Agents + 10 Interface", comp: "Advisory Agent, NL Advisory Interface", color: "#C77DFF" },
  { paper: PAPERS.INVESTMATE, layer: "04 Agents + 08 Execution", comp: "Portfolio Construction Agent, Paper Trading Sandbox", color: "#C77DFF" },
  { paper: PAPERS.DNN_ADVISORY, layer: "04 Agents", comp: "Investment Advisory DNN Model", color: "#C77DFF" },
  { paper: PAPERS.SMART_ADVISOR, layer: "04 Agents + 10 Interface", comp: "Advisory Agent, Smart Strategy Recommendations", color: "#C77DFF" },
  { paper: PAPERS.POS_RL, layer: "05 RL Engine", comp: "PPO/SAC Trading Agent, RL Environment", color: "#FF9F43" },
  { paper: PAPERS.FINXPLORE, layer: "05 RL Engine", comp: "Exploration vs Exploitation Controller", color: "#FF9F43" },
  { paper: PAPERS.DEEP_RL_PORT, layer: "05 RL Engine", comp: "Multi-Asset RL Portfolio Agent", color: "#FF9F43" },
  { paper: PAPERS.RL_BOT, layer: "05 RL + 08 Execution", comp: "RL Trading Agent, OMS Integration", color: "#FF9F43" },
  { paper: PAPERS.ML_ALGO, layer: "05 RL + 08 Execution", comp: "Backtesting Engine, Smart Order Router", color: "#FF9F43" },
  { paper: PAPERS.NN_ALGO, layer: "05 RL + 08 Execution", comp: "Neural Trading Models, Smart Order Router", color: "#FF9F43" },
  { paper: PAPERS.AI_STOCK_ML, layer: "05 RL + 09 Learning", comp: "Prediction Models, Concept Drift Detector", color: "#FF9F43" },
  { paper: PAPERS.ML_MARKETS, layer: "05 RL + 09 Learning", comp: "Market Prediction Models, Drift Detector", color: "#FF9F43" },
  { paper: PAPERS.SLSQP, layer: "06 Portfolio", comp: "MPT + SLSQP Optimizer", color: "#26de81" },
  { paper: PAPERS.AI_MPT, layer: "06 Portfolio", comp: "AI-Enhanced MPT, Black-Litterman Engine", color: "#26de81" },
  { paper: PAPERS.GA_PSO, layer: "06 Portfolio", comp: "Evolutionary GA/PSO Optimizer", color: "#26de81" },
  { paper: PAPERS.GA_PORT, layer: "06 Portfolio", comp: "Genetic Algorithm Optimizer (customized evolution)", color: "#26de81" },
  { paper: PAPERS.RETIRE_XAI, layer: "06 Portfolio + 07 Risk", comp: "Risk Parity Allocator, XAI Audit Engine", color: "#26de81" },
  { paper: PAPERS.AI_ML_PORT, layer: "06 Portfolio", comp: "Smart Rebalancing Trigger, Covariance Matrix", color: "#26de81" },
  { paper: PAPERS.PRED_MODEL, layer: "06 Portfolio", comp: "Black-Litterman Engine, Forecast-to-Allocation Bridge", color: "#26de81" },
  { paper: PAPERS.RISK_ASSESS, layer: "07 Risk", comp: "Multi-Dimensional Risk Monitor, Stress Test Engine", color: "#FC5C65" },
  { paper: PAPERS.HEDGE, layer: "07 Risk", comp: "ML Hedge Ratio Optimizer, Position Sizer", color: "#FC5C65" },
  { paper: PAPERS.ML_FRAUD, layer: "07 Risk + 04 Agents", comp: "Fraud + Anomaly Detector, Risk Guardian Agent", color: "#FC5C65" },
  { paper: PAPERS.XAI_ROBO, layer: "07 Risk + 10 Interface", comp: "XAI Audit Engine, NL Advisory Interface, Audit Trail", color: "#FC5C65" },
  { paper: PAPERS.SMART_BOT, layer: "08 Execution", comp: "OMS, Broker API Gateway, RPA Automation Layer", color: "#45AAF2" },
  { paper: PAPERS.ROBO_BANK, layer: "10 Interface", comp: "Predictive Analytics, Banking Robo-Adviser Integration", color: "#26C6DA" },
  { paper: PAPERS.ROBO_DL, layer: "10 Interface", comp: "Reporting Agent, Deep Learning Robo-Advisor Layer", color: "#26C6DA" },
  { paper: PAPERS.AI_PFM, layer: "10 Interface", comp: "Personal Finance + Goals Engine", color: "#26C6DA" },
  { paper: PAPERS.PROSTOCK, layer: "10 Interface + 01 Data", comp: "Market Data, Performance Dashboard, UI Patterns", color: "#26C6DA" },
  { paper: PAPERS.FINASSIST, layer: "10 Interface + 04 Agents", comp: "NL Advisory Interface, Platform Architecture", color: "#26C6DA" },
];

export default function App() {
  const [activeLayer, setActiveLayer] = useState(null);
  const [tab, setTab] = useState("arch");

  return (
    <div style={{ background: "#070B12", minHeight: "100vh", color: "#CBD5E1", fontFamily: "'IBM Plex Mono','Courier New',monospace" }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@300;400;600;700&family=IBM+Plex+Sans:wght@400;600;700&display=swap');
        *{box-sizing:border-box;}
        ::-webkit-scrollbar{width:4px;} ::-webkit-scrollbar-track{background:#0D1117;} ::-webkit-scrollbar-thumb{background:#1E293B;border-radius:2px;}
        .lrow:hover{background:rgba(255,255,255,0.022)!important;} .ccard:hover{border-color:rgba(255,255,255,0.14)!important;transform:translateY(-1px);}
        @keyframes fadeIn{from{opacity:0;transform:translateY(5px)}to{opacity:1;transform:translateY(0)}}
        @keyframes pulse{0%,100%{opacity:1}50%{opacity:0.55}}
      `}</style>

      {/* HEADER */}
      <div style={{ padding: "18px 28px 14px", borderBottom: "1px solid rgba(255,255,255,0.05)", background: "linear-gradient(180deg,rgba(255,107,107,0.05) 0%,transparent 100%)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "12px" }}>
          <div>
            <div style={{ fontSize: "9px", letterSpacing: "5px", color: "#475569", marginBottom: "5px" }}>COMPLETE SYSTEM BLUEPRINT · ALL 51 PAPERS MAPPED</div>
            <div style={{ fontFamily: "'IBM Plex Sans',sans-serif", fontSize: "17px", fontWeight: "700", color: "#F8FAFC", letterSpacing: "0.5px" }}>
              AI AUTONOMOUS PORTFOLIO MANAGEMENT SYSTEM
            </div>
            <div style={{ fontSize: "10px", color: "#334155", marginTop: "5px", display: "flex", gap: "16px", flexWrap: "wrap" }}>
              {[["FF6B6B","11 Layers"],["4ECDC4","60 Components"],["FFD93D","51 Research Papers"],["26de81","9 Build Phases"]].map(([c,l])=>(
                <span key={l}><span style={{color:`#${c}`}}>■</span> {l}</span>
              ))}
            </div>
          </div>
          <div style={{ display: "flex", gap: "6px" }}>
            {[{id:"arch",label:"ARCHITECTURE"},{id:"build",label:"BUILD PLAN"},{id:"papers",label:"PAPER MAP"}].map(t=>(
              <button key={t.id} onClick={()=>setTab(t.id)} style={{
                padding:"7px 14px", fontSize:"9px", letterSpacing:"2px",
                border: tab===t.id ? "1px solid rgba(255,107,107,0.6)" : "1px solid rgba(255,255,255,0.07)",
                background: tab===t.id ? "rgba(255,107,107,0.1)" : "rgba(255,255,255,0.02)",
                color: tab===t.id ? "#FF6B6B" : "#475569",
                cursor:"pointer", borderRadius:"4px", transition:"all 0.2s",
              }}>{t.label}</button>
            ))}
          </div>
        </div>
      </div>

      {/* ARCHITECTURE */}
      {tab==="arch" && (
        <div style={{padding:"18px 28px"}}>
          <div style={{display:"flex",gap:"16px",marginBottom:"16px",flexWrap:"wrap",alignItems:"center"}}>
            <span style={{fontSize:"9px",letterSpacing:"3px",color:"#334155"}}>LEGEND:</span>
            {[{c:"#A8E063",l:"PAPER",d:"Research-backed"},{c:"#F59E0B",l:"BUILD",d:"Engineer from scratch"},{c:"#FF6B6B",l:"KEY LAYER",d:"Novel innovation"}].map(x=>(
              <div key={x.l} style={{display:"flex",alignItems:"center",gap:"6px"}}>
                <span style={{fontSize:"9px",padding:"1px 7px",border:`1px solid ${x.c}`,color:x.c,borderRadius:"3px"}}>{x.l}</span>
                <span style={{fontSize:"10px",color:"#334155"}}>{x.d}</span>
              </div>
            ))}
            <span style={{fontSize:"9px",color:"#1E293B",marginLeft:"auto"}}>CLICK ANY LAYER TO EXPAND</span>
          </div>

          <div style={{display:"flex",flexDirection:"column",gap:"3px"}}>
            {layers.map((layer,idx)=>(
              <div key={layer.id} style={{animation:`fadeIn 0.3s ease ${idx*0.035}s both`}}>
                <div className="lrow" onClick={()=>setActiveLayer(activeLayer===layer.id?null:layer.id)} style={{
                  background: activeLayer===layer.id ? layer.glow : layer.special ? "rgba(255,255,255,0.018)" : "rgba(255,255,255,0.01)",
                  border:`1px solid ${activeLayer===layer.id ? layer.border : layer.special ? "rgba(255,255,255,0.08)" : "rgba(255,255,255,0.04)"}`,
                  borderRadius: activeLayer===layer.id ? "8px 8px 0 0" : "6px",
                  padding:"11px 18px", cursor:"pointer",
                  display:"flex", alignItems:"center", gap:"12px", transition:"all 0.18s",
                }}>
                  <span style={{fontSize:"9px",letterSpacing:"2px",color:layer.color,minWidth:"26px",fontWeight:"700",
                    ...(layer.special?{animation:"pulse 2.5s infinite"}:{})
                  }}>{layer.num}</span>
                  <div style={{width:"2px",height:"22px",background:layer.color,borderRadius:"1px",opacity:0.65,flexShrink:0}}/>
                  <div style={{flex:1}}>
                    <div style={{fontSize:"11px",fontWeight:"700",letterSpacing:"1.5px",color:layer.color}}>{layer.label}</div>
                    <div style={{fontSize:"10px",color:"#475569",marginTop:"2px"}}>{layer.subtitle}</div>
                  </div>
                  <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
                    <span style={{fontSize:"9px",color:"#334155",letterSpacing:"1px"}}>{layer.components.length} COMPONENTS</span>
                    {layer.special && <span style={{fontSize:"8px",padding:"1px 7px",border:"1px solid rgba(255,107,107,0.35)",color:"#FF6B6B",borderRadius:"3px"}}>KEY LAYER</span>}
                    <span style={{color:layer.color,fontSize:"18px",lineHeight:1,minWidth:"14px",textAlign:"center"}}>{activeLayer===layer.id?"−":"+"}</span>
                  </div>
                </div>

                {activeLayer===layer.id && (
                  <div style={{
                    border:`1px solid ${layer.border}`, borderTop:"none", borderRadius:"0 0 8px 8px",
                    background:layer.glow, padding:"14px 16px",
                    display:"grid", gridTemplateColumns:"repeat(auto-fill,minmax(270px,1fr))", gap:"10px",
                    animation:"fadeIn 0.2s ease",
                  }}>
                    {layer.components.map((comp,j)=>(
                      <div key={j} className="ccard" style={{
                        background:"rgba(7,11,18,0.85)", border:"1px solid rgba(255,255,255,0.055)",
                        borderRadius:"6px", padding:"12px 13px", transition:"all 0.15s",
                      }}>
                        <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between",gap:"8px",marginBottom:"7px"}}>
                          <span style={{fontSize:"12px",fontWeight:"600",color:"#F1F5F9",fontFamily:"'IBM Plex Sans',sans-serif",lineHeight:"1.35"}}>{comp.name}</span>
                          <span style={{
                            fontSize:"8px",padding:"2px 6px",flexShrink:0,letterSpacing:"1px",
                            border:`1px solid ${comp.tag==="PAPER"?"#A8E063":"#F59E0B"}`,
                            color:comp.tag==="PAPER"?"#A8E063":"#F59E0B", borderRadius:"3px",
                          }}>{comp.tag}</span>
                        </div>
                        <div style={{fontSize:"11px",color:"#64748B",lineHeight:"1.6",marginBottom:"8px"}}>{comp.desc}</div>
                        {comp.papers&&comp.papers.length>0&&(
                          <div style={{marginBottom:"7px"}}>
                            {comp.papers.map((p,k)=>(
                              <div key={k} style={{
                                fontSize:"9px",color:"#1E3A2F",background:"rgba(38,222,129,0.06)",
                                border:"1px solid rgba(38,222,129,0.1)",borderRadius:"3px",
                                padding:"2px 6px",marginBottom:"3px",lineHeight:"1.4",
                              }}>📄 {p}</div>
                            ))}
                          </div>
                        )}
                        {comp.libs&&comp.libs.length>0&&(
                          <div style={{display:"flex",flexWrap:"wrap",gap:"4px"}}>
                            {comp.libs.map((lib,k)=>(
                              <span key={k} style={{fontSize:"9px",padding:"1px 6px",background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:"3px",color:"#475569"}}>{lib}</span>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {idx<layers.length-1&&(
                  <div style={{textAlign:"center",color:"#1E293B",fontSize:"11px",lineHeight:"1.2",padding:"1px 0",userSelect:"none"}}>▼</div>
                )}
              </div>
            ))}
          </div>

          {/* Bottom boxes */}
          <div style={{marginTop:"20px",display:"grid",gridTemplateColumns:"1fr 1fr",gap:"12px"}}>
            <div style={{padding:"14px 18px",border:"1px solid rgba(252,92,101,0.2)",background:"rgba(252,92,101,0.04)",borderRadius:"8px"}}>
              <div style={{fontSize:"9px",letterSpacing:"3px",color:"#FC5C65",marginBottom:"10px"}}>⚠ NOT IN ANY PAPER — YOU MUST ENGINEER THESE</div>
              {[["Backtesting Engine","VectorBT / Zipline Reloaded"],["Data Infrastructure","TimescaleDB + Kafka + Redis"],["Task Orchestration","Airflow / Prefect"],["ML Experiment Tracking","MLflow / Weights & Biases"],["Broker Integration","Zerodha Kite / Alpaca / IBKR"],["Kill Switch + Ops Watchdog","Custom daemon + PagerDuty"]].map(([n,l],i)=>(
                <div key={i} style={{display:"flex",justifyContent:"space-between",fontSize:"10px",marginBottom:"5px"}}>
                  <span style={{color:"#94A3B8"}}>{n}</span>
                  <span style={{color:"#475569"}}>{l}</span>
                </div>
              ))}
            </div>
            <div style={{padding:"14px 18px",border:"1px solid rgba(199,125,255,0.2)",background:"rgba(199,125,255,0.04)",borderRadius:"8px"}}>
              <div style={{fontSize:"9px",letterSpacing:"3px",color:"#C77DFF",marginBottom:"10px"}}>★ THE KEY UPGRADE — SELF-IMPROVING MULTI-AGENT</div>
              <div style={{fontSize:"11px",color:"#94A3B8",lineHeight:"1.8"}}>
                The <span style={{color:"#F1F5F9",fontWeight:"600"}}>Self-Improving Multi-Agent Framework</span> paper is the architectural leap that transforms this from a static pipeline into a living system. Agents specialize, compete, self-evaluate, and evolve. Models retrain when they underperform. Strategies mutate when market regimes shift.
                <br/><br/>
                <span style={{color:"#C77DFF"}}>This is what separates a research prototype from a production-grade autonomous system.</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* BUILD PLAN */}
      {tab==="build" && (
        <div style={{padding:"18px 28px"}}>
          <div style={{fontSize:"10px",color:"#475569",letterSpacing:"3px",marginBottom:"18px"}}>RECOMMENDED BUILD SEQUENCE — NEVER SKIP OR REORDER PHASES</div>
          <div style={{display:"flex",flexDirection:"column",gap:"8px"}}>
            {buildPhases.map((p,i)=>(
              <div key={i} style={{
                display:"grid", gridTemplateColumns:"86px 1fr 220px", gap:"18px",
                alignItems:"flex-start", padding:"14px 18px",
                background:"rgba(255,255,255,0.012)",
                border:"1px solid rgba(255,255,255,0.05)",
                borderLeft:`3px solid ${p.color}`,
                borderRadius:"0 6px 6px 0",
                animation:`fadeIn 0.3s ease ${i*0.06}s both`,
              }}>
                <div>
                  <div style={{fontSize:"10px",color:p.color,fontWeight:"700",letterSpacing:"1px"}}>{p.phase}</div>
                  <div style={{fontSize:"9px",color:"#334155",marginTop:"2px"}}>WK {p.weeks}</div>
                  <div style={{width:"26px",height:"26px",borderRadius:"50%",border:`2px solid ${p.color}`,display:"flex",alignItems:"center",justifyContent:"center",fontSize:"10px",color:p.color,fontWeight:"700",marginTop:"8px"}}>{i+1}</div>
                </div>
                <div>
                  <div style={{fontSize:"13px",fontWeight:"700",color:"#F1F5F9",fontFamily:"'IBM Plex Sans',sans-serif",marginBottom:"10px"}}>{p.title}</div>
                  <div style={{display:"flex",flexWrap:"wrap",gap:"6px"}}>
                    {p.items.map((item,j)=>(
                      <span key={j} style={{fontSize:"10px",padding:"3px 10px",background:"rgba(255,255,255,0.03)",border:"1px solid rgba(255,255,255,0.07)",borderRadius:"4px",color:"#94A3B8"}}>{item}</span>
                    ))}
                  </div>
                </div>
                <div style={{padding:"10px 12px",background:`rgba(255,255,255,0.03)`,border:`1px solid ${p.color}22`,borderRadius:"6px"}}>
                  <div style={{fontSize:"9px",color:"#475569",letterSpacing:"1px",marginBottom:"4px"}}>DELIVERABLE</div>
                  <div style={{fontSize:"10px",color:"#94A3B8",lineHeight:"1.55"}}>{p.deliverable}</div>
                </div>
              </div>
            ))}
          </div>
          <div style={{marginTop:"18px",padding:"14px 18px",border:"1px solid rgba(245,158,11,0.22)",background:"rgba(245,158,11,0.04)",borderRadius:"8px"}}>
            <div style={{fontSize:"9px",letterSpacing:"3px",color:"#F59E0B",marginBottom:"10px"}}>⚡ THREE GOLDEN RULES FOR GOING LIVE</div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"14px"}}>
              {[
                ["90-day paper trading minimum","If the system can't beat a passive index in shadow mode, it won't with real capital either."],
                ["Start with 1% of total capital","Scale only as confidence builds: 1% → 5% → 10% → full allocation over months."],
                ["Stress-test kill switch first","Before live, simulate a crash. Verify the system halts cleanly and positions flatten."],
              ].map(([title,desc],i)=>(
                <div key={i}>
                  <div style={{fontSize:"11px",color:"#F59E0B",fontWeight:"700",marginBottom:"5px"}}>{title}</div>
                  <div style={{fontSize:"10px",color:"#64748B",lineHeight:"1.6"}}>{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* PAPER MAP */}
      {tab==="papers" && (
        <div style={{padding:"18px 28px"}}>
          <div style={{fontSize:"10px",color:"#475569",letterSpacing:"3px",marginBottom:"18px"}}>
            ALL {paperMap.length} PAPERS → MAPPED TO EXACT SYSTEM COMPONENTS
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(330px,1fr))",gap:"7px"}}>
            {paperMap.map((item,i)=>(
              <div key={i} style={{
                display:"flex", gap:"10px", padding:"9px 12px",
                background:"rgba(255,255,255,0.01)",
                border:"1px solid rgba(255,255,255,0.045)",
                borderLeft:`3px solid ${item.color}`,
                borderRadius:"0 5px 5px 0",
                animation:`fadeIn 0.22s ease ${i*0.015}s both`,
              }}>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{fontSize:"10px",color:"#94A3B8",lineHeight:"1.4",marginBottom:"5px",fontStyle:"italic"}}>
                    📄 {item.paper}
                  </div>
                  <div style={{display:"flex",gap:"7px",flexWrap:"wrap",alignItems:"center"}}>
                    <span style={{fontSize:"9px",padding:"1px 6px",border:`1px solid ${item.color}44`,color:item.color,borderRadius:"3px",whiteSpace:"nowrap"}}>{item.layer}</span>
                    <span style={{fontSize:"9px",color:"#475569"}}>→ {item.comp}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{marginTop:"16px",padding:"12px 16px",border:"1px solid rgba(255,255,255,0.05)",background:"rgba(255,255,255,0.01)",borderRadius:"6px",fontSize:"10px",color:"#334155",lineHeight:"1.6"}}>
            Note: Some papers map to multiple components across layers — this is intentional. The best papers (like the Multi-Agent Framework, Wealth Management Review, and Evoport) contribute foundational principles that appear throughout the system.
          </div>
        </div>
      )}
    </div>
  );
}
