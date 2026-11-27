import { mkdirSync, writeFileSync } from 'node:fs';

// Business activities from the resume project backgrounds; no implementation map.
const flows = {
  hospital: {
    title: '医院健康咨询平台 · 业务流程',
    lanes: ['患者咨询与需求判断', '按需提供健康服务', '服务审核与结果交付'],
    nodes: [
      [0,0,'request','frontend','患者提出健康问题','描述症状或提交药品资料'],
      [0,1,'context','backend','了解患者情况','补充症状、病史与既往信息'],
      [0,2,'need','security','判断风险与服务需求','优先识别紧急症状'],
      [0,3,'urgent','security','紧急就医提示','发现急症时优先提示就医'],
      [1,2,'triage','backend','分诊咨询','症状补问与科室推荐'],
      [1,3,'medicine','backend','用药信息咨询','了解药品与用药注意事项'],
      [1,4,'education','backend','健康科普与就医指引','健康知识、就医流程与服务'],
      [2,2,'check','security','检查服务答复','核对依据、风险与服务边界'],
      [2,3,'human','security','转交人工复核','高风险或依据不足时介入'],
      [2,4,'result','frontend','患者获得服务结果','就医建议、用药信息或科普'],
      [2,5,'record','database','保留咨询记录','记录答复依据与处理过程'],
    ],
    edges: [['request','context'],['context','need'],['need','urgent','紧急症状'],['need','triage','分诊需求'],['need','medicine','用药需求'],['need','education','科普或指引'],['triage','check'],['medicine','check'],['education','check'],['check','human','需人工介入'],['check','result','审核通过'],['human','result'],['result','record']],
    path: ['request','context','need','triage','check','result','record'],
    cards: [
      ['cyan','项目背景','服务医院互联网医疗与患者健康咨询场景。','将分诊、用药咨询、健康科普及就医指引集中到一个服务入口。'],
      ['rose','业务规则','急症优先提示就医；用药答复关注过敏、禁忌及相互作用。','高风险或依据不足时转人工，不以咨询结果替代诊断或处方。'],
      ['emerald','业务价值','帮助患者了解就医方向与健康信息，减少重复咨询。','保留处理依据与历史记录，便于服务追溯和后续咨询。'],
    ],
  },
  herbs: {
    title: '草本通 · 中医药知识服务业务流程',
    lanes: ['中药材知识准备', '用户查询与知识答复', '补充服务与连续咨询'],
    nodes: [
      [0,0,'material','external','汇集中药与方剂资料','整理分散的药材知识'],
      [0,1,'relations','backend','梳理药材知识关系','药材、功效、来源与方剂组成'],
      [0,2,'reference','database','形成统一知识资料','供咨询时核对相关事实'],
      [1,0,'question','frontend','用户提出问题','例如：某药材有什么功效'],
      [1,1,'need','backend','理解本次咨询','结合前文明确追问对象'],
      [1,2,'subject','security','确认药材或方剂','将口语名称对应到标准名称'],
      [1,3,'lookup','backend','查阅相关知识','查来源、功效或组成关系'],
      [1,4,'answer','frontend','提供知识答复','围绕用户问题组织说明'],
      [1,5,'followup','frontend','用户继续追问','沿用已明确的药材或方剂'],
      [2,1,'general','backend','回应通用问题','非中医药知识需求另行答复'],
    ],
    edges: [['material','relations'],['relations','reference'],['reference','lookup'],['question','need'],['need','subject','中医药问题'],['subject','lookup'],['lookup','answer'],['answer','followup'],['followup','need','补充提问'],['need','general','通用问题']],
    path: ['question','need','subject','lookup','answer','followup'],
    cards: [
      ['cyan','项目背景','面向药通网的中药材知识服务，解决资料分散和查找困难。','用户可以直接提问，无需先熟悉专业名称或资料结构。'],
      ['emerald','服务范围','支持药材来源、药材功效与方剂组成三类知识查询。','把日常说法对应到标准名称，减少因称呼差异造成的查询偏差。'],
      ['violet','连续咨询体验','追问时延续上一轮的药材或方剂，减少反复说明。','按简历中的知识服务主业务呈现，不纳入内容发布扩展。'],
    ],
  },
  commerce: {
    title: '合肥 i 百大 · 电商客服业务流程',
    lanes: ['顾客咨询与需求确认', '按业务类型处理诉求', '答复交付与服务改进'],
    nodes: [
      [0,0,'request','frontend','顾客发起咨询','商品、订单、物流或售后问题'],
      [0,1,'need','backend','确认顾客诉求','结合前文核对订单与已知情况'],
      [0,2,'category','security','判断服务类型','选择相应的业务处理路径'],
      [1,2,'product','backend','解答商品问题','查商品资料与常见问答'],
      [1,3,'order','backend','查询订单与物流','核对订单归属和当前状态'],
      [1,4,'aftersales','backend','处理退款退货咨询','核对订单与售后政策'],
      [1,5,'complaint','backend','受理投诉或人工诉求','提供人工服务与工单入口'],
      [2,2,'check','security','判断依据是否充分','核对业务事实与政策要求'],
      [2,3,'human','security','转交人工客服','资料不足或需要人工处理'],
      [2,4,'answer','frontend','交付答复与可选操作','说明来源，必要时请顾客确认'],
      [2,5,'feedback','database','复盘问题并完善知识','收集未解决问题与顾客反馈'],
    ],
    edges: [['request','need'],['need','category'],['category','product','商品咨询'],['category','order','订单或物流'],['category','aftersales','退款退货'],['category','complaint','投诉或人工'],['product','check'],['order','check'],['aftersales','check'],['complaint','human'],['check','human','依据不足'],['check','answer','依据充分'],['human','answer','人工处理'],['answer','feedback']],
    path: ['request','need','category','product','check','answer','feedback'],
    cards: [
      ['cyan','项目背景','服务合肥百货大楼电商的商品咨询、订单查询与售后服务。','缓解高频重复咨询，让顾客更快获得业务答复与服务入口。'],
      ['amber','业务规则','退款退货先核对订单与政策，避免无依据的售后承诺。','建工单或退款等操作先确认；订单不明确时请顾客补充或选择。'],
      ['emerald','服务闭环','无法可靠答复时转人工，并记录未解决的问题。','相似问题归并后经人工审核完善知识，供后续客服服务使用。'],
    ],
  },
  enterprise: {
    title: '企知云枢 · 企业知识与员工考核业务流程',
    lanes: ['企业知识准备与补充核对', '员工日常知识服务', '员工培训与考核'],
    nodes: [
      [0,3,'material','database','汇集企业知识资料','制度、业务手册与培训资料'],
      [0,4,'supplement','backend','补充查阅相关资料','依据不足时继续核对'],
      [1,0,'request','frontend','员工发起服务需求','提问、查资料或参加考核'],
      [1,1,'need','backend','明确问题与资料范围','结合追问或附图理解需求'],
      [1,2,'service','security','选择业务服务','日常咨询或培训考核'],
      [1,3,'lookup','backend','查阅制度与业务信息','知识问答、主题总结或数据查询'],
      [1,4,'check','security','检查答复依据','核对是否相关、完整和可信'],
      [1,5,'answer','frontend','提供可追溯答复','附来源；未覆盖时说明局限'],
      [2,2,'scope','backend','确定考核资料与范围','选定知识库或指定学习资料'],
      [2,3,'exam','backend','组织试题并检查','题目与答案合格后进入答题'],
      [2,4,'score','backend','员工答题与评分','检查作答并形成评分结果'],
      [2,5,'record','database','保存考核记录','保留答题与评分结果'],
    ],
    edges: [['request','need'],['need','service'],['service','lookup','日常咨询'],['material','lookup'],['lookup','check'],['check','supplement','依据不足'],['supplement','lookup','补充核对'],['check','answer','核对后答复'],['service','scope','培训考核'],['scope','exam'],['exam','score'],['score','record']],
    path: ['request','need','service','lookup','check','answer'],
    cards: [
      ['cyan','项目背景','企业制度、业务手册与培训资料分散，员工查找和理解成本高。','统一提供内部知识咨询、资料总结和业务数据查询服务。'],
      ['amber','知识服务规则','答复需有相关资料支撑；依据不足时补充查阅并检查。','附来源便于核对，资料未覆盖时明确说明，不编造结论。'],
      ['violet','培训考核价值','围绕指定资料生成单选、判断和简答题，完成答题与评分。','保存考核记录，减少人工组题、阅卷及重复制度咨询工作。'],
    ],
  },
  research: {
    title: '抑郁倾向辅助识别系统 · 业务使用流程',
    lanes: ['使用者提交待分析资料', '按使用方式开展文本分析', '结果查看与批量整理'],
    nodes: [
      [0,0,'submission','frontend','提交用户文本资料','昵称、性别、简介与多条推文'],
      [0,1,'mode','security','选择分析方式','单条分析或批量分析'],
      [1,1,'single','backend','分析单个用户','整理该用户的相关文本'],
      [1,2,'batch','backend','分析多个用户','逐个处理待分析用户资料'],
      [1,3,'analysis','backend','识别文本中的倾向','综合多条内容形成用户级结果'],
      [2,3,'result','frontend','查看辅助识别结果','显示是否存在抑郁倾向'],
      [2,4,'interpretation','frontend','查看可视化与解释','结合展示信息理解分析结果'],
      [2,5,'export','database','导出批量结果','便于汇总、整理与研究分析'],
    ],
    edges: [['submission','mode'],['mode','single','单条'],['mode','batch','批量'],['single','analysis'],['batch','analysis'],['analysis','result'],['result','interpretation'],['interpretation','export']],
    path: ['submission','mode','single','analysis','result','interpretation','export'],
    cards: [
      ['cyan','项目背景','本科毕业设计，面向社交媒体文本中的抑郁倾向辅助识别。','结合个人简介及多条推文，按用户而非单条推文形成分析结果。'],
      ['emerald','使用场景','支持单个用户分析，也支持批量分析与结果导出。','较长文本分段分析后综合判断，减少直接截断造成的信息遗漏。'],
      ['rose','结果使用边界','展示文本中的倾向分类与辅助解释，供研究和结果整理使用。','文本分析结果不等同于临床诊断，不延伸为治疗或医疗干预流程。'],
    ],
  },
};

mkdirSync('docs/flows', { recursive: true });
mkdirSync('public/flows', { recursive: true });
for (const [id, flow] of Object.entries(flows)) {
  const spec = {
    schema_version: 2, diagram_type: 'workflow',
    meta: { title: flow.title, locale: 'zh-CN', quality_profile: 'showcase', legend: { entries: {
      frontend: { label: '用户参与与结果' }, backend: { label: '业务处理' },
      database: { label: '业务资料与记录' }, security: { label: '业务判断与审核' }, external: { label: '资料来源' },
    } } },
    lanes: flow.lanes.map((label, i) => ({ id: `business${i}`, label })), mainPath: flow.path,
    nodes: flow.nodes.map(([lane,col,nodeId,type,label,sublabel]) => ({ id: nodeId, lane: `business${lane}`, col, type, label, sublabel, width: 148 })),
    // Consecutive unlabelled steps already describe the transition in business terms.
    edges: flow.edges.map(([from,to,label], i) => ({ id: `business_link_${i}`, from, to, ...(label ? {label} : {}) })),
    cards: flow.cards.map(([dot,title,...items]) => ({dot,title,items})),
  };
  writeFileSync(`docs/flows/${id}.json`, JSON.stringify(spec, null, 2) + '\n');
}

