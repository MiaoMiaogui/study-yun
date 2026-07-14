// 内容数据层（与 RN 端 src/data/content.ts 保持一致）
// 知识点(KP)为全局标准，章节按 年级+学期+版本 组织并引用同一批 KP，
// 以演示“切换教材版本只换章节结构、知识点标签不变”的设计。
// 题库规模：每科 5 个知识点 × 2 题 = 10 题/科，共 9 科 90 题，覆盖全部知识点。

const subjects = [
  { id: 'chinese',   name: '语文', icon: '📖', color: '#E8413A' },
  { id: 'math',      name: '数学', icon: '➗', color: '#2F6BFF' },
  { id: 'english',   name: '英语', icon: '🔤', color: '#00B42A' },
  { id: 'physics',   name: '物理', icon: '🔭', color: '#7B5CFF' },
  { id: 'chemistry', name: '化学', icon: '🧪', color: '#FF7A45' },
  { id: 'biology',   name: '生物', icon: '🌱', color: '#13C2C2' },
  { id: 'history',   name: '历史', icon: '📜', color: '#B37FEB' },
  { id: 'geography', name: '地理', icon: '🌍', color: '#36CFC9' },
  { id: 'politics',  name: '道法', icon: '⚖️', color: '#FFC53D' },
];

const subjectMap = subjects.reduce((m, s) => { m[s.id] = s; return m; }, {});

const versions = ['人教版', '北师大版'];
const grades = [7, 8, 9];
const terms = [1, 2];
const gradeLabel = { 7: '初一', 8: '初二', 9: '初三' };
const termLabel = { 1: '上册', 2: '下册' };

const kpDefs = {
  chinese: [
    { id: 'cn_k1', title: '记叙文六要素', summary: '时间、地点、人物、起因、经过、结果。', example: '《散步》按六要素梳理情节。', errorProne: '易把“经过”与“结果”混为一谈。' },
    { id: 'cn_k2', title: '修辞手法赏析', summary: '比喻、拟人、排比及其表达效果。', example: '“春天像小姑娘”用了比喻。', errorProne: '赏析要答出“手法+内容+情感”。' },
    { id: 'cn_k3', title: '文言文实词', summary: '常见实词含义与古今异义。', example: '“走”古义为“跑”。', errorProne: '用今义套古义是常见失分点。' },
    { id: 'cn_k4', title: '古诗词鉴赏', summary: '意象、意境与作者情感。', example: '“月”常寄托思乡之情。', errorProne: '只答手法不答情感会丢分。' },
    { id: 'cn_k5', title: '病句修改', summary: '常见语病：成分残缺、搭配不当、语序不当。', example: '“通过努力，使成绩提高”缺主语。', errorProne: '滥用介词“通过/使”易致主语残缺。' },
  ],
  math: [
    { id: 'ma_k1', title: '函数概念', summary: '自变量与因变量的对应关系。', example: 'y=2x 是函数。', errorProne: '一个 x 只能对应一个 y。' },
    { id: 'ma_k2', title: '一次函数图像与性质', summary: 'y=kx+b 的斜率与截距。', example: 'k>0 时 y 随 x 增大而增大。', errorProne: '混淆 k 与 b 的几何意义。' },
    { id: 'ma_k3', title: '代入消元法', summary: '用一个未知数表示另一个再代入。', example: '由 x=3-y 代入另一式。', errorProne: '代入后符号易错。' },
    { id: 'ma_k4', title: '二元一次方程组应用', summary: '设未知数列方程解应用题。', example: '鸡兔同笼问题。', errorProne: '等量关系找错。' },
    { id: 'ma_k5', title: '平面直角坐标系', summary: '象限判断与坐标特征。', example: '点(3,-2)在第四象限。', errorProne: '坐标符号与象限对应易错。' },
  ],
  english: [
    { id: 'en_k1', title: '一般过去时', summary: '表示过去发生的动作，动词用过去式。', example: 'I went to the park.', errorProne: '规则与不规则过去式混用。' },
    { id: 'en_k2', title: '不定代词', summary: 'something/anything/everyone 等用法。', example: 'Would you like something to drink?', errorProne: '疑问句误用 something。' },
    { id: 'en_k3', title: '频度副词', summary: 'always/usually/often/sometimes 位置。', example: 'He usually gets up early.', errorProne: '频度副词放在 be 后、实义动词前。' },
    { id: 'en_k4', title: '提建议句型', summary: 'Why not / Let’s / How about...', example: 'How about going for a walk?', errorProne: 'about 后接动名词。' },
    { id: 'en_k5', title: '形容词比较级', summary: 'than 前用比较级，规则与不规则变化。', example: 'Tom is taller than Mike.', errorProne: '双写/变 y 为 i 规则易错。' },
  ],
  physics: [
    { id: 'ph_k1', title: '速度计算', summary: 'v=s/t，单位要统一。', example: '100m 用 10s，v=10m/s。', errorProne: '单位未换算成 m/s。' },
    { id: 'ph_k2', title: '参照物', summary: '判断物体运动所选的标准。', example: '坐在车里看树在退后。', errorProne: '参照物选错导致运动描述相反。' },
    { id: 'ph_k3', title: '声音特性', summary: '音调、响度、音色三要素。', example: '女高音指音调高。', errorProne: '混淆音调与响度。' },
    { id: 'ph_k4', title: '噪声控制', summary: '在声源、传播、人耳处减弱。', example: '戴耳塞是在人耳处减弱。', errorProne: '分不清三个减弱环节。' },
    { id: 'ph_k5', title: '长度与时间测量', summary: '刻度尺读数估读、减小误差方法。', example: '读数估读到分度值下一位。', errorProne: '漏估读位。' },
  ],
  chemistry: [
    { id: 'ch_k1', title: '物理变化与化学变化', summary: '有无新物质生成。', example: '冰融化是物理变化。', errorProne: '把状态变化当成化学变化。' },
    { id: 'ch_k2', title: '实验基本操作', summary: '药品取用、加热、仪器洗涤。', example: '块状固体用镊子取。', errorProne: '未预热就集中加热。' },
    { id: 'ch_k3', title: '空气组成', summary: '氧气约 21%，氮气约 78%。', example: '红磷燃烧测氧气含量。', errorProne: '忘记冷却就读数。' },
    { id: 'ch_k4', title: '氧气性质', summary: '助燃、与金属/非金属反应。', example: '铁丝在氧气中火星四射。', errorProne: '集气瓶底未放水或细沙。' },
    { id: 'ch_k5', title: '分子与原子', summary: '分子保持物质化学性质，原子是化学变化最小粒子。', example: '水分子保持水的性质。', errorProne: '混淆分子与原子层次。' },
  ],
  biology: [
    { id: 'bi_k1', title: '细胞结构', summary: '细胞壁、细胞膜、细胞核等。', example: '植物细胞有细胞壁。', errorProne: '混淆动植物细胞结构。' },
    { id: 'bi_k2', title: '光合作用', summary: '叶绿体利用光能把 CO₂ 和水合成有机物。', example: '光合作用释放氧气。', errorProne: '场所误认为线粒体。' },
    { id: 'bi_k3', title: '呼吸作用', summary: '在线粒体分解有机物释放能量。', example: '呼吸作用主要在线粒体进行。', errorProne: '与光合作用场所混淆。' },
    { id: 'bi_k4', title: '食物链', summary: '生产者→消费者，箭头指向捕食者。', example: '草→兔→狐。', errorProne: '箭头方向画反。' },
    { id: 'bi_k5', title: '显微镜使用', summary: '放大倍数=目镜×物镜，物像移动规律。', example: '物像在左上方则向左上方移装片。', errorProne: '物像与装片移动方向相反。' },
  ],
  history: [
    { id: 'hi_k1', title: '鸦片战争', summary: '1840 年，中国近代史开端。', example: '《南京条约》的签订。', errorProne: '时间或条约对应错误。' },
    { id: 'hi_k2', title: '洋务运动', summary: '19 世纪 60-90 年代，学习西方器物。', example: '口号“自强”“求富”。', errorProne: '本质目的误认为发展资本主义。' },
    { id: 'hi_k3', title: '甲午战争', summary: '1894 年，签订《马关条约》。', example: '甲午战争清政府惨败。', errorProne: '年份与《马关条约》对应错。' },
    { id: 'hi_k4', title: '戊戌变法', summary: '1898 年，资产阶级改良运动。', example: '又称“百日维新”。', errorProne: '与洋务运动目的混淆。' },
    { id: 'hi_k5', title: '辛亥革命', summary: '1911 年，推翻清王朝。', example: '领导人是孙中山。', errorProne: '果实被袁世凯窃取。' },
  ],
  geography: [
    { id: 'ge_k1', title: '地球与地图', summary: '经线、纬线与比例尺。', example: '赤道是最长纬线。', errorProne: '比例尺大小与范围关系颠倒。' },
    { id: 'ge_k2', title: '气候', summary: '气温与降水两大要素。', example: '我国降水从东南向西北递减。', errorProne: '降水空间分布记反。' },
    { id: 'ge_k3', title: '地形地势', summary: '海拔与地形区特征。', example: '青藏高原世界最高。', errorProne: '海拔与气温关系颠倒。' },
    { id: 'ge_k4', title: '人口', summary: '人口密度与增长。', example: '撒哈拉沙漠人口稀疏。', errorProne: '稠密区与稀疏区混淆。' },
    { id: 'ge_k5', title: '河流', summary: '主要河流与注入海洋。', example: '长江注入东海。', errorProne: '长江黄河注入海域混淆。' },
  ],
  politics: [
    { id: 'po_k1', title: '友谊与成长', summary: '友谊的特质与呵护。', example: '友谊是平等的、双向的。', errorProne: '把友谊等同于依附。' },
    { id: 'po_k2', title: '师生交往', summary: '彼此尊重、教学相长。', example: '正确对待老师批评。', errorProne: '把批评当否定。' },
    { id: 'po_k3', title: '亲情之爱', summary: '孝亲敬长、沟通化解冲突。', example: '孝亲敬长是传统美德。', errorProne: '忽视沟通的重要性。' },
    { id: 'po_k4', title: '生命的特点', summary: '来之不易、独特、短暂、不可逆。', example: '守护生命先关注身心。', errorProne: '认为生命可以重来。' },
    { id: 'po_k5', title: '法律特征', summary: '由国家制定、强制力保证、普遍约束。', example: '法律是治国重器。', errorProne: '混淆道德与法律。' },
  ],
};

