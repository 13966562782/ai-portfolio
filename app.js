const projects = [
  {flow:'hospital', category:'医疗', title:'中科庚玖医院 AI 医疗智能体健康咨询平台', date:'2025.12 — 2026.09', summary:'将健康咨询分流到智能分诊、用药咨询与服务指引，并统一执行安全审核。分诊时先识别高风险症状，再补问与科室推荐有关的信息。用药咨询则从处方中提取药品，结合过敏史检查用药风险。', tags:['FastAPI','ReAct','OCR / VLM','RAGAS','Redis','ChromaDB'], metric:'红旗症状召回率 96.5%', work:['负责三个核心工作流的设计与研发，对接 Policy Router、上下文构建和 SafetyAgent。','分诊链路使用规则引擎识别红旗症状，再由 TriageAgent 完成补问、风险判断和科室推荐。','用药链路通过 OCR/VLM 和 BERT-CRF 解析处方及药品信息，检索知识后执行禁忌、过敏史和相互作用校验。','健康科普链路结合 FAQ Key、Redis 高频缓存和知识检索。'], results:['自建分诊测试集红旗症状召回率为 96.5%，科室推荐准确率为 91.8%。','用药知识离线评测 Recall@5 为 93.6%，证据忠实度为 94.1%。']},
  {flow:'herbs', category:'医疗', title:'草本通 · 中医药知识图谱问答系统', date:'2025.04 — 2025.12', summary:'支持药材来源、功效和方剂组成查询，并利用会话历史理解多轮追问。例如，用户查完一个方剂后再问“它由哪些药材组成”，系统会结合上一轮提到的方剂查询图谱。', tags:['LangGraph','Neo4j','Cypher','BGE','FAISS','Streamlit'], metric:'图谱覆盖 6 类节点', work:['将中药与方剂资料抽取为结构化实体和关系，构建 Neo4j 图谱。','使用 LangGraph 编排问题改写、意图识别、实体抽取、图谱查询和答案生成。','使用 BGE 与 FAISS 匹配实体，通过 EXPLAIN 校验生成的 Cypher，使用 FastAPI 封装流式接口。'], results:['98 条结构化样本包含 2,397 个实体条目与 2,367 个关系条目。','单轮评测使用 120 道题，实体匹配 Top-1 准确率目标为 90%，端到端回答准确率目标为 88%。','多轮评测使用 40 组对话，指代识别准确率目标为 85%，首个回答片段 P95 响应时间目标为 6 秒以内。']},
  {flow:'commerce', category:'电商', title:'合肥 i 百大电商智能体客服决策平台', date:'2024.05 — 2025.04', summary:'将商品咨询、订单查询和售后服务编排为可控流程，证据不足时转人工。例如，处理售后问题时，系统先查询订单，再匹配适用的售后政策，客服可以回看回答引用的条款。', tags:['LangGraph','Milvus','BM25','RRF','BGE-Reranker','Langfuse'], metric:'离线检索 Recall@5 98%', work:['建立商品、物流和售后政策资料的切分、向量化和混合检索链路。','参与意图识别、订单查询、政策匹配和回答生成的 LangGraph 编排。','设计生成前证据门禁，保留引用和判定依据。用滑动窗口、异步摘要和工具结果裁剪管理多轮上下文。'], results:['自建 300 题评估集的 240 道可回答问题中，Recall@5 为 98%，MRR 为 89.4%，答案覆盖度为 97%。','门禁评测误放率为 0%，误拦率为 15%。']},
  {flow:'enterprise', category:'企业知识', title:'合肥百货大楼企业多链路知识中枢', date:'2023.10 — 2024.05', summary:'为企业制度与培训资料构建带查询纠正、答案反思和引用溯源的 Agentic RAG。检索制度条款时，同时按关键词和语义召回文档；如果候选段落不足以回答问题，就补充检索，并在生成后检查引用。', tags:['LangChain','Elasticsearch','CRAG','HyDE','Asyncio','SSE'], metric:'离线回答可接受率 80.6% 至 91.9%', work:['参与 Router、Planner、Grader、Corrector、Reflector 等问答节点的开发。','负责多格式资料解析入库，实现 Elasticsearch BM25 与向量 kNN 并行召回及 RRF 融合。','通过 LLM-as-Judge 评分触发补充检索，生成后检查引用有效性。参与员工培训组题、评分和考核记录管理。'], results:['文档问答离线评测 Recall@8 为 91.3%，引用准确率为 96.3%。','检索纠正和答案反思使离线回答可接受率从 80.6% 提升至 91.9%。']},
  {flow:'research', category:'个人研究', title:'基于 BERT+BiLSTM 与随机森林的抑郁倾向检测系统', date:'本科毕业设计 · 个人项目', summary:'对比中文社交媒体文本分类模型，使用滑动窗口减少长文本截断带来的信息损失。把长帖切成相互重叠的片段，分别预测后再汇总，并与随机森林基线对比。', tags:['PyTorch','BERT','BiLSTM','随机森林','Flask','Streamlit'], metric:'深度模型测试集准确率 92.67%', work:['实现 BERT+BiLSTM 分类模型和 TF-IDF+随机森林基线，使用特征重要性辅助解释。','以 256 Token 窗口与 128 Token 步长处理长文本，并聚合分段预测。','统一预测服务层，由 Flask API、Streamlit 和命令行复用，支持批量预测与 CSV 导出。'], results:['BERT+BiLSTM 在测试集的准确率为 92.67%，抑郁类别 F1 为 92.54%。']}
];
const demoCases = {
  knowledge: {
    query: '签收后如何申请退货？',
    steps: [
      ['输入问题', '用户提交退货问题，等待路由判断。'],
      ['识别意图', 'Router 将问题归为售后政策咨询，选择知识检索。'],
      ['检索证据', '示例知识库返回《退货指引》，其中列出了申请入口。'],
      ['生成与审核', '核对指引后回答：“打开订单详情，选择申请售后，再填写退货原因。”']
    ]
  },
  order: {
    query: '我的订单 DEMO-1024 发货了吗？',
    steps: [
      ['输入问题', '用户提供订单编号，希望查询物流状态。'],
      ['识别意图', 'Router 识别出订单状态查询，选择订单工具。'],
      ['调用工具', '示例订单工具查询 DEMO-1024，返回状态“已发货”。'],
      ['生成与审核', '核对返回的编号和状态后回答：“订单 DEMO-1024 已发货。”']
    ]
  }
};
const skills = [
  ['Agent 工作流','LangGraph、LangChain、StateGraph、工具调用、条件路由、人工介入、重试与降级。'],
  ['RAG 与知识图谱','BM25 与向量混合召回、RRF、Reranker、Query Rewriting、HyDE、CRAG、Neo4j。'],
  ['后端与服务化','Python、FastAPI、Pydantic、HTTPX、Asyncio、SSE、Docker、Git。'],
  ['模型接入与结构化输出','LLM、VLM、Embedding、Prompt Engineering、Function Calling 和上下文管理。'],
  ['评测与安全','RAGAS、Recall、MRR、Faithfulness、证据门禁、低置信拒答与数据隔离。'],
  ['数据与原型开发','MySQL、PostgreSQL、Redis、Elasticsearch、Milvus、ChromaDB、Dify、Coze。']
];
const byId = id => document.getElementById(id);
function markupForTags(tags) {
  return '<div class="tags">' + tags.map(tag => '<span>' + tag + '</span>').join('') + '</div>';
}
function addToggles(container, labels, onSelect) {
  const buttons = labels.map((label, index) => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'toggle';
    button.textContent = label;
    button.addEventListener('click', () => select(index));
    container.append(button);
    return button;
  });
  function select(index) {
    buttons.forEach((button, position) => button.setAttribute('aria-pressed', position === index));
    onSelect(index);
  }
  select(0);
}
const dialog = byId('detail');
function showProject(project) {
  byId('detail-category').textContent = project.category + ' · ' + project.date;
  byId('detail-title').textContent = project.title;
  const list = values => '<ul>' + values.map(value => '<li>' + value + '</li>').join('') + '</ul>';
  byId('detail-body').innerHTML = '<p>' + project.summary + '</p>' + markupForTags(project.tags) +
    '<h3>业务流程</h3><img class="project-flow" src="flows/' + project.flow + '.svg" alt="' + project.title + '业务流程图">' +
    '<h3>项目职责</h3>' + list(project.work) + '<h3>交付与评测</h3>' + list(project.results);
  dialog.scrollTop = 0;
  dialog.showModal();
}
dialog.addEventListener('click', event => {
  if (event.target !== dialog) return;
  const bounds = dialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right ||
      event.clientY < bounds.top || event.clientY > bounds.bottom) dialog.close();
});
const categories = ['全部', ...new Set(projects.map(project => project.category))];
addToggles(byId('filters'), categories, index => {
  const visible = index === 0 ? projects : projects.filter(project => project.category === categories[index]);
  byId('projects-grid').replaceChildren(...visible.map(project => {
    const card = document.createElement('article');
    card.className = 'card';
    card.innerHTML = '<p class="kicker">' + project.category + '</p><h3>' + project.title + '</h3><p>' +
      project.summary + '</p><p class="metric">' + project.metric + '</p>' + markupForTags(project.tags.slice(0, 3)) +
      '<button class="secondary" type="button">查看项目详情</button>';
    const button = card.querySelector('button');
    button.setAttribute('aria-label', '查看项目详情：' + project.title);
    button.addEventListener('click', () => showProject(project));
    return card;
  }));
});
let demoCase = 'knowledge';
let demoStep = 0;
const nodeButtons = document.querySelectorAll('.route-art button');
const stepButtons = demoCases.knowledge.steps.map((_, index) => {
  const button = document.createElement('button');
  button.type = 'button';
  button.className = 'toggle';
  button.addEventListener('click', () => renderDemo(index));
  byId('steps').append(button);
  return button;
});
function renderDemo(index) {
  demoStep = index;
  const {query, steps} = demoCases[demoCase];
  byId('demo-query').textContent = '示例提问 · ' + query;
  byId('step-title').textContent = (index + 1) + ' / 4　' + steps[index][0];
  byId('step-desc').textContent = steps[index][1];
  byId('demo-next').textContent = index === 3 ? '重新演示 ↺' : '下一步 →';
  const activeNode = ['query', 'router', demoCase, demoCase][index];
  nodeButtons.forEach(button => button.setAttribute('aria-pressed', button.dataset.node === activeNode));
  stepButtons.forEach((button, i) => {
    button.textContent = steps[i][0];
    button.setAttribute('aria-pressed', i === index);
  });
}
nodeButtons.forEach(button => button.addEventListener('click', () => {
  const node = button.dataset.node;
  if (node === 'query') return renderDemo(0);
  if (node === 'router') return renderDemo(1);
  demoCase = node;
  renderDemo(2);
}));
byId('demo-next').addEventListener('click', () => renderDemo((demoStep + 1) % 4));
renderDemo(0);
byId('skill-list').innerHTML = skills.map(([title, detail]) =>
  '<details><summary>' + title + '</summary><p>' + detail + '</p></details>').join('');
byId('copy').addEventListener('click', async () => {
  const address = byId('email').getAttribute('href').slice(7);
  try {
    await navigator.clipboard.writeText(address);
    byId('copy-status').textContent = '邮箱已复制';
  } catch {
    byId('copy-status').textContent = '邮箱 ' + address;
  }
});
