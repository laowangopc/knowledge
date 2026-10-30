# 开源知识仓库

<nav class="reading-context" aria-label="当前位置"><a href="/system/">知识体系</a><span aria-hidden="true"> / </span><a href="/system/learning">08 学习与实践资料</a><span aria-hidden="true"> / </span><span>资源与说明</span></nav>

<div class="anchor-strip">
  <a href="#ai-pm-公开课程">AI PM 公开课程</a>
  <a href="#aima-经典-ai">AIMA 经典 AI</a>
  <a href="#系统性-ai-ml-入门">系统性 AI/ML 入门</a>
  <a href="#llm-与大模型">LLM 与大模型</a>
  <a href="#agent、rag、mcp">Agent、RAG、MCP</a>
  <a href="#视觉、图谱与工程测量">视觉、图谱与工程测量</a>
</div>

<figure class="visual-figure">
  <a href="/visuals/open-source-learning-map.svg" target="_blank" rel="noopener" aria-label="打开示意图大图"><img src="/visuals/open-source-learning-map.svg" alt="开源 AI 资源从课程、参考实现到应用框架和评估工具的学习地图"></a>
  <figcaption class="visual-caption">按课程理解原理、用参考实现验证概念、再进入应用框架和评估工具，避免陷入仓库清单。</figcaption>
</figure>

本页是配套资源索引，不承担核心论证。先在[知识体系](/system/)确定自己要理解的问题，再选择下列材料；没有开发需求时，无需安装仓库或运行代码。公开可读、开源许可和适合本项目使用是三个不同判断，采用时分别核验。

## AI PM 公开课程

| 资料 | 适合读者 | 建议阅读 | 本站对应 |
|---|---|---|---|
| [Berkeley CS188 Textbook](https://inst.eecs.berkeley.edu/~cs188/textbook/) | 想理解经典 AI 骨架的 PM | Search、CSP、MDP/RL、Bayes Nets、Machine Learning | AIMA、搜索、概率、规划 |
| [Stanford CS221](https://cs221.stanford.edu/) | 想建立 AI 技术地图的 PM | 课程主页、syllabus、lecture topics | 问题判别、AIMA 主线 |
| [Google Machine Learning Crash Course](https://developers.google.com/machine-learning/crash-course) | 机器学习入门 PM | 数据、训练、泛化、分类、评估 | 机器学习基础、评估风险 |
| [3Blue1Brown Neural Networks](https://www.3blue1brown.com/topics/neural-networks) | 想直观理解神经网络的非算法读者 | 神经网络、梯度下降、反向传播 | 深度学习、LLM 前置基础 |

## AIMA 经典 AI

| 仓库 | 学习内容 | 本站对应 |
|---|---|---|
| [felixzhu97/artificial-intelligence-guide](https://github.com/felixzhu97/artificial-intelligence-guide) | AIMA 第四版章节导读、代码 demo 和学习资料 | AIMA 框架、搜索、逻辑、规划 |
| [aimacode/aima-python](https://github.com/aimacode/aima-python) | AIMA 官方 Python 参考实现 | 搜索、CSP、逻辑、MDP、RL |
| [aimacode/aima-exercises](https://github.com/aimacode/aima-exercises) | AIMA 习题资源 | 练习与自测 |
| [aimacode/aima-pseudocode](https://github.com/aimacode/aima-pseudocode) | 书中伪代码对应资源 | 算法对照学习 |

## 系统性 AI/ML 入门

| 仓库 | 学习内容 | 本站对应 |
|---|---|---|
| [microsoft/ai-for-beginners](https://github.com/microsoft/ai-for-beginners) | AI 基础课程 | 基础与关系 |
| [microsoft/generative-ai-for-beginners](https://github.com/microsoft/generative-ai-for-beginners) | 生成式 AI 入门 | LLM 与 Agent |
| [josephmisiti/awesome-machine-learning](https://github.com/josephmisiti/awesome-machine-learning) | 机器学习资源索引 | Python 库索引 |
| [GokuMohandas/Made-With-ML](https://github.com/GokuMohandas/Made-With-ML) | ML 项目流程 | 应用与方案模式 |

## LLM 与大模型

| 仓库 | 学习内容 | 本站对应 |
|---|---|---|
| [rasbt/LLMs-from-scratch](https://github.com/rasbt/LLMs-from-scratch) | 从零构建 LLM | LLM 训练机制 |
| [HandsOnLLM/Hands-On-Large-Language-Models](https://github.com/HandsOnLLM/Hands-On-Large-Language-Models) | LLM notebook | RAG、微调与部署 |
| [huggingface/transformers](https://github.com/huggingface/transformers) | 模型推理和训练入口 | 模型与训练 |
| [huggingface/peft](https://github.com/huggingface/peft) | LoRA/PEFT | 微调 |

## Agent、RAG、MCP

| 仓库 | 学习内容 | 本站对应 |
|---|---|---|
| [microsoft/ai-agents-for-beginners](https://microsoft.github.io/ai-agents-for-beginners/) | Agent 基础课程 | Agent 架构 |
| [Shubhamsaboo/awesome-llm-apps](https://github.com/Shubhamsaboo/awesome-llm-apps) | LLM/RAG/Agent 应用模板 | 方案模式 |
| [Danielskry/Awesome-RAG](https://github.com/Danielskry/Awesome-RAG) | RAG 资源索引 | RAG 与知识图谱 |
| [dair-ai/Prompt-Engineering-Guide](https://github.com/dair-ai/Prompt-Engineering-Guide) | Prompt 和上下文材料 | 上下文工程 |
| [langgenius/dify](https://github.com/langgenius/dify) | LLM 应用平台 | Agent 编排平台 |

## 视觉、图谱与工程测量

| 仓库 | 学习内容 | 本站对应 |
|---|---|---|
| [opencv/opencv](https://github.com/opencv/opencv) | 计算机视觉工程基础 | 计算机视觉与 OpenCV |
| [ultralytics/ultralytics](https://github.com/ultralytics/ultralytics) | YOLO 检测/分割 | 定性视觉 |
| [facebookresearch/detectron2](https://github.com/facebookresearch/detectron2) | 检测和分割框架 | 视觉模型 |
| [dicengine/dice](https://github.com/dicengine/dice) / [Geod-Geom/py2DIC](https://github.com/Geod-Geom/py2DIC) | DIC 工具 | DIC |
| [OpenPIV/openpiv-python](https://github.com/OpenPIV/openpiv-python) / [Shrediquette/PIVlab](https://github.com/Shrediquette/PIVlab) | PIV 工具 | PIV |
| [RDFLib/rdflib](https://github.com/RDFLib/rdflib) / [networkx/networkx](https://github.com/networkx/networkx) | 图谱和图算法 | 知识图谱 |

## 复用原则

本站不复制大段第三方内容，而是用原创中文讲解建立导航，再把开源仓库作为延伸阅读、课程、notebook 和代码入口。