const knowledgePoints = Object.keys(kpDefs).flatMap((sid) =>
  kpDefs[sid].map((k) => ({ ...k, subjectId: sid }))
);
const kpMap = knowledgePoints.reduce((m, k) => { m[k.id] = k; return m; }, {});

// 章节模板：同一科目不同版本章节结构不同，但覆盖全部 5 个 KP
const chapterTemplates = {
  chinese: {
    '人教版': [{ title: '第一单元·现代文与基础', kpIds: ['cn_k1', 'cn_k2', 'cn_k3'] }, { title: '第二单元·古诗文与表达', kpIds: ['cn_k4', 'cn_k5'] }],
    '北师大版': [{ title: '阅读与鉴赏·基础', kpIds: ['cn_k1', 'cn_k2', 'cn_k3'] }, { title: '阅读与鉴赏·提升', kpIds: ['cn_k4', 'cn_k5'] }],
  },
  math: {
    '人教版': [{ title: '第十一章·函数与一次函数', kpIds: ['ma_k1', 'ma_k2', 'ma_k3'] }, { title: '第十二章·方程与坐标', kpIds: ['ma_k4', 'ma_k5'] }],
    '北师大版': [{ title: '第四章·函数', kpIds: ['ma_k1', 'ma_k2', 'ma_k3'] }, { title: '第五章·方程与坐标', kpIds: ['ma_k4', 'ma_k5'] }],
  },
  english: {
    '人教版': [{ title: 'Unit 1·Past & Pronouns', kpIds: ['en_k1', 'en_k2', 'en_k3'] }, { title: 'Unit 2·Suggestions & Comparison', kpIds: ['en_k4', 'en_k5'] }],
    '北师大版': [{ title: 'Module 1·Grammar', kpIds: ['en_k1', 'en_k2', 'en_k3'] }, { title: 'Module 2·Functions', kpIds: ['en_k4', 'en_k5'] }],
  },
  physics: {
    '人教版': [{ title: '第一章·机械运动与声', kpIds: ['ph_k1', 'ph_k2', 'ph_k3'] }, { title: '第二章·噪声与测量', kpIds: ['ph_k4', 'ph_k5'] }],
    '北师大版': [{ title: '第一章·运动', kpIds: ['ph_k1', 'ph_k2', 'ph_k3'] }, { title: '第二章·声与测量', kpIds: ['ph_k4', 'ph_k5'] }],
  },
  chemistry: {
    '人教版': [{ title: '第一单元·走进化学', kpIds: ['ch_k1', 'ch_k2', 'ch_k3'] }, { title: '第二单元·空气与微粒', kpIds: ['ch_k4', 'ch_k5'] }],
    '北师大版': [{ title: '主题一·认识化学', kpIds: ['ch_k1', 'ch_k2', 'ch_k3'] }, { title: '主题二·物质构成', kpIds: ['ch_k4', 'ch_k5'] }],
  },
  biology: {
    '人教版': [{ title: '第一单元·细胞与生理', kpIds: ['bi_k1', 'bi_k2', 'bi_k3'] }, { title: '第二单元·生态与实验', kpIds: ['bi_k4', 'bi_k5'] }],
    '北师大版': [{ title: '单元一·细胞与生理', kpIds: ['bi_k1', 'bi_k2', 'bi_k3'] }, { title: '单元二·生态与实验', kpIds: ['bi_k4', 'bi_k5'] }],
  },
  history: {
    '人教版': [{ title: '第一单元·近代开端', kpIds: ['hi_k1', 'hi_k2', 'hi_k3'] }, { title: '第二单元·变法与革命', kpIds: ['hi_k4', 'hi_k5'] }],
    '北师大版': [{ title: '单元一·列强侵略', kpIds: ['hi_k1', 'hi_k2', 'hi_k3'] }, { title: '单元二·救亡图存', kpIds: ['hi_k4', 'hi_k5'] }],
  },
  geography: {
    '人教版': [{ title: '第一单元·地球与气候', kpIds: ['ge_k1', 'ge_k2', 'ge_k3'] }, { title: '第二单元·人口与河流', kpIds: ['ge_k4', 'ge_k5'] }],
    '北师大版': [{ title: '单元一·地球与气候', kpIds: ['ge_k1', 'ge_k2', 'ge_k3'] }, { title: '单元二·人口与河流', kpIds: ['ge_k4', 'ge_k5'] }],
  },
  politics: {
    '人教版': [{ title: '第一单元·交往与成长', kpIds: ['po_k1', 'po_k2', 'po_k3'] }, { title: '第二单元·生命与法治', kpIds: ['po_k4', 'po_k5'] }],
    '北师大版': [{ title: '单元一·交往', kpIds: ['po_k1', 'po_k2', 'po_k3'] }, { title: '单元二·生命与法律', kpIds: ['po_k4', 'po_k5'] }],
  },
};

const chapters = Object.keys(chapterTemplates).flatMap((sid) =>
  grades.flatMap((g) =>
    terms.flatMap((t) =>
      versions.map((v) => {
        const tpl = chapterTemplates[sid][v];
        return tpl.map((ch, i) => ({
          id: `${sid}_g${g}t${t}_${v}_c${i}`,
          subjectId: sid, grade: g, term: t, version: v,
          title: `${gradeLabel[g]}${termLabel[t]}·${ch.title}`,
          kpIds: ch.kpIds,
        }));
      }).flat()
    )
  )
);

const questions = [
  // —————————— 语文 ——————————
  { id: 'q_cn1', subjectId: 'chinese', type: 'choice', difficulty: 2,
    stem: '下列句子使用的修辞手法是？“春天像小姑娘，花枝招展的。”',
    options: [{ key: 'A', text: '比喻' }, { key: 'B', text: '拟人' }, { key: 'C', text: '排比' }, { key: 'D', text: '夸张' }],
    answer: 'A', analysis: '把春天比作小姑娘，是比喻。', errorProne: '注意“像”是比喻词，不是拟人。', kpIds: ['cn_k2'] },
  { id: 'q_cn2', subjectId: 'chinese', type: 'fill', difficulty: 3,
    stem: '古文中“走”的意思是______。', answer: '跑', analysis: '“走”古义为跑，今义为步行。', errorProne: '勿以今义套古义。', kpIds: ['cn_k3'] },
  { id: 'q_cn3', subjectId: 'chinese', type: 'short', difficulty: 3,
    stem: '赏析“月落乌啼霜满天”中“月”的意象作用。',
    answer: '“月”寄托了诗人孤寂、思乡的情感，营造清冷意境。',
    analysis: '应从意象→意境→情感作答。', errorProne: '只写意象不写情感会失分。', kpIds: ['cn_k4'] },
  { id: 'q_cn4', subjectId: 'chinese', type: 'choice', difficulty: 2,
    stem: '下列哪一组是记叙文的“六要素”？',
    options: [{ key: 'A', text: '时间、地点、人物、起因、经过、结果' }, { key: 'B', text: '开头、发展、高潮、结尾' }, { key: 'C', text: '人物、情节、环境' }, { key: 'D', text: '主题、选材、结构' }],
    answer: 'A', analysis: '记叙文六要素：时间、地点、人物、起因、经过、结果。', errorProne: '把“三要素”与“六要素”混淆。', kpIds: ['cn_k1'] },
  { id: 'q_cn5', subjectId: 'chinese', type: 'fill', difficulty: 2,
    stem: '记叙文中，说明事情如何收尾的要素是“六要素”中的______。', answer: '结果', analysis: '六要素中“结果”交代事情结局。', errorProne: '易与“经过”混。', kpIds: ['cn_k1'] },
  { id: 'q_cn6', subjectId: 'chinese', type: 'short', difficulty: 3,
    stem: '分析“盼望着，盼望着，东风来了，春天的脚步近了”的修辞及表达效果。',
    answer: '运用了反复和拟人；“盼望着，盼望着”强调期盼之急切，“春天的脚步近了”把春人格化，生动写出盼春的喜悦。',
    analysis: '手法+内容+情感三者齐备。', errorProne: '只答手法不答情感。', kpIds: ['cn_k2'] },
  { id: 'q_cn7', subjectId: 'chinese', type: 'choice', difficulty: 3,
    stem: '下列加点词古今意义不同的一项是（ ）。',
    options: [{ key: 'A', text: '学而时习之' }, { key: 'B', text: '走送之' }, { key: 'C', text: '温故知新' }, { key: 'D', text: '学而不厌' }],
    answer: 'B', analysis: '“走”古义为“跑”，今义为“步行”，古今异义。', errorProne: '其余三项古今义基本一致。', kpIds: ['cn_k3'] },
  { id: 'q_cn8', subjectId: 'chinese', type: 'choice', difficulty: 3,
    stem: '“感时花溅泪，恨别鸟惊心”主要运用的表现是（ ）。',
    options: [{ key: 'A', text: '借景抒情' }, { key: 'B', text: '直抒胸臆' }, { key: 'C', text: '议论说理' }, { key: 'D', text: '说明介绍' }],
    answer: 'A', analysis: '借花、鸟之景抒发忧国伤时之情，是借景抒情。', errorProne: '把间接抒情误判为直抒胸臆。', kpIds: ['cn_k4'] },
  { id: 'q_cn9', subjectId: 'chinese', type: 'choice', difficulty: 3,
    stem: '下列句子没有语病的一项是（ ）。',
    options: [{ key: 'A', text: '通过努力，使他的成绩提高了' }, { key: 'B', text: '他的成绩通过努力提高了' }, { key: 'C', text: '通过努力，使成绩提高' }, { key: 'D', text: '使他的成绩提高' }],
    answer: 'B', analysis: 'A、C、D 滥用“通过/使”导致主语残缺；B 主语“成绩”完整。', errorProne: '未发现“通过…使…”缺主语。', kpIds: ['cn_k5'] },
  { id: 'q_cn10', subjectId: 'chinese', type: 'fill', difficulty: 2,
    stem: '“通过刻苦训练，使球队实力大增”一句的病因是______（成分残缺类型）。', answer: '主语残缺', analysis: '“通过…使…”并用，淹没主语，删其一即可。', errorProne: '只写“语病”不写具体类型。', kpIds: ['cn_k5'] },

  // —————————— 数学 ——————————
  { id: 'q_ma1', subjectId: 'math', type: 'choice', difficulty: 2,
    stem: '一次函数 y = -2x + 3 中，y 随 x 增大而（ ）。',
    options: [{ key: 'A', text: '增大' }, { key: 'B', text: '减小' }, { key: 'C', text: '不变' }, { key: 'D', text: '无法确定' }],
    answer: 'B', analysis: 'k=-2<0，y 随 x 增大而减小。', errorProne: 'k 的符号决定增减性。', kpIds: ['ma_k2'] },
  { id: 'q_ma2', subjectId: 'math', type: 'fill', difficulty: 3,
    stem: '用代入消元法解：x = 3 - y，2x + y = 5，则 x = ______。', answer: '2', analysis: '代入得 2(3-y)+y=5 → 6-2y+y=5 → y=1，x=2。', errorProne: '代入后注意符号。', kpIds: ['ma_k3'] },
  { id: 'q_ma3', subjectId: 'math', type: 'short', difficulty: 4,
    stem: '鸡兔同笼：头共 35，脚共 94，求鸡兔各几只？',
    answer: '鸡 23 只，兔 12 只。', analysis: '设鸡 x 兔 y：x+y=35，2x+4y=94，解得 x=23，y=12。',
    errorProne: '等量关系：头数=只数，脚数=2×鸡+4×兔。', kpIds: ['ma_k4'] },
  { id: 'q_ma4', subjectId: 'math', type: 'choice', difficulty: 2,
    stem: '下列各式中，y 是 x 的函数的是（ ）。',
    options: [{ key: 'A', text: 'y = 2x + 1' }, { key: 'B', text: 'y² = x（x>0 时 y 有两解）' }, { key: 'C', text: 'x = 5' }, { key: 'D', text: 'x² + y² = 1（一 x 对两 y）' }],
    answer: 'A', analysis: '函数中一个 x 只能对应唯一的 y；A 满足。', errorProne: '忽略“唯一对应”。', kpIds: ['ma_k1'] },
  { id: 'q_ma5', subjectId: 'math', type: 'fill', difficulty: 2,
    stem: '在函数 y = f(x) 中，x 被称为______，y 是函数值。', answer: '自变量', analysis: 'x 是自变量，y 随 x 变化。', errorProne: '与“因变量”混淆。', kpIds: ['ma_k1'] },
  { id: 'q_ma6', subjectId: 'math', type: 'fill', difficulty: 2,
    stem: '一次函数 y = 3x - 2 与 y 轴交点的纵坐标是______。', answer: '-2', analysis: '令 x=0，y=-2，交点(0,-2)。', errorProne: '误把斜率当截距。', kpIds: ['ma_k2'] },
  { id: 'q_ma7', subjectId: 'math', type: 'choice', difficulty: 3,
    stem: '用加减消元法解方程组 x + y = 5，x - y = 1，两式相加可得（ ）。',
    options: [{ key: 'A', text: '2x = 6' }, { key: 'B', text: '2y = 6' }, { key: 'C', text: '2x = 4' }, { key: 'D', text: 'x = 6' }],
    answer: 'A', analysis: '两式相加：2x = 6，得 x=3。', errorProne: '符号处理错误。', kpIds: ['ma_k3'] },
  { id: 'q_ma8', subjectId: 'math', type: 'fill', difficulty: 3,
    stem: '买 3 支笔、2 本本子共花 19 元，若笔每支 x 元、本子每本 y 元，列方程为______。', answer: '3x + 2y = 19', analysis: '总价=3支笔钱+2本本子钱。', errorProne: '等量关系列错。', kpIds: ['ma_k4'] },
  { id: 'q_ma9', subjectId: 'math', type: 'choice', difficulty: 2,
    stem: '平面直角坐标系中，点 (3, -2) 在（ ）。',
    options: [{ key: 'A', text: '第一象限' }, { key: 'B', text: '第二象限' }, { key: 'C', text: '第三象限' }, { key: 'D', text: '第四象限' }],
    answer: 'D', analysis: 'x>0、y<0 为第四象限。', errorProne: '坐标符号与象限对应错。', kpIds: ['ma_k5'] },
  { id: 'q_ma10', subjectId: 'math', type: 'fill', difficulty: 2,
    stem: 'x 轴上所有点的______坐标为 0。', answer: '纵（或 y）', analysis: 'x 轴上 y=0。', errorProne: '写成“横”。', kpIds: ['ma_k5'] },

  // —————————— 英语 ——————————
  { id: 'q_en1', subjectId: 'english', type: 'choice', difficulty: 2,
    stem: '— Where ___ you go last weekend? — I went to the park.',
    options: [{ key: 'A', text: 'do' }, { key: 'B', text: 'did' }, { key: 'C', text: 'does' }, { key: 'D', text: 'are' }],
    answer: 'B', analysis: 'last weekend 用一般过去时，助动词 did。', errorProne: '时间状语决定时态。', kpIds: ['en_k1'] },
  { id: 'q_en2', subjectId: 'english', type: 'fill', difficulty: 2,
    stem: 'He ___ (usual) gets up at 7:00.', answer: 'usually',
    analysis: '频度副词 usually 放实义动词前。', errorProne: '注意形容词 usual→副词 usually。', kpIds: ['en_k3'] },
  { id: 'q_en3', subjectId: 'english', type: 'short', difficulty: 3,
    stem: '用英语提一条建议：“我们去散步怎么样？”',
    answer: 'How about going for a walk? / Why not go for a walk?',
    analysis: 'How about + 动名词；Why not + 动词原形。', errorProne: 'about 后接动名词。', kpIds: ['en_k4'] },
  { id: 'q_en4', subjectId: 'english', type: 'fill', difficulty: 2,
    stem: 'He ___ (visit) his grandma yesterday.', answer: 'visited', analysis: 'yesterday 用过去式 visited。', errorProne: '规则动词忘加 -ed。', kpIds: ['en_k1'] },
  { id: 'q_en5', subjectId: 'english', type: 'choice', difficulty: 2,
    stem: '— Would you like ___ to drink? — Yes, a glass of water.',
    options: [{ key: 'A', text: 'something' }, { key: 'B', text: 'anything' }, { key: 'C', text: 'nothing' }, { key: 'D', text: 'everything' }],
    answer: 'A', analysis: '委婉请求/邀请中用 something。', errorProne: '疑问句误用 something 的对立面。', kpIds: ['en_k2'] },
  { id: 'q_en6', subjectId: 'english', type: 'fill', difficulty: 2,
    stem: 'Is there ___ wrong with your bike?（否定/疑问中常用）', answer: 'anything', analysis: '否定/疑问句用 anything。', errorProne: '误用 something。', kpIds: ['en_k2'] },
  { id: 'q_en7', subjectId: 'english', type: 'choice', difficulty: 2,
    stem: '— ___ do you exercise? — Twice a week.',
    options: [{ key: 'A', text: 'How often' }, { key: 'B', text: 'How long' }, { key: 'C', text: 'How soon' }, { key: 'D', text: 'How far' }],
    answer: 'A', analysis: '提问频率用 How often。', errorProne: '与 How long（时长）混淆。', kpIds: ['en_k3'] },
  { id: 'q_en8', subjectId: 'english', type: 'fill', difficulty: 2,
    stem: 'Let’s ___ (go) to the movies tonight.', answer: 'go', analysis: 'Let’s 后接动词原形。', errorProne: '误用 to go / going。', kpIds: ['en_k4'] },
  { id: 'q_en9', subjectId: 'english', type: 'choice', difficulty: 2,
    stem: 'This book is ___ than that one.',
    options: [{ key: 'A', text: 'interesting' }, { key: 'B', text: 'more interesting' }, { key: 'C', text: 'most interesting' }, { key: 'D', text: 'as interesting' }],
    answer: 'B', analysis: 'than 前用比较级 more interesting。', errorProne: '双音节词误用 -er。', kpIds: ['en_k5'] },
  { id: 'q_en10', subjectId: 'english', type: 'fill', difficulty: 2,
    stem: 'Tom is ___ (tall) than Mike.', answer: 'taller', analysis: '单音节词比较级加 -er。', errorProne: '忘记双写或变 y。', kpIds: ['en_k5'] },

  // —————————— 物理 ——————————
  { id: 'q_ph1', subjectId: 'physics', type: 'choice', difficulty: 2,
    stem: '一辆汽车 2 秒通过 60 米，它的速度是（ ）。',
    options: [{ key: 'A', text: '30 m/s' }, { key: 'B', text: '120 m/s' }, { key: 'C', text: '0.03 m/s' }, { key: 'D', text: '20 m/s' }],
    answer: 'A', analysis: 'v=s/t=60/2=30 m/s。', errorProne: '先统一单位再计算。', kpIds: ['ph_k1'] },
  { id: 'q_ph2', subjectId: 'physics', type: 'fill', difficulty: 3,
    stem: '坐在行驶的汽车里，以汽车为参照物，路边的树是______的。', answer: '运动', analysis: '树相对于汽车位置在变化，是运动的。', errorProne: '参照物不同，结论可能相反。', kpIds: ['ph_k2'] },
  { id: 'q_ph3', subjectId: 'physics', type: 'short', difficulty: 3,
    stem: '说明“女高音歌唱家”中的“高”指声音的哪个特性，并与“响度”区分。',
    answer: '“高”指音调（由频率决定），响度指声音的大小（由振幅决定）。',
    analysis: '音调由频率决定，响度由振幅决定。', errorProne: '易把音调与响度混淆。', kpIds: ['ph_k3'] },
  { id: 'q_ph4', subjectId: 'physics', type: 'fill', difficulty: 2,
    stem: '做匀速直线运动的物体，10 s 内通过 50 m，速度是______ m/s。', answer: '5', analysis: 'v=50/10=5 m/s。', errorProne: '单位未统一。', kpIds: ['ph_k1'] },
  { id: 'q_ph5', subjectId: 'physics', type: 'choice', difficulty: 2,
    stem: '诗句“孤帆远影碧空尽”是以什么为参照物描述船的运动？',
    options: [{ key: 'A', text: '帆船' }, { key: 'B', text: '地面（岸）' }, { key: 'C', text: '碧空' }, { key: 'D', text: '诗人' }],
    answer: 'D', analysis: '以诗人（或岸上的人）为参照物，船渐行渐远。', errorProne: '参照物选错。', kpIds: ['ph_k2'] },
  { id: 'q_ph6', subjectId: 'physics', type: 'choice', difficulty: 2,
    stem: '调节电视音量，改变的是声音的（ ）。',
    options: [{ key: 'A', text: '音调' }, { key: 'B', text: '响度' }, { key: 'C', text: '音色' }, { key: 'D', text: '频率' }],
    answer: 'B', analysis: '音量大小即响度。', errorProne: '与音调混淆。', kpIds: ['ph_k3'] },
  { id: 'q_ph7', subjectId: 'physics', type: 'choice', difficulty: 3,
    stem: '下列控制噪声的措施中，在声源处减弱的是（ ）。',
    options: [{ key: 'A', text: '戴耳塞' }, { key: 'B', text: '建隔音墙' }, { key: 'C', text: '禁止鸣笛' }, { key: 'D', text: '装吸音天花板' }],
    answer: 'C', analysis: '禁止鸣笛是从声源处减弱；其余为传播过程或人耳处。', errorProne: '分不清三个减弱环节。', kpIds: ['ph_k4'] },
  { id: 'q_ph8', subjectId: 'physics', type: 'fill', difficulty: 2,
    stem: '摩托车的消声器是在______处减弱噪声。', answer: '声源', analysis: '消声器直接降低发动机发声。', errorProne: '误答“传播”。', kpIds: ['ph_k4'] },
  { id: 'q_ph9', subjectId: 'physics', type: 'choice', difficulty: 2,
    stem: '用刻度尺测量长度时，读数应（ ）。',
    options: [{ key: 'A', text: '估读到分度值下一位' }, { key: 'B', text: '只读到分度值' }, { key: 'C', text: '估读到毫米' }, { key: 'D', text: '无需估读' }],
    answer: 'A', analysis: '测量结果需估读一位。', errorProne: '漏估读位。', kpIds: ['ph_k5'] },
  { id: 'q_ph10', subjectId: 'physics', type: 'fill', difficulty: 2,
    stem: '为减小测量误差，常用的方法是______。', answer: '多次测量取平均值', analysis: '多次测量取平均可减小随机误差。', errorProne: '误答“用更贵仪器”。', kpIds: ['ph_k5'] },

  // —————————— 化学 ——————————
  { id: 'q_ch1', subjectId: 'chemistry', type: 'choice', difficulty: 2,
    stem: '下列变化属于化学变化的是（ ）。',
    options: [{ key: 'A', text: '冰融化' }, { key: 'B', text: '纸张燃烧' }, { key: 'C', text: '玻璃破碎' }, { key: 'D', text: '水蒸发' }],
    answer: 'B', analysis: '燃烧生成新物质 CO₂ 等，是化学变化。', errorProne: '状态变化多为物理变化。', kpIds: ['ch_k1'] },
  { id: 'q_ch2', subjectId: 'chemistry', type: 'fill', difficulty: 3,
    stem: '空气中体积分数约为 21% 的气体是______。', answer: '氧气（O₂）', analysis: '空气中氧气约 21%，氮气约 78%。', errorProne: '别把氮气与氧气占比搞反。', kpIds: ['ch_k3'] },
  { id: 'q_ch3', subjectId: 'chemistry', type: 'short', difficulty: 4,
    stem: '做铁丝在氧气中燃烧实验时，集气瓶底为什么要放少量水或细沙？',
    answer: '防止高温熔融物溅落炸裂瓶底。',
    analysis: '铁丝燃烧放热多，熔融物温度高。', errorProne: '这不是为了“助燃”。', kpIds: ['ch_k4'] },
  { id: 'q_ch4', subjectId: 'chemistry', type: 'fill', difficulty: 2,
    stem: '铁丝弯曲属于______变化（填“物理”或“化学”）。', answer: '物理', analysis: '仅形状改变，无新物质生成。', errorProne: '把形状变化当化学变化。', kpIds: ['ch_k1'] },
  { id: 'q_ch5', subjectId: 'chemistry', type: 'choice', difficulty: 2,
    stem: '取用块状固体药品（如大理石）常用的仪器是（ ）。',
    options: [{ key: 'A', text: '镊子' }, { key: 'B', text: '药匙' }, { key: 'C', text: '滴管' }, { key: 'D', text: '量筒' }],
    answer: 'A', analysis: '块状固体用镊子夹取。', errorProne: '粉末用药匙、块状用镊子。', kpIds: ['ch_k2'] },
  { id: 'q_ch6', subjectId: 'chemistry', type: 'fill', difficulty: 2,
    stem: '给试管中液体加热，液体体积一般不超过试管容积的______。', answer: '1/3', analysis: '防止液体沸腾喷出。', errorProne: '记错比例。', kpIds: ['ch_k2'] },
  { id: 'q_ch7', subjectId: 'chemistry', type: 'choice', difficulty: 2,
    stem: '测定空气中氧气含量实验通常使用的药品是（ ）。',
    options: [{ key: 'A', text: '木炭' }, { key: 'B', text: '硫磺' }, { key: 'C', text: '红磷' }, { key: 'D', text: '铁丝' }],
    answer: 'C', analysis: '红磷燃烧耗氧且生成固体，便于测体积。', errorProne: '生成气体的药品不适用。', kpIds: ['ch_k3'] },
  { id: 'q_ch8', subjectId: 'chemistry', type: 'choice', difficulty: 3,
    stem: '下列物质在氧气中燃烧产生蓝紫色火焰的是（ ）。',
    options: [{ key: 'A', text: '木炭' }, { key: 'B', text: '硫' }, { key: 'C', text: '铁丝' }, { key: 'D', text: '红磷' }],
    answer: 'B', analysis: '硫在氧气中燃烧发蓝紫色火焰。', errorProne: '与铁丝火星四射混淆。', kpIds: ['ch_k4'] },
  { id: 'q_ch9', subjectId: 'chemistry', type: 'choice', difficulty: 2,
    stem: '保持水化学性质的最小粒子是（ ）。',
    options: [{ key: 'A', text: '水分子' }, { key: 'B', text: '氢分子' }, { key: 'C', text: '氧原子' }, { key: 'D', text: '氢原子' }],
    answer: 'A', analysis: '由分子构成的物质，分子保持化学性质。', errorProne: '混淆分子与原子。', kpIds: ['ch_k5'] },
  { id: 'q_ch10', subjectId: 'chemistry', type: 'fill', difficulty: 2,
    stem: '化学变化中的最小粒子是______。', answer: '原子', analysis: '原子在化学变化中不可再分。', errorProne: '误答“分子”。', kpIds: ['ch_k5'] },

  // —————————— 生物 ——————————
  { id: 'q_bi1', subjectId: 'biology', type: 'choice', difficulty: 2,
    stem: '与动物细胞相比，植物细胞特有的结构是（ ）。',
    options: [{ key: 'A', text: '细胞核' }, { key: 'B', text: '细胞膜' }, { key: 'C', text: '细胞壁' }, { key: 'D', text: '细胞质' }],
    answer: 'C', analysis: '细胞壁是植物细胞特有。', errorProne: '不要把细胞膜也算进去。', kpIds: ['bi_k1'] },
  { id: 'q_bi2', subjectId: 'biology', type: 'fill', difficulty: 2,
    stem: '控制物质进出细胞的结构是______。', answer: '细胞膜', analysis: '细胞膜具选择透过性。', errorProne: '误答“细胞壁”。', kpIds: ['bi_k1'] },
  { id: 'q_bi3', subjectId: 'biology', type: 'choice', difficulty: 2,
    stem: '植物进行光合作用的主要场所是（ ）。',
    options: [{ key: 'A', text: '线粒体' }, { key: 'B', text: '叶绿体' }, { key: 'C', text: '细胞核' }, { key: 'D', text: '液泡' }],
    answer: 'B', analysis: '叶绿体是光合作用场所。', errorProne: '与线粒体混淆。', kpIds: ['bi_k2'] },
  { id: 'q_bi4', subjectId: 'biology', type: 'fill', difficulty: 2,
    stem: '光合作用制造有机物，同时释放______。', answer: '氧气', analysis: '光合产物有有机物和氧气。', errorProne: '误答“二氧化碳”。', kpIds: ['bi_k2'] },
  { id: 'q_bi5', subjectId: 'biology', type: 'choice', difficulty: 2,
    stem: '细胞内分解有机物、释放能量的主要场所是（ ）。',
    options: [{ key: 'A', text: '叶绿体' }, { key: 'B', text: '线粒体' }, { key: 'C', text: '核糖体' }, { key: 'D', text: '液泡' }],
    answer: 'B', analysis: '呼吸作用主要在线粒体进行。', errorProne: '与光合作用场所混。', kpIds: ['bi_k3'] },
  { id: 'q_bi6', subjectId: 'biology', type: 'fill', difficulty: 2,
    stem: '动植物的呼吸作用主要在______中进行。', answer: '线粒体', analysis: '线粒体是“动力车间”。', errorProne: '误答“叶绿体”。', kpIds: ['bi_k3'] },
  { id: 'q_bi7', subjectId: 'biology', type: 'choice', difficulty: 3,
    stem: '下列能正确表示食物链的是（ ）。',
    options: [{ key: 'A', text: '阳光→草→兔' }, { key: 'B', text: '草→兔→狐' }, { key: 'C', text: '兔→草→狐' }, { key: 'D', text: '草→兔→细菌' }],
    answer: 'B', analysis: '食物链从生产者开始，箭头指向捕食者。', errorProne: '箭头方向画反或含非生物。', kpIds: ['bi_k4'] },
  { id: 'q_bi8', subjectId: 'biology', type: 'fill', difficulty: 2,
    stem: '在“草→虫→鸟”食物链中，鸟属于______消费者（填“初级”或“次级”）。', answer: '次级', analysis: '虫是初级消费者，鸟吃虫为次级。', errorProne: '等级数错。', kpIds: ['bi_k4'] },
  { id: 'q_bi9', subjectId: 'biology', type: 'choice', difficulty: 2,
    stem: '用显微镜观察，若物像在视野左上方，应把装片向（ ）移才能使物像居中。',
    options: [{ key: 'A', text: '左上方' }, { key: 'B', text: '右下方' }, { key: 'C', text: '左下方' }, { key: 'D', text: '右上方' }],
    answer: 'A', analysis: '物像与装片移动方向相同（偏哪移哪）。', errorProne: '误以为方向相反。', kpIds: ['bi_k5'] },
  { id: 'q_bi10', subjectId: 'biology', type: 'fill', difficulty: 2,
    stem: '显微镜的放大倍数 = 目镜倍数 × ______倍数。', answer: '物镜', analysis: '总放大=目镜×物镜。', errorProne: '记反。', kpIds: ['bi_k5'] },

  // —————————— 历史 ——————————
  { id: 'q_hi1', subjectId: 'history', type: 'fill', difficulty: 2,
    stem: '鸦片战争爆发于______年，是中国近代史的开端。', answer: '1840', analysis: '1840 年英国发动鸦片战争。', errorProne: '注意年份不要写成 1842（签约年）。', kpIds: ['hi_k1'] },
  { id: 'q_hi2', subjectId: 'history', type: 'choice', difficulty: 2,
    stem: '中国近代史上第一个不平等条约是（ ）。',
    options: [{ key: 'A', text: '《南京条约》' }, { key: 'B', text: '《马关条约》' }, { key: 'C', text: '《辛丑条约》' }, { key: 'D', text: '《北京条约》' }],
    answer: 'A', analysis: '鸦片战争后签《南京条约》。', errorProne: '条约对应错。', kpIds: ['hi_k1'] },
  { id: 'q_hi3', subjectId: 'history', type: 'choice', difficulty: 3,
    stem: '洋务运动的根本目的是（ ）。',
    options: [{ key: 'A', text: '救亡图存' }, { key: 'B', text: '维护清朝统治' }, { key: 'C', text: '发展资本主义' }, { key: 'D', text: '反抗侵略' }],
    answer: 'B', analysis: '洋务派是地主阶级，目的是维护清统治。', errorProne: '误认为发展资本主义。', kpIds: ['hi_k2'] },
  { id: 'q_hi4', subjectId: 'history', type: 'fill', difficulty: 2,
    stem: '洋务派前期以“______”为口号，创办军事工业。', answer: '自强', analysis: '前期“自强”办军事，后期“求富”办民用。', errorProne: '与“求富”混淆。', kpIds: ['hi_k2'] },
  { id: 'q_hi5', subjectId: 'history', type: 'choice', difficulty: 2,
    stem: '甲午中日战争爆发于（ ）年。',
    options: [{ key: 'A', text: '1894' }, { key: 'B', text: '1895' }, { key: 'C', text: '1900' }, { key: 'D', text: '1840' }],
    answer: 'A', analysis: '1894 年甲午战争爆发。', errorProne: '与签约年 1895 混。', kpIds: ['hi_k3'] },
  { id: 'q_hi6', subjectId: 'history', type: 'fill', difficulty: 2,
    stem: '甲午战争后清政府签订的不平等条约是《______条约》。', answer: '马关', analysis: '1895 年《马关条约》。', errorProne: '与《辛丑》混。', kpIds: ['hi_k3'] },
  { id: 'q_hi7', subjectId: 'history', type: 'choice', difficulty: 2,
    stem: '戊戌变法发生在哪一年？（ ）',
    options: [{ key: 'A', text: '1898' }, { key: 'B', text: '1895' }, { key: 'C', text: '1900' }, { key: 'D', text: '1911' }],
    answer: 'A', analysis: '1898 年戊戌变法（百日维新）。', errorProne: '与辛亥革命 1911 混。', kpIds: ['hi_k4'] },
  { id: 'q_hi8', subjectId: 'history', type: 'fill', difficulty: 2,
    stem: '戊戌变法因仅持续约百天，又称“______”。', answer: '百日维新', analysis: '变法从开始到失败约 103 天。', errorProne: '名称记错。', kpIds: ['hi_k4'] },
  { id: 'q_hi9', subjectId: 'history', type: 'choice', difficulty: 2,
    stem: '辛亥革命推翻的政权是（ ）。',
    options: [{ key: 'A', text: '清政府' }, { key: 'B', text: '北洋政府' }, { key: 'C', text: '南京国民政府' }, { key: 'D', text: '伪满洲国' }],
    answer: 'A', analysis: '1911 辛亥革命推翻清王朝。', errorProne: '时间线错。', kpIds: ['hi_k5'] },
  { id: 'q_hi10', subjectId: 'history', type: 'fill', difficulty: 2,
    stem: '辛亥革命的领导人是______。', answer: '孙中山', analysis: '孙中山领导辛亥革命。', errorProne: '误答其他人物。', kpIds: ['hi_k5'] },

  // —————————— 地理 ——————————
  { id: 'q_ge1', subjectId: 'geography', type: 'choice', difficulty: 2,
    stem: '地球上最长的纬线是（ ）。',
    options: [{ key: 'A', text: '北回归线' }, { key: 'B', text: '赤道' }, { key: 'C', text: '北极圈' }, { key: 'D', text: '本初子午线' }],
    answer: 'B', analysis: '赤道（0°纬线）最长。', errorProne: '本初子午线是经线不是纬线。', kpIds: ['ge_k1'] },
  { id: 'q_ge2', subjectId: 'geography', type: 'fill', difficulty: 2,
    stem: '本初子午线的经度是______°。', answer: '0', analysis: '0°经线即本初子午线。', errorProne: '误答 180。', kpIds: ['ge_k1'] },
  { id: 'q_ge3', subjectId: 'geography', type: 'choice', difficulty: 2,
    stem: '我国降水空间分布的总趋势是（ ）。',
    options: [{ key: 'A', text: '南多北少' }, { key: 'B', text: '东多西少' }, { key: 'C', text: '从东南沿海向西北内陆递减' }, { key: 'D', text: '全国均匀' }],
    answer: 'C', analysis: '受夏季风影响，东南多、西北少。', errorProne: '只答局部方向。', kpIds: ['ge_k2'] },
  { id: 'q_ge4', subjectId: 'geography', type: 'fill', difficulty: 2,
    stem: '气候的两大基本要素是气温和______。', answer: '降水', analysis: '气温与降水描述气候。', errorProne: '误答“风”。', kpIds: ['ge_k2'] },
  { id: 'q_ge5', subjectId: 'geography', type: 'choice', difficulty: 2,
    stem: '世界上最高的高原是（ ）。',
    options: [{ key: 'A', text: '巴西高原' }, { key: 'B', text: '青藏高原' }, { key: 'C', text: '黄土高原' }, { key: 'D', text: '云贵高原' }],
    answer: 'B', analysis: '青藏高原“世界屋脊”。', errorProne: '与其他高原混。', kpIds: ['ge_k3'] },
  { id: 'q_ge6', subjectId: 'geography', type: 'fill', difficulty: 2,
    stem: '海拔越高，气温越______（填“高”或“低”）。', answer: '低', analysis: '每升 100m 约降 0.6℃。', errorProne: '关系颠倒。', kpIds: ['ge_k3'] },
  { id: 'q_ge7', subjectId: 'geography', type: 'choice', difficulty: 2,
    stem: '下列地区中人口最稠密的是（ ）。',
    options: [{ key: 'A', text: '撒哈拉沙漠' }, { key: 'B', text: '青藏高原' }, { key: 'C', text: '东亚平原' }, { key: 'D', text: '南极洲' }],
    answer: 'C', analysis: '东亚平原自然条件好，人口稠密。', errorProne: '与稀疏区混。', kpIds: ['ge_k4'] },
  { id: 'q_ge8', subjectId: 'geography', type: 'fill', difficulty: 2,
    stem: '衡量一个国家或地区人口增长速度，通常用人口______率。', answer: '自然增长', analysis: '自然增长率=出生率-死亡率。', errorProne: '误答“出生”。', kpIds: ['ge_k4'] },
  { id: 'q_ge9', subjectId: 'geography', type: 'choice', difficulty: 2,
    stem: '我国最长的河流是（ ）。',
    options: [{ key: 'A', text: '黄河' }, { key: 'B', text: '长江' }, { key: 'C', text: '珠江' }, { key: 'D', text: '黑龙江' }],
    answer: 'B', analysis: '长江是我国第一大河。', errorProne: '与黄河混淆。', kpIds: ['ge_k5'] },
  { id: 'q_ge10', subjectId: 'geography', type: 'fill', difficulty: 2,
    stem: '长江最终注入______海。', answer: '东', analysis: '长江自西向东注入东海。', errorProne: '误答“南”。', kpIds: ['ge_k5'] },

  // —————————— 道法 ——————————
  { id: 'q_po1', subjectId: 'politics', type: 'short', difficulty: 2,
    stem: '结合所学知识，说说友谊的特质是什么？',
    answer: '友谊是平等的、双向的；是一种亲密关系；是心灵的相遇。',
    analysis: '从特质角度作答即可。', errorProne: '不要把友谊等同于依附或单向付出。', kpIds: ['po_k1'] },
  { id: 'q_po2', subjectId: 'politics', type: 'choice', difficulty: 2,
    stem: '下列关于友谊特质的说法，不正确的是（ ）。',
    options: [{ key: 'A', text: '友谊是一种亲密关系' }, { key: 'B', text: '友谊是平等的、双向的' }, { key: 'C', text: '友谊是心灵的相遇' }, { key: 'D', text: '友谊是单向的依附' }],
    answer: 'D', analysis: '友谊是双向平等，不是单向依附。', errorProne: '把特质说反。', kpIds: ['po_k1'] },
  { id: 'q_po3', subjectId: 'politics', type: 'choice', difficulty: 2,
    stem: '面对老师的批评，正确的做法是（ ）。',
    options: [{ key: 'A', text: '当场顶撞' }, { key: 'B', text: '虚心接受并反省改正' }, { key: 'C', text: '不予理睬' }, { key: 'D', text: '记恨老师' }],
    answer: 'B', analysis: '批评是关心，应虚心接受。', errorProne: '把批评当否定。', kpIds: ['po_k2'] },
  { id: 'q_po4', subjectId: 'politics', type: 'fill', difficulty: 2,
    stem: '师生交往的良好状态是彼此______、相互关心、携手共进。', answer: '尊重', analysis: '尊重是师生交往前提。', errorProne: '误答“服从”。', kpIds: ['po_k2'] },
  { id: 'q_po5', subjectId: 'politics', type: 'choice', difficulty: 2,
    stem: '化解亲子冲突最有效的方法是（ ）。',
    options: [{ key: 'A', text: '冷战不理' }, { key: 'B', text: '主动沟通' }, { key: 'C', text: '一味顺从' }, { key: 'D', text: '据理力争' }],
    answer: 'B', analysis: '沟通是化解冲突的桥梁。', errorProne: '用对抗代替沟通。', kpIds: ['po_k3'] },
  { id: 'q_po6', subjectId: 'politics', type: 'fill', difficulty: 2,
    stem: '孝亲敬长是中华民族的______美德。', answer: '传统', analysis: '孝亲敬长是传统美德。', errorProne: '误答“现代”。', kpIds: ['po_k3'] },
  { id: 'q_po7', subjectId: 'politics', type: 'choice', difficulty: 2,
    stem: '下列关于生命特点的说法，错误的是（ ）。',
    options: [{ key: 'A', text: '生命来之不易' }, { key: 'B', text: '生命是独特的' }, { key: 'C', text: '生命可以重来' }, { key: 'D', text: '生命是短暂的' }],
    answer: 'C', analysis: '生命不可逆、不可重来。', errorProne: '误认为可重来。', kpIds: ['po_k4'] },
  { id: 'q_po8', subjectId: 'politics', type: 'fill', difficulty: 2,
    stem: '守护生命，首先要关注自己的______（填“身体”或“财富”）。', answer: '身体', analysis: '身体是生命载体，先护身体。', errorProne: '本末倒置。', kpIds: ['po_k4'] },
  { id: 'q_po9', subjectId: 'politics', type: 'choice', difficulty: 3,
    stem: '法律区别于道德等行为规范的最主要特征是（ ）。',
    options: [{ key: 'A', text: '由国家制定' }, { key: 'B', text: '靠国家强制力保证实施' }, { key: 'C', text: '对全体社会成员有约束力' }, { key: 'D', text: '规范人们行为' }],
    answer: 'B', analysis: '国家强制力保证实施是法律最主要特征。', errorProne: '与其他特征混淆。', kpIds: ['po_k5'] },
  { id: 'q_po10', subjectId: 'politics', type: 'fill', difficulty: 2,
    stem: '“法律是治国之______”一句话点明法律的重要性。', answer: '重器', analysis: '法治是国家治理依托。', errorProne: '误答“工具”。', kpIds: ['po_k5'] },
];

function getQuestions(opts = {}) {
  return questions.filter((q) => {
    if (opts.subjectId && q.subjectId !== opts.subjectId) return false;
    if (opts.kpIds && opts.kpIds.length && !q.kpIds.some((k) => opts.kpIds.includes(k))) return false;
    if (opts.type && q.type !== opts.type) return false;
    if (opts.difficulty && q.difficulty !== opts.difficulty) return false;
    return true;
  });
}

function getChapters(opts) {
  return chapters.filter(
    (c) => c.subjectId === opts.subjectId && c.grade === opts.grade && c.term === opts.term && c.version === opts.version
  );
}

module.exports = {
  subjects, subjectMap, versions, grades, terms, gradeLabel, termLabel,
  knowledgePoints, kpMap, chapters, questions,
  getQuestions, getChapters,
};
