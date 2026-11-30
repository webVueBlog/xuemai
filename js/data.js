/* ============================================================
 * 学脉 XueMai · 种子数据(MVP 演示数据)
 * ------------------------------------------------------------
 * 数据合规约定:
 * 1) 教材同步字段(chapter.title / example.sourceNo+question /
 *    exerciseAnswers.no+question / quote 原文)必须与纸质教材逐字一致。
 * 2) 本种子数据无法离线核对纸质教材,因此上述字段一律 sync:'pending'
 *    (界面显示「待核对」徽章);确认无误的内容需在「内容管理」中标记
 *    sync:'verified'。任何无法确认原文的条目,文本以「待核对」占位。
 * 3) 学霸笔记 / 类比 / 思路提示 / 举一反三等属于平台原创学法内容,
 *    不属于教材同步字段,不参与核对流程。
 * ============================================================ */

const XUEMAI_SEED = {
  meta: {
    productName: "学脉",
    productNameEn: "XueMai",
    slogan: "跟着课本的脉络学",
    version: "0.1.0-mvp",
    generatedAt: "2026-11-20",
    notice: "种子数据中所有教材同步字段均为「待核对」状态,须以对应纸质教材逐字核对后方可标记「已核对」。",
    schemaVersion: 1
  },

  /* ---------- 学段 / 年级 / 科目 ---------- */
  stages: [
    { id: "primary",     name: "小学", emoji: "🌱", color: "#f59e0b", desc: "一年级 — 六年级" },
    { id: "junior",      name: "初中", emoji: "🌿", color: "#10b981", desc: "七年级 — 九年级" },
    { id: "senior",      name: "高中", emoji: "🌳", color: "#3b82f6", desc: "高一 — 高三" },
    { id: "university",  name: "大学", emoji: "🏔️", color: "#8b5cf6", desc: "本科一年级 — 四年级" }
  ],
  grades: [
    { id: "p1", stageId: "primary", name: "一年级" }, { id: "p2", stageId: "primary", name: "二年级" },
    { id: "p3", stageId: "primary", name: "三年级" }, { id: "p4", stageId: "primary", name: "四年级" },
    { id: "p5", stageId: "primary", name: "五年级" }, { id: "p6", stageId: "primary", name: "六年级" },
    { id: "j7", stageId: "junior", name: "七年级(初一)" }, { id: "j8", stageId: "junior", name: "八年级(初二)" }, { id: "j9", stageId: "junior", name: "九年级(初三)" },
    { id: "s1", stageId: "senior", name: "高一" }, { id: "s2", stageId: "senior", name: "高二" }, { id: "s3", stageId: "senior", name: "高三" },
    { id: "u1", stageId: "university", name: "大一" }, { id: "u2", stageId: "university", name: "大二" },
    { id: "u3", stageId: "university", name: "大三" }, { id: "u4", stageId: "university", name: "大四" }
  ],
  /* subject: theme 色 + 学科展示风格(详见 docs/05-学科展示与讲解规范.md) */
  subjects: [
    { id: "chinese",  name: "语文", icon: "📜", color: "#c2410c", weak: "#fdf1e7", stages: ["primary","junior","senior"], style: "原文引用 + 旁批批注 + 字词卡片" },
    { id: "math",     name: "数学", icon: "🧮", color: "#2f5cd6", weak: "#edf2fe", stages: ["primary","junior","senior"], style: "公式块 + 三步走算理 + 变式阶梯" },
    { id: "english",  name: "英语", icon: "💬", color: "#0e9aa7", weak: "#e8f7f8", stages: ["primary","junior","senior"], style: "情境对话气泡 + 英中对照 + 句型卡片" },
    { id: "physics",  name: "物理", icon: "⚛️", color: "#0ea5e9", weak: "#e9f6fe", stages: ["junior","senior"], style: "公式卡片 + 已知-公式-代入-作答四步 + 单位意识" },
    { id: "chemistry",name: "化学", icon: "⚗️", color: "#16a34a", weak: "#ecf8ef", stages: ["junior","senior"], style: "方程式条件标注 + 现象-结论实验卡 + 误差分析" },
    { id: "biology",  name: "生物", icon: "🧬", color: "#65a30d", weak: "#f2f8e6", stages: ["junior","senior"], style: "结构-功能卡片 + 图解示意" },
    { id: "history",  name: "历史", icon: "🏛️", color: "#b45309", weak: "#fdf3e3", stages: ["junior","senior"], style: "时间轴 + 学派/事件卡片 + 背景-经过-影响" },
    { id: "geography",name: "地理", icon: "🗺️", color: "#0d9488", weak: "#e6f5f3", stages: ["junior","senior"], style: "剖面示意图 + 数据表 + 位置-特征卡片" },
    { id: "politics", name: "政治", icon: "📣", color: "#be123c", weak: "#fdecf1", stages: ["junior","senior"], style: "观点-材料-原理卡片 + 时事联结" },
    { id: "amath",    name: "高等数学", icon: "∑", color: "#4f46e5", weak: "#eef2ff", stages: ["university"], style: "定义-定理块 + ε-N 直观图 + 放缩链" },
    { id: "lalgebra", name: "线性代数", icon: "▦", color: "#6d28d9", weak: "#f3eefe", stages: ["university"], style: "矩阵变换图示 + 几何直观" },
    { id: "prob",     name: "概率统计", icon: "🎲", color: "#a21caf", weak: "#faeefb", stages: ["university"], style: "分布卡片 + 掷骰直观" },
    { id: "cphysics", name: "大学物理", icon: "🔭", color: "#0284c7", weak: "#e8f4fb", stages: ["university"], style: "模型图 + 量纲检验" },
    { id: "cenglish", name: "大学英语", icon: "🌍", color: "#0f766e", weak: "#e8f4f2", stages: ["university"], style: "篇章结构图 + 词汇云" },
    { id: "marx",     name: "思想政治理论", icon: "📖", color: "#9f1239", weak: "#fdeef2", stages: ["university"], style: "原著引文 + 原理-方法-运用" }
  ],

  /* ============================================================
   * 教材与章节(textbook.chapters[].content 为 null 表示「内容建设中」)
   * ============================================================ */
  textbooks: [
    /* ---------- 小学·五年级·数学 ---------- */
    {
      id: "tb-p5-math-rj", stageId: "primary", gradeId: "p5", subjectId: "math",
      publisher: "人民教育出版社", versionName: "人教版", volume: "五年级上册",
      editionNote: "2014课标版", tocSource: "目录已对照官方电子教材检索结果(2026-11-20,见 resources/教材资源索引.md);题干仍待纸质核对", sync: "pending",
      chapters: [
        {
          id: "p5-math-rj-u1", order: "第一单元", title: "小数乘法", unit: null, sync: "pending", content: {
            meta: { duration: "约3课时 / 60分钟", difficulty: 2, extras: ["教材:人教版五年级上册 第一单元", "前置知识:整数乘法、小数的意义"] },
            objectives: [
              { text: "理解小数乘整数的意义——求几个相同加数的和的简便运算", level: "理解" },
              { text: "掌握小数乘整数的算理:先按整数乘法算出积,再确定小数点位置", level: "掌握" },
              { text: "能运用小数乘法解决购物计价等简单实际问题", level: "运用" }
            ],
            knowledgePoints: [
              { order: 1, name: "小数乘整数的意义", requirement: "理解" },
              { order: 2, name: "小数乘整数的算理与竖式(转化思想)", requirement: "掌握" },
              { order: 3, name: "积中小数点位置的确定:因数共几位小数,积就点出几位", requirement: "掌握" },
              { order: 4, name: "积的化简与验算(末尾 0 的处理)", requirement: "运用" }
            ],
            framework: { label: "小数乘法", children: [
              { label: "为什么这样算(意义)", children: [ { label: "求几个相同加数的和", children: [] }, { label: "例:3.5×3 即 3.5+3.5+3.5", children: [] } ] },
              { label: "怎样算(算理三步走)", children: [ { label: "一算:按整数乘法算积", children: [] }, { label: "二数:数因数共几位小数", children: [] }, { label: "三点:从积右起点小数点", children: [] } ] },
              { label: "哪里用(应用)", children: [ { label: "单价 × 数量 = 总价", children: [] }, { label: "末尾有 0 先点小数点再化简", children: [] } ] }
            ]},
            notes: [
              { title: "小数乘整数·一张图记住「三步走」", tags: ["算理", "口诀"], blocks: [
                { type: "para", text: "学霸最爱把竖式过程拆成三句口诀:一算、二数、三点。只要顺序不乱,小数点永远不会点错。" },
                { type: "steps", items: [
                  { title: "一算", detail: "先不管小数点,按整数乘法算出积:3.5×3 → 35×3 = 105" },
                  { title: "二数", detail: "数一数两个因数里一共有几位小数:3.5 有 1 位,3 有 0 位,共 1 位" },
                  { title: "三点", detail: "从积的右边起数出 1 位,点上小数点:105 → 10.5" }
                ]},
                { type: "hintbox", text: "易忘点:积的末尾如果有 0,一定要先点小数点、再去 0 化简,顺序不能反。" }
              ]}
            ],
            keyPoints: [
              { type: "重点", text: "积的小数点位置的确定方法", why: "这是本单元所有计算的命脉,后面小数乘小数、积的近似值都建立在这条算理上", strategy: "背口诀「因数共几位小数,积就点几位」,配合 3~5 道竖式专项练习" },
              { type: "难点", text: "理解「为什么因数共几位小数,积就是几位小数」", why: "学生容易知其然不知其所以然,遇到末尾有 0 或位数不够时极易出错", strategy: "用「元换成角」的单位换算讲透计数单位转化:3.5元=35角,计数单位变大了,小数点就要移回来" }
            ],
            pitfalls: [
              { wrong: "2.5×4:先划掉末尾的 0 再点小数点,得 2.5×4=1.0", right: "先点小数点得 10.0,再化简得 10", analysis: "顺序错误。必须先数位、点小数点,最后才化简末尾的 0" },
              { wrong: "3.5×3 = 1.05(从积的左边数 1 位点小数点)", right: "3.5×3 = 10.5(从积的右边数 1 位)", analysis: "小数点要从右往左数;从左边数是常见惯性错误" }
            ],
            examples: [
              { sourceNo: "例1(教材 P2 例1,编号与原文待核对)", questionSync: "pending",
                question: "买 3 个风筝,每个风筝 3.5 元,一共需要多少钱?",
                type: "小数乘整数·算理型",
                keyIdea: "把「小数乘整数」转化成「整数乘法」,算完再把小数点请回来。",
                steps: [
                  { title: "想意义", detail: "求 3 个 3.5 元是多少,就是 3.5+3.5+3.5,列式 3.5×3", purpose: "乘法是加法的简便运算" },
                  { title: "换单位", detail: "3.5 元 = 35 角,把小数「变」成整数", purpose: "转化思想:换更大的计数单位" },
                  { title: "整数算", detail: "35×3 = 105(角)", purpose: "用已学的整数乘法" },
                  { title: "换回来", detail: "105 角 = 10.5 元,所以 3.5×3 = 10.5(元)", purpose: "小数点归位" },
                  { title: "验算", detail: "3.5+3.5+3.5 = 10.5,结果一致 ✔", purpose: "回到加法验证" }
                ],
                analogy: "就像买 3 袋薯片,每袋 3 元 5 角——售货员懒得算小数,先把钱全换成「角」:每袋 35 角,3 袋 105 角,最后再换回「元」,就是 10.5 元。小数点就像货币单位,换个单位,整数乘法就够用了。",
                hints: ["先别急着列竖式:3.5×3 其实是几个几相加?", "能不能把 3.5 元换成「角」,让算式变成整数乘法?", "算出 105 后,别忘了问:小数点该点在哪一位?为什么?"],
                answer: "3.5×3 = 10.5(元)。答:一共需要 10.5 元。",
                transfers: [
                  { question: "口算:0.72×5 = ?", hint: "72×5=360,再看两个因数共几位小数", answer: "3.6(共 2 位小数,360 → 3.60 → 3.6)" },
                  { question: "一千克苹果 4.6 元,买 6 千克要多少钱?", hint: "单价 × 数量 = 总价;先算 46×6", answer: "4.6×6 = 27.6(元)" }
                ]
              }
            ],
            exerciseAnswers: [
              { no: "练习一·第1题(编号待核对)", sync: "pending", question: "【待核对·需按教材原题录入】列竖式计算:4.6×6", answer: "27.6", steps: [ { title: "算", detail: "46×6 = 276" }, { title: "数", detail: "因数共 1 位小数" }, { title: "点", detail: "276 → 27.6" } ] },
              { no: "练习一·第2题(编号待核对)", sync: "pending", question: "【待核对·需按教材原题录入】一千克西瓜 2.4 元,买 5 千克多少元?", answer: "12 元", steps: [ { title: "列式", detail: "2.4×5" }, { title: "计算", detail: "24×5=120,1 位小数 → 12.0 → 化简为 12" } ] }
            ],
            analogies: [
              { target: "小数点移动与计数单位转化", source: "元与角的互换", mapping: "3.5 元 = 35 角:把小数变整数,本质是「换一个更大的计数单位」,算完再换回去" },
              { target: "积的小数位数", source: "切蛋糕", mapping: "因数的小数位数决定「刀数」,刀数决定积的小数位数——数清楚刀数,就不会切错" }
            ],
            hints: [
              { scene: "动笔算之前", text: "先数两个因数一共有几位小数,把「几」写在算式旁边,再开始竖式计算" },
              { scene: "算完之后", text: "把结果带回题目读一遍:10.5 元买 3 个 3.5 元的风筝,合情理吗?" }
            ],
            practices: [
              { variant: "变式1·单位情境", question: "一支笔 0.85 元,买 4 支多少钱?", hint: "85×4=340,共 2 位小数", answer: "0.85×4 = 3.4(元)" },
              { variant: "变式2·末尾有0", question: "列竖式计算:2.05×4", hint: "先点小数点(2位),再化简", answer: "205×4=820 → 8.20 → 8.2" },
              { variant: "变式3·逆向思考", question: "已知一个因数是 3,积是 10.5,另一个因数是多少?", hint: "乘法的逆运算:积 ÷ 因数", answer: "10.5 ÷ 3 = 3.5" }
            ]
          }
        },
        { id: "p5-math-rj-u2", order: "第二单元", title: "位置", unit: null, sync: "pending", content: null },
        { id: "p5-math-rj-u3", order: "第三单元", title: "小数除法", unit: null, sync: "pending", content: null },
        { id: "p5-math-rj-u4", order: "第四单元", title: "可能性", unit: null, sync: "pending", content: null },
        { id: "p5-math-rj-u5", order: "第五单元", title: "简易方程", unit: null, sync: "pending", content: null },
        { id: "p5-math-rj-u6", order: "第六单元", title: "多边形的面积", unit: null, sync: "pending", content: null },
        { id: "p5-math-rj-u7", order: "第七单元", title: "数学广角——植树问题", unit: null, sync: "pending", content: null },
        { id: "p5-math-rj-u8", order: "总复习", title: "总复习", unit: null, sync: "pending", content: null }
      ]
    },
    {
      id: "tb-p5-math-bjs", stageId: "primary", gradeId: "p5", subjectId: "math",
      publisher: "北京师范大学出版社", versionName: "北师大版", volume: "五年级上册",
      editionNote: "目录已对照检索结果(2026-11-20)", tocSource: "见 resources/教材资源索引.md;题干仍待纸质核对", sync: "pending",
      chapters: [
        { id: "p5-math-bjs-1", order: "第一单元", title: "小数除法", unit: null, sync: "pending", content: null },
        { id: "p5-math-bjs-2", order: "第二单元", title: "轴对称和平移", unit: null, sync: "pending", content: null },
        { id: "p5-math-bjs-3", order: "第三单元", title: "倍数与因数", unit: null, sync: "pending", content: null },
        { id: "p5-math-bjs-4", order: "第四单元", title: "多边形的面积", unit: null, sync: "pending", content: null },
        { id: "p5-math-bjs-5", order: "第五单元", title: "分数的意义", unit: null, sync: "pending", content: null },
        { id: "p5-math-bjs-6", order: "第六单元", title: "组合图形的面积", unit: null, sync: "pending", content: null },
        { id: "p5-math-bjs-7", order: "第七单元", title: "可能性(含数学好玩,待核对)", unit: null, sync: "pending", content: null }
      ]
    },

    /* ---------- 小学·五年级·语文(统编版) ---------- */
    {
      id: "tb-p5-chinese-tb", stageId: "primary", gradeId: "p5", subjectId: "chinese",
      publisher: "人民教育出版社(统编)", versionName: "统编版", volume: "五年级上册",
      editionNote: "统编版(2019)", tocSource: "目录已对照检索结果(2026-11-20,见 resources/教材资源索引.md);课文原文仍待纸质核对", sync: "pending",
      chapters: [
        { id: "p5-ch-tb-1-1", order: "第1课", title: "白鹭", unit: "第一单元", sync: "pending", content: null },
        {
          id: "p5-ch-tb-1-2", order: "第2课", title: "落花生", unit: "第一单元", sync: "pending", content: {
            meta: { duration: "约2课时 / 40分钟", difficulty: 2, extras: ["教材:统编版五年级上册 第一单元 第2课", "文体:借物喻人散文", "作者:许地山"] },
            objectives: [
              { text: "认识「亩、榨」等生字,会写「亩、播」等字词(字表以教材为准,待核对)", level: "了解" },
              { text: "分角色朗读课文,能说出课文围绕落花生写了哪些内容,体会详略得当", level: "理解" },
              { text: "理解父亲谈论花生的话的含义,学习借物喻人的写作方法", level: "运用" }
            ],
            knowledgePoints: [
              { order: 1, name: "生字新词:亩、榨、榴、吩咐、爱慕(音义待核对)", requirement: "了解" },
              { order: 2, name: "课文脉络:种花生→收花生→尝花生→议花生(详写「议花生」)", requirement: "理解" },
              { order: 3, name: "对比写法:花生与桃子、石榴、苹果的对比", requirement: "理解" },
              { order: 4, name: "借物喻人:由花生的特点悟做人的道理(主旨句理解)", requirement: "运用" }
            ],
            framework: { label: "落花生", children: [
              { label: "种花生、收花生(略写)", children: [ { label: "买种→翻地→播种→浇水→收获", children: [] } ] },
              { label: "尝花生(略写)", children: [ { label: "过收获节,母亲把花生做成食品", children: [] } ] },
              { label: "议花生(详写)", children: [
                { label: "姐姐/哥哥/「我」:花生的好处(味美、榨油、便宜)", children: [] },
                { label: "父亲的话:花生最可贵之处(朴实无华、默默结果)", children: [] },
                { label: "主旨:人要做有用的人,不要做只讲体面而对别人没有好处的人", children: [] }
              ]}
            ]},
            notes: [
              { title: "旁批式精读:三处圈画读懂父亲的话", tags: ["精读", "借物喻人"], blocks: [
                { type: "quote", source: "统编版五上·第2课《落花生》(原文待核对)", sync: "pending", text: "花生的好处很多,有一样最可贵:它的果实埋在地里,不像桃子、石榴、苹果那样,把鲜红嫩绿的果实高高地挂在枝头上,使人一见就生爱慕之心。" },
                { type: "annotation", quote: "它的果实埋在地里……使人一见就生爱慕之心", note: "旁批:对比——把花生与「高挂枝头」的水果对比,突出花生<b>朴实无华、默默奉献</b>的特点。注意「埋在地里」「必须挖起来才知道」这些关键词。" },
                { type: "quote", source: "统编版五上·第2课《落花生》(原文待核对)", sync: "pending", text: "人要做有用的人,不要做只讲体面,而对别人没有好处的人。" },
                { type: "annotation", quote: "人要做有用的人……", note: "旁批:全文<b>主旨句</b>。「体面」= 外表光鲜;「有用」= 对别人有好处。由物及人,这正是<b>借物喻人</b>的落点。" }
              ]}
            ],
            keyPoints: [
              { type: "重点", text: "父亲谈论花生的话:花生最可贵的是什么", why: "主旨所在,课后题与考试都围绕它设问", strategy: "抓三组关键词:埋在地里 / 不显外表 / 有很多好处" },
              { type: "难点", text: "体会借物喻人:由花生的特点悟出做人的道理", why: "从「物」到「人」的思维跳跃对五年级学生有难度,易停留在「花生好吃」", strategy: "用「谁像花生?」迁移:清洁工、边防战士、默默修桌椅的同学" }
            ],
            pitfalls: [
              { wrong: "课文主旨是「花生很有营养、好吃」", right: "主旨是借花生喻人——做朴实无华、对别人有用的人", analysis: "只看「物」,没看到「人」;借物喻人的文章,物的特点是壳,做人的道理才是核" },
              { wrong: "「体面」理解为「有礼貌」", right: "文中的「体面」指外表光鲜好看", analysis: "古今异义/语境义,要带入句子「只讲体面」理解" },
              { wrong: "认为「种花生」写得简略是因为它不重要", right: "略写是为突出「议花生」,详略服从中心", analysis: "详略安排服务于中心思想,不是平均用力" }
            ],
            examples: [
              { sourceNo: "典型例题·阅读理解(仿课后题,非教材原题)", questionSync: "verified",
                question: "父亲说花生「最可贵」的是什么?请结合课文原文说明理由。",
                type: "阅读理解·定位+概括",
                keyIdea: "先定位原文,再抓关键词,最后联系主旨作答——三步走。",
                steps: [
                  { title: "定位", detail: "找到父亲谈论花生的段落(「议花生」部分)", purpose: "审题:问的是父亲的话" },
                  { title: "抓词", detail: "圈出关键词:「埋在地里」「必须挖起来才知道」「不像桃子、石榴、苹果那样」", purpose: "答案的原文依据" },
                  { title: "概括", detail: "花生果实埋在地里、不外显,朴实无华、默默结果", purpose: "用自己的话整合" },
                  { title: "联旨", detail: "联系主旨:父亲实际在借花生教「我」做朴实有用的人", purpose: "答案完整、有深度" }
                ],
                analogy: "答题就像「寻宝」:题干里的「父亲」是藏宝图上的×号,先锁定段落;关键词是宝箱上的锁,一个个打开;最后把宝物(概括)装进盒子(联系主旨)交给老师。",
                hints: ["题目问「结合原文」,你的答案里引原句了吗?", "「最可贵」是和谁对比出来的?找到对比的另一面", "只答花生特点够不够?父亲真正想说什么?"],
                answer: "花生最可贵的是果实埋在地里、不显外表,朴实无华、默默结果(默默奉献)。父亲借花生与桃子、石榴、苹果的对比,教育孩子们做不讲体面、但对别人有用的人。",
                transfers: [
                  { question: "本单元《白鹭》也是借物抒情,两课的「物」与「情」有什么不同?", hint: "白鹭——精巧如诗;花生——朴实有用", answer: "《白鹭》借白鹭的精巧表达喜爱赞美;《落花生》借花生的朴实讲做人道理,一个抒情,一个喻理" },
                  { question: "仿写:借一种植物(竹子/梅花/小草),用一两句话说说做人的道理。", hint: "先写物的特点,再写「像……的人」", answer: "示例:竹子中间是空的,却一节一节向上长——做人可以谦虚,但不能不向上。" }
                ]
              }
            ],
            exerciseAnswers: [
              { no: "课后第1题(题干待核对)", sync: "pending", question: "【待核对·需按教材原题录入】分角色朗读课文。说说课文围绕落花生写了哪些内容。", answer: "写了种花生、收花生、尝花生、议花生四件事,其中「议花生」写得最详细", steps: [ { title: "按顺序找", detail: "按时间与事情发展顺序梳理四件事" }, { title: "辨详略", detail: "议花生篇幅最长、最详细,是重点" } ] },
              { no: "课后第2题(题干待核对)", sync: "pending", question: "【待核对·需按教材原题录入】从课文中找出父亲说的话,说说这些话的意思。", answer: "父亲把花生与桃子、石榴、苹果对比,指出花生朴实无华;进而教育孩子们做有用的人,不要只讲体面", steps: [ { title: "找原句", detail: "定位「议花生」中父亲的两段话" }, { title: "两层意思", detail: "先说花生可贵在哪(物),再说要做怎样的人(人)" } ] }
            ],
            analogies: [
              { target: "借物喻人", source: "给同学画像", mapping: "不说「他很朴实」,而写「他像花生一样,做的事都埋在没人看见的地方」——用具体之物写抽象品质,读者更有画面感" },
              { target: "详略得当", source: "发朋友圈", mapping: "九宫格照片不会平均用力:最想让大家看的那张放中间、多讲几句——课文详写「议花生」就是这个道理" }
            ],
            hints: [
              { scene: "概括课文内容时", text: "先按顺序列出所有事件,再问:哪件事最能表现中心?那件事就是详写的" },
              { scene: "答「含义」题时", text: "把关键词换成「人」再读一遍:花生→像花生一样的人,句子就通了" }
            ],
            practices: [
              { variant: "变式1·字词", question: "给加点字选择读音:榨油(zhà zà)、石榴(liú niú)、吩咐(fēn fēng)(以教材注音为准,待核对)", hint: "平翘舌前后鼻音逐个排除", answer: "zhà / liú / fēn fù" },
              { variant: "变式2·写法", question: "课文为什么把「种花生」写得那么简短?", hint: "想想中心是谁撑起来的", answer: "「议花生」承载主旨,略写种收花生是为了突出重点、详略得当" },
              { variant: "变式3·迁移", question: "生活中哪些人像「花生」?写一段话,要求出现一次对比。", hint: "先写「不像谁那样张扬」,再写「像花生一样……」", answer: "示例略(言之有理、有对比、落在「有用」即可)" }
            ]
          }
        },
        { id: "p5-ch-tb-1-3", order: "第3课", title: "桂花雨", unit: "第一单元", sync: "pending", content: null },
        { id: "p5-ch-tb-1-4", order: "第4课", title: "珍珠鸟", unit: "第一单元", sync: "pending", content: null },
        { id: "p5-ch-tb-2-5", order: "第5课", title: "搭石", unit: "第二单元", sync: "pending", content: null },
        { id: "p5-ch-tb-2-6", order: "第6课", title: "将相和", unit: "第二单元", sync: "pending", content: null },
        { id: "p5-ch-tb-2-7", order: "第7课", title: "什么比猎豹的速度更快", unit: "第二单元", sync: "pending", content: null },
        { id: "p5-ch-tb-2-8", order: "第8课", title: "冀中的地道战", unit: "第二单元", sync: "pending", content: null }
      ]
    },

    /* ---------- 小学·五年级·英语(PEP / 外研) ---------- */
    {
      id: "tb-p5-eng-pep", stageId: "primary", gradeId: "p5", subjectId: "english",
      publisher: "人民教育出版社", versionName: "人教PEP版(三年级起点)", volume: "五年级上册",
      editionNote: "2013课标版", tocSource: "目录已对照检索结果(2026-11-20,见 resources/教材资源索引.md);对话原文仍待纸质核对", sync: "pending",
      chapters: [
        {
          id: "p5-eng-pep-u1", order: "Unit 1", title: "What's he like?", unit: null, sync: "pending", content: {
            meta: { duration: "约6课时 / 45分钟", difficulty: 1, extras: ["教材:人教PEP版五年级上册 Unit 1", "话题:描述人物性格与外貌"] },
            objectives: [
              { text: "能听、说、读、写描述人物性格的形容词(young, funny, kind, strict 等,词表以教材为准)", level: "掌握" },
              { text: "能运用句型 Who's that...? / Is he...? Is she...? 并作出正确回答", level: "运用" },
              { text: "能在真实情境中介绍自己的老师或朋友", level: "运用" }
            ],
            knowledgePoints: [
              { order: 1, name: "核心词汇:young, funny, kind, strict, polite, hard-working, helpful, clever(词表与拼写给定页码待核对)", requirement: "掌握" },
              { order: 2, name: "核心句型:Who's that young lady? — She's... / Is he strict? — Yes, he is. No, he isn't.", requirement: "运用" },
              { order: 3, name: "缩写与代词:he's = he is;区别 his(他的)与 he's(他是)", requirement: "理解" },
              { order: 4, name: "语篇:A Let's talk 对话(教材原文待核对)", requirement: "理解" }
            ],
            framework: { label: "Unit 1 What's he like?", children: [
              { label: "Words(词)", children: [ { label: "性格类形容词 8 个", children: [] }, { label: "反义词对:young↔old, strict↔kind", children: [] } ] },
              { label: "Sentences(句)", children: [ { label: "问人:Who's that...?", children: [] }, { label: "问性格:Is he/she...? 回答:Yes, he/she is. No, he/she isn't.", children: [] } ] },
              { label: "Talk(篇)", children: [ { label: "A Let's talk:谈论新老师", children: [] } ] }
            ]},
            notes: [
              { title: "一张卡片记住「问人三件套」", tags: ["句型", "口语"], blocks: [
                { type: "dialog", lines: [
                  { who: "A", text: "Who's that young lady?", cn: "那位年轻的女士是谁?" },
                  { who: "B", text: "She's Miss Wang, our new English teacher.", cn: "她是王老师,我们的新英语老师。(教材对话原文待核对)" },
                  { who: "A", text: "Is she strict?", cn: "她严格吗?" },
                  { who: "B", text: "No, she isn't. She's very kind.", cn: "不,她非常和蔼。" }
                ]},
                { type: "hintbox", text: "问人先问 Who,再猜 Is he/she...? 就像「先点名,再评价」。" }
              ]}
            ],
            keyPoints: [
              { type: "重点", text: "一般疑问句 Is he/she...? 及其肯定、否定回答", why: "本单元所有对话的骨架,后续单元反复复现", strategy: "口头操练「你问我答」20 组,注意 he/she 与人物性别对应" },
              { type: "难点", text: "he's / she's 与 his / her 的区分", why: "读音相近、拼写只差一撇,初学极易混写", strategy: "口诀「有撇是『是』,无撇是『的』」:he's = he is(他是);his = 他的" }
            ],
            pitfalls: [
              { wrong: "Is she strict? — Yes, she's.", right: "Yes, she is.(肯定回答不能缩写)", analysis: "肯定回答必须用完整形式,否定回答用缩写 No, she isn't." },
              { wrong: "Is he young? — Yes, he is. He's funny.(回答与问句人物不一致)", right: "问 he 答 he,问 she 答 she,人物前后一致", analysis: "答语人称要跟问句走,不能自己换人" }
            ],
            examples: [
              { sourceNo: "情境运用·补全对话(仿 A Let's talk,非教材原题)", questionSync: "verified",
                question: "Lucy 看到一位新老师,想问 Mike 这位老师是谁、严不严格。请补全对话:Lucy: ______ that man? Mike: He's Mr Young, our art teacher. Lucy: ______ strict? Mike: ______, he is.",
                type: "补全对话",
                keyIdea: "先判断「问的是谁」,再选疑问词,最后检查回答里的人称是否呼应。",
                steps: [
                  { title: "看答定问", detail: "答句是 He's Mr Young → 第一空应问「那个人是谁」→ Who's", purpose: "从答语反推问句" },
                  { title: "抓关键词", detail: "第二空后面是形容词 strict → 用一般疑问句 Is he strict?", purpose: "疑问词与词性匹配" },
                  { title: "看标点语气", detail: "第三空后面 he is 为肯定 → 填 Yes", purpose: "肯定否定与后文一致" },
                  { title: "通读检查", detail: "问 he 答 he,人称一致 ✔", purpose: "最后一道保险" }
                ],
                analogy: "补全对话就像「拼积木」:每块积木(答句)上都有凸起(关键词 He's / strict / he is),拿问句去对准凹槽,严丝合缝才算拼对。",
                hints: ["答句的首词往往就是问句疑问词的提示:He's → Who's", "空格后是形容词,该用 What 还是 Is 开头?", "填完通读一遍,人物有没有「中途换人」?"],
                answer: "Who's;Is he;Yes",
                transfers: [
                  { question: "你的数学老师是位年轻的女士吗?用英语问同学并回答。", hint: "Is your maths teacher...? 答 Yes, she is. / No, she isn't.", answer: "示例:Is your maths teacher young? — Yes, she is." },
                  { question: "用三个形容词介绍你最好的朋友,并用上 He's/She's...", hint: "先想人物,再挑性格词", answer: "示例:She's Lily. She's polite and hard-working." }
                ]
              }
            ],
            exerciseAnswers: [
              { no: "A Let's learn 配套练习(编号待核对)", sync: "pending", question: "【待核对·需按教材原题录入】看图选词:一位老爷爷图片对应 (A. young B. old)", answer: "B. old", steps: [ { title: "看图", detail: "图中人物年纪大" }, { title: "辨反义词", detail: "young 年轻 / old 年老,选 old" } ] },
              { no: "Let's spell 配套练习(编号待核对)", sync: "pending", question: "【待核对·需按教材原题录入】判断画线部分读音是否相同:A. happy  B. many(注音待核对)", answer: "相同(/i/)", steps: [ { title: "拆音读词", detail: "hap-py / ma-ny,两个 y 都读 /i/" } ] }
            ],
            analogies: [
              { target: "Is he/she...? 一般疑问句", source: "中文的「……不……?」", mapping: "「他严不严格?」中文靠重复动词,英语靠把 Is 提到句首;回答也只能答「是/不是」,不能答半截 Yes, she's" },
              { target: "he's 与 his", source: "自行车与铃铛", mapping: "he's 像「他是」(带撇=缩成一体),his 像「他的」(无撇=表示所属),长得像,功能完全不同" }
            ],
            hints: [
              { scene: "口头操练时", text: "先在心里给人物「贴标签」(he/she),再开口,避免答着答着换了人" },
              { scene: "书写时", text: "he's 那一撇不能丢——丢了一撇就从「他是」变「他的」,意思全变" }
            ],
            practices: [
              { variant: "变式1·选一选", question: "— Is Mr Young funny? — ______ (A. Yes, he is. B. Yes, she is. C. Yes, he's.)", hint: "问 he 答 he;肯定回答不缩写", answer: "A" },
              { variant: "变式2·连词成句", question: "is / who / that / young / man / ?(连成一句话)", hint: "疑问词开头,man 前放形容词", answer: "Who is that young man?" },
              { variant: "变式3·小作文", question: "用 3 句话介绍一位老师:姓名 + 两个性格形容词 + 一个 Is...? 问句让同学猜。", hint: "句型支架:He's/She's... Is he/she...?", answer: "示例:She's Miss Li. She's kind. Is she your Chinese teacher? — Yes!" }
            ]
          }
        },
        { id: "p5-eng-pep-u2", order: "Unit 2", title: "My week", unit: null, sync: "pending", content: null },
        { id: "p5-eng-pep-u3", order: "Unit 3", title: "What would you like?", unit: null, sync: "pending", content: null },
        { id: "p5-eng-pep-r1", order: "Recycle 1", title: "Recycle 1", unit: null, sync: "pending", content: null },
        { id: "p5-eng-pep-u4", order: "Unit 4", title: "What can you do?", unit: null, sync: "pending", content: null },
        { id: "p5-eng-pep-u5", order: "Unit 5", title: "There is a big bed", unit: null, sync: "pending", content: null },
        { id: "p5-eng-pep-u6", order: "Unit 6", title: "In a nature park", unit: null, sync: "pending", content: null },
        { id: "p5-eng-pep-r2", order: "Recycle 2", title: "Recycle 2", unit: null, sync: "pending", content: null }
      ]
    },
    {
      id: "tb-p5-eng-wy", stageId: "primary", gradeId: "p5", subjectId: "english",
      publisher: "外语教学与研究出版社", versionName: "外研版(三年级起点)", volume: "五年级上册",
      editionNote: "三起五上(2026-11-20 已核对 Module 1,其余待核对)", tocSource: "见 resources/教材资源索引.md", sync: "pending",
      chapters: [
        { id: "p5-eng-wy-m1u1", order: "Module 1", title: "Unit 1 Did you come back yesterday?", unit: null, sync: "pending", content: null },
        { id: "p5-eng-wy-m1u2", order: "Module 1", title: "Unit 2 We bought ice creams.", unit: null, sync: "pending", content: null },
        { id: "p5-eng-wy-m2", order: "Module 2", title: "Module 2(题名待核对)", unit: null, sync: "pending", content: null }
      ]
    },

    /* ---------- 初中·八年级·物理(人教版) ---------- */
    {
      id: "tb-j8-phy-rj", stageId: "junior", gradeId: "j8", subjectId: "physics",
      publisher: "人民教育出版社", versionName: "人教版", volume: "八年级上册",
      editionNote: "2024新版", tocSource: "目录已对照检索结果(2026-11-20,见 resources/教材资源索引.md;2012版差异已注明);题干仍待纸质核对", sync: "pending",
      chapters: [
        { id: "j8-phy-rj-0", order: "绪言", title: "科学探索之旅", unit: null, sync: "pending", content: null },
        { id: "j8-phy-rj-1-1", order: "第1节", title: "长度和时间的测量", unit: "第一章 机械运动", sync: "pending", content: null },
        { id: "j8-phy-rj-1-2", order: "第2节", title: "运动的描述", unit: "第一章 机械运动", sync: "pending", content: null },
        {
          id: "j8-phy-rj-1-3", order: "第3节", title: "运动的快慢", unit: "第一章 机械运动", sync: "pending", content: {
            meta: { duration: "约2课时 / 45分钟", difficulty: 2, extras: ["教材:人教版八年级上册 第一章 第3节", "前置知识:长度与时间的单位换算"] },
            objectives: [
              { text: "能用速度 v 描述物体运动的快慢,说出比较快慢的两种方法", level: "理解" },
              { text: "掌握速度公式 v = s/t 及单位 m/s、km/h,会进行 1 m/s = 3.6 km/h 换算", level: "掌握" },
              { text: "能用公式进行简单计算,规范书写「已知—公式—代入—作答」", level: "运用" }
            ],
            knowledgePoints: [
              { order: 1, name: "比较运动快慢的两种方法:相同时间比路程(观众法)/ 相同路程比时间(裁判法)", requirement: "理解" },
              { order: 2, name: "速度:定义(路程与时间之比)、公式 v = s/t、单位 m/s 与 km/h", requirement: "掌握" },
              { order: 3, name: "单位换算:1 m/s = 3.6 km/h", requirement: "掌握" },
              { order: 4, name: "匀速直线运动与变速运动的平均速度(总路程/总时间)", requirement: "理解" }
            ],
            framework: { label: "运动的快慢(速度)", children: [
              { label: "怎么比快慢", children: [ { label: "观众:同时出发,谁在前谁快(同时间比路程)", children: [] }, { label: "裁判:同一路程,谁用时少谁快(同路程比时间)" } ] },
              { label: "速度 v", children: [ { label: "定义:单位时间内通过的路程", children: [] }, { label: "公式:v = s / t", children: [] }, { label: "单位:m/s、km/h;1 m/s = 3.6 km/h", children: [] } ] },
              { label: "两种运动", children: [ { label: "匀速直线运动:速度不变", children: [] }, { label: "变速运动:用平均速度描述 v̄ = 总路程/总时间", children: [] } ] }
            ]},
            notes: [
              { title: "速度公式卡 + 单位换算口诀", tags: ["公式", "单位"], blocks: [
                { type: "formula", text: "v = s / t", note: "速度 = 路程 ÷ 时间;单位:m/s 或 km/h;变形式 s = vt,t = s / v" },
                { type: "hintbox", text: "换算口诀:m/s 变 km/h 乘 3.6;km/h 变 m/s 除以 3.6。例:15 m/s = 54 km/h;72 km/h = 20 m/s。" }
              ]}
            ],
            keyPoints: [
              { type: "重点", text: "速度公式的物理意义、单位换算与规范计算", why: "力学计算的第一块基石,后续功率 P=W/t、压强 p=F/S 都是同一结构", strategy: "严格四步书写:已知(统一单位)→ 公式 → 代入(带单位)→ 作答" },
              { type: "难点", text: "平均速度 ≠ 速度的平均", why: "学生习惯用 (v1+v2)/2 求平均,物理上错误", strategy: "牢记定义式 v̄ = 总路程 / 总时间,用一道前后两段路程的题算出差别,印象深刻" }
            ],
            pitfalls: [
              { wrong: "直接把 54 km/h 与 2 min 代入 s = vt 得 s = 108 km", right: "先统一单位:54 km/h = 15 m/s,2 min = 120 s,再计算 s = 1800 m", analysis: "单位不统一就代入,数值差出几十倍;计算题第一步永远是「化单位」" },
              { wrong: "认为 1 m/s < 1 km/h(因为 1 < 1000)", right: "1 m/s = 3.6 km/h > 1 km/h", analysis: "比大小必须换算成同一单位;m/s 是「更大」的单位" },
              { wrong: "前一半路程速度 v1、后一半路程速度 v2,平均速度 = (v1+v2)/2", right: "v̄ = 总路程 / 总时间 = 2v1v2 / (v1+v2)", analysis: "平均速度是「总量比总量」,不是算术平均" }
            ],
            examples: [
              { sourceNo: "教材例题(编号待核对,原文以教材为准)", questionSync: "pending",
                question: "一辆汽车在平直公路上匀速行驶,速度为 54 km/h,行驶了 2 min。求汽车通过的路程。",
                type: "公式计算·速度公式的变形应用",
                keyIdea: "先统一单位,再选公式变形 s = vt,代入时数字和单位一起算。",
                steps: [
                  { title: "已知", detail: "v = 54 km/h = 15 m/s;t = 2 min = 120 s", purpose: "统一国际单位" },
                  { title: "公式", detail: "由 v = s/t 变形得 s = v t", purpose: "求路程" },
                  { title: "代入", detail: "s = 15 m/s × 120 s = 1800 m", purpose: "数字带单位运算" },
                  { title: "作答", detail: "汽车通过的路程为 1800 m(即 1.8 km)", purpose: "完整表述" }
                ],
                analogy: "单位就像「人民币与外币」:54 km/h 与 120 s 是两种「币种」,不换汇直接相乘,结果毫无意义;先统统换成 m 和 s 这套「国际货币」,计算才作数。",
                hints: ["动笔前先问:已知量的单位统一了吗?", "要求的是 s、v 还是 t?公式要不要变形?", "算出的 1800 带什么单位?「米」能不能自动长出来?"],
                answer: "s = v t = 15 m/s × 120 s = 1800 m。汽车通过的路程为 1800 m。",
                transfers: [
                  { question: "72 km/h 合多少 m/s?", hint: "除以 3.6", answer: "20 m/s" },
                  { question: "同学百米测试跑 12.5 s,他的平均速度是多少 m/s?相当于多少 km/h?", hint: "v̄ = 100 m ÷ 12.5 s,再 ×3.6", answer: "8 m/s = 28.8 km/h" },
                  { question: "前 300 m 用时 60 s,后 300 m 用时 40 s,全程平均速度是多少?", hint: "全程 600 m,总时间 100 s,别用速度平均", answer: "6 m/s(而非 (5+7.5)/2 = 6.25)" }
                ]
              }
            ],
            exerciseAnswers: [
              { no: "动手动脑学物理·第1题(编号待核对)", sync: "pending", question: "【待核对·需按教材原题录入】速度是用来表示什么的物理量?", answer: "速度表示物体运动快慢,等于单位时间内通过的路程", steps: [ { title: "定义回忆", detail: "速度 = 路程/时间,数值越大运动越快" } ] },
              { no: "动手动脑学物理·第2题(编号待核对)", sync: "pending", question: "【待核对·需按教材原题录入】单位换算:36 km/h = ____ m/s", answer: "10 m/s", steps: [ { title: "口诀", detail: "km/h → m/s 除以 3.6:36 ÷ 3.6 = 10" } ] }
            ],
            analogies: [
              { target: "比较快慢的两种方法", source: "运动会", mapping: "看台上观众看谁冲在前面(同时间比路程);终点裁判掐表排名(同路程比时间)。速度把两种比法统一成一个数" },
              { target: "平均速度", source: "全程平均分", mapping: "平均速度像学期总评:不看你单科最高一次,而看「总路程/总时间」这个总量比" }
            ],
            hints: [
              { scene: "计算题动笔前", text: "把所有已知量换算成 m、s、m/s 写成「已知」,这是拿步骤分的第一步" },
              { scene: "做完检查时", text: "用生活常识验数量级:人跑 10 m/s?博尔特才接近 10 m/s,算出人 30 m/s 肯定错了" }
            ],
            practices: [
              { variant: "变式1·单位", question: "完成换算:15 m/s = ____ km/h;54 km/h = ____ m/s", hint: "乘除 3.6", answer: "54 km/h;15 m/s" },
              { variant: "变式2·逆求", question: "一辆车以 20 m/s 匀速行驶,通过 1.8 km 路程需要多长时间?", hint: "t = s/v,先把 1.8 km 化成 1800 m", answer: "90 s" },
              { variant: "变式3·综合", question: "前半程 60 m 用 10 s,后半程 60 m 用 6 s,全程平均速度?", hint: "总路程 120 m ÷ 总时间 16 s", answer: "7.5 m/s" }
            ]
          }
        },
        { id: "j8-phy-rj-1-4", order: "第4节", title: "测量平均速度", unit: "第一章 机械运动", sync: "pending", content: null },
        { id: "j8-phy-rj-2-1", order: "第1节", title: "声音的产生与传播", unit: "第二章 声现象", sync: "pending", content: null },
        { id: "j8-phy-rj-2-2", order: "第2节", title: "声音的特性", unit: "第二章 声现象", sync: "pending", content: null },
        { id: "j8-phy-rj-2-3", order: "第3节", title: "声的利用", unit: "第二章 声现象", sync: "pending", content: null },
        { id: "j8-phy-rj-2-4", order: "第4节", title: "噪声的危害和控制", unit: "第二章 声现象", sync: "pending", content: null },
        { id: "j8-phy-rj-3-1", order: "第1节", title: "温度", unit: "第三章 物态变化", sync: "pending", content: null },
        { id: "j8-phy-rj-3-2", order: "第2节", title: "熔化和凝固", unit: "第三章 物态变化", sync: "pending", content: null },
        { id: "j8-phy-rj-3-3", order: "第3节", title: "汽化和液化", unit: "第三章 物态变化", sync: "pending", content: null },
        { id: "j8-phy-rj-3-4", order: "第4节", title: "升华和凝华", unit: "第三章 物态变化", sync: "pending", content: null },
        { id: "j8-phy-rj-3-5", order: "第5节", title: "跨学科实践:探索厨房中的物态变化问题", unit: "第三章 物态变化", sync: "pending", content: null },
        { id: "j8-phy-rj-4-1", order: "第1节", title: "光的直线传播", unit: "第四章 光现象", sync: "pending", content: null },
        { id: "j8-phy-rj-4-2", order: "第2节", title: "光的反射", unit: "第四章 光现象", sync: "pending", content: null },
        { id: "j8-phy-rj-4-3", order: "第3节", title: "平面镜成像", unit: "第四章 光现象", sync: "pending", content: null },
        { id: "j8-phy-rj-4-4", order: "第4节", title: "光的折射", unit: "第四章 光现象", sync: "pending", content: null },
        { id: "j8-phy-rj-4-5", order: "第5节", title: "光的色散", unit: "第四章 光现象", sync: "pending", content: null },
        { id: "j8-phy-rj-5-1", order: "第1节", title: "透镜", unit: "第五章 透镜及其应用", sync: "pending", content: null },
        { id: "j8-phy-rj-5-2", order: "第2节", title: "生活中的透镜", unit: "第五章 透镜及其应用", sync: "pending", content: null },
        { id: "j8-phy-rj-5-3", order: "第3节", title: "凸透镜成像的规律", unit: "第五章 透镜及其应用", sync: "pending", content: null },
        { id: "j8-phy-rj-5-4", order: "第4节", title: "眼睛和眼镜", unit: "第五章 透镜及其应用", sync: "pending", content: null },
        { id: "j8-phy-rj-5-5", order: "第5节", title: "显微镜和望远镜", unit: "第五章 透镜及其应用", sync: "pending", content: null },
        { id: "j8-phy-rj-6-1", order: "第1节", title: "质量", unit: "第六章 质量与密度", sync: "pending", content: null },
        { id: "j8-phy-rj-6-2", order: "第2节", title: "密度", unit: "第六章 质量与密度", sync: "pending", content: null },
        { id: "j8-phy-rj-6-3", order: "第3节", title: "测量物质的密度", unit: "第六章 质量与密度", sync: "pending", content: null },
        { id: "j8-phy-rj-6-4", order: "第4节", title: "密度与社会生活", unit: "第六章 质量与密度", sync: "pending", content: null }
      ]
    },

    /* ---------- 初中·九年级·化学(人教版) ---------- */
    {
      id: "tb-j9-chem-rj", stageId: "junior", gradeId: "j9", subjectId: "chemistry",
      publisher: "人民教育出版社", versionName: "人教版", volume: "九年级上册",
      editionNote: "2024新版(第一~四单元目录已对照,第五单元细目待核对)", tocSource: "见 resources/教材资源索引.md;题干仍待纸质核对", sync: "pending",
      chapters: [
        { id: "j9-chem-rj-1-1", order: "课题1", title: "物质的变化和性质", unit: "第一单元 走进化学世界", sync: "pending", content: null },
        { id: "j9-chem-rj-1-2", order: "课题2", title: "化学是一门以实验为基础的科学", unit: "第一单元 走进化学世界", sync: "pending", content: null },
        { id: "j9-chem-rj-1-3", order: "课题3", title: "走进化学实验室", unit: "第一单元 走进化学世界", sync: "pending", content: null },
        {
          id: "j9-chem-rj-2-1", order: "课题1", title: "空气", unit: "第二单元 我们周围的空气", sync: "pending", content: {
            meta: { duration: "约2课时 / 45分钟", difficulty: 2, extras: ["教材:人教版九年级上册 第二单元 课题1", "前置知识:物理变化与化学变化"] },
            objectives: [
              { text: "说出空气的主要成分及各成分的体积分数", level: "掌握" },
              { text: "了解「红磷燃烧测定空气里氧气含量」实验的原理、现象与结论", level: "理解" },
              { text: "初步区分纯净物与混合物,并能举出实例", level: "了解" }
            ],
            knowledgePoints: [
              { order: 1, name: "空气的成分(按体积分数):氮气约78%、氧气约21%、稀有气体0.94%、二氧化碳0.03%、其他气体和杂质0.03%(数值以教材为准,待核对)", requirement: "掌握" },
              { order: 2, name: "测定氧气含量实验:红磷燃烧消耗氧气 → 瓶内压强减小 → 水被压入约 1/5", requirement: "理解" },
              { order: 3, name: "实验误差分析(水面少于 1/5 的原因:红磷不足、未冷却、漏气)", requirement: "理解" },
              { order: 4, name: "纯净物与混合物的判别", requirement: "了解" }
            ],
            framework: { label: "空气", children: [
              { label: "空气由什么组成", children: [ { label: "体积分数:N₂ 78% / O₂ 21% / 稀有 0.94% / CO₂ 0.03%", children: [] }, { label: "实验:红磷燃烧法测 O₂ 含量", children: [] } ] },
              { label: "实验三问", children: [ { label: "现象:大量白烟,冷却后进水约 1/5", children: [] }, { label: "原理:压强差(消耗 O₂ → 气压减小)", children: [] }, { label: "误差:红磷不足/未冷却/漏气 → 少于 1/5", children: [] } ] },
              { label: "物质分类", children: [ { label: "纯净物:氧气、氮气(一种物质)", children: [] }, { label: "混合物:空气、矿泉水(多种物质)", children: [] } ] }
            ]},
            notes: [
              { title: "一张表 + 一个方程式拿下「测氧气」", tags: ["实验", "方程式"], blocks: [
                { type: "table", head: ["空气成分", "体积分数(待核对)", "备注"], rows: [["氮气 N₂", "约 78%", "约占空气大部分"], ["氧气 O₂", "约 21%", "支持燃烧、供给呼吸"], ["稀有气体", "0.94%", "氦氖氩氪氙"], ["二氧化碳 CO₂", "0.03%", "光合作用原料"], ["其他气体和杂质", "0.03%", "—"]] },
                { type: "formula", text: "红磷 + 氧气 —点燃→ 五氧化二磷    (4P + 5O₂ =点燃= 2P₂O₅)", note: "生成物五氧化二磷是固体小颗粒——这就是瓶中「白烟」的来源" },
                { type: "steps", items: [
                  { title: "点燃红磷", detail: "伸入集气瓶并迅速塞紧瓶塞", purpose: "消耗瓶内氧气" },
                  { title: "观察现象", detail: "瓶内出现大量白烟", purpose: "生成固体小颗粒 P₂O₅" },
                  { title: "冷却打开弹簧夹", detail: "烧杯中的水倒入瓶中,约占瓶内空气体积的 1/5", purpose: "压强差让水「补位」" }
                ]}
              ]}
            ],
            keyPoints: [
              { type: "重点", text: "空气成分的体积分数与测氧气含量实验", why: "中考高频考点,实验现象、误差分析反复出现", strategy: "记牢「进水约 1/5」这条主线,现象-原理-误差一串记" },
              { type: "难点", text: "用压强差解释进水原因", why: "涉及「消耗气体→压强减小→大气压推水」的因果链,学生易只会背现象", strategy: "类比密封果汁盒吸一口会瘪:外界大气压「推」水进瓶" }
            ],
            pitfalls: [
              { wrong: "现象写成「产生大量白雾」", right: "大量白烟(白色固体小颗粒)", analysis: "烟是固体小颗粒,雾是小液滴;P₂O₅ 是固体,应为白烟" },
              { wrong: "用木炭、硫代替红磷做该实验", right: "不能用:木炭、硫燃烧生成气体(CO₂/SO₂),瓶内压强几乎不变,水面不上升", analysis: "替代药品必须「只消耗气体、不生成气体」" },
              { wrong: "空气成分 78% 记成质量分数", right: "是体积分数", analysis: "「空气中氧气约占 21%」未加说明时默认指体积分数" }
            ],
            examples: [
              { sourceNo: "典型例题·实验探究(仿教材实验,非教材原题)", questionSync: "verified",
                question: "用红磷燃烧法测定空气里氧气含量,冷却后进入瓶中的水约占总容积的 1/5。(1) 这说明了什么?(2) 若进入的水明显少于 1/5,可能的原因有哪些?",
                type: "实验分析·现象与误差",
                keyIdea: "抓住因果链:红磷燃烧消耗 O₂ → 瓶内气压减小 → 大气压把水压入;误差都来自「O₂ 没耗尽」或「装置不严」。",
                steps: [
                  { title: "解释现象", detail: "红磷燃烧消耗瓶内氧气,生成固体 P₂O₅,气体减少 → 瓶内气压小于外界", purpose: "因果链第一环" },
                  { title: "水的角色", detail: "打开弹簧夹后,外界大气压把烧杯中的水压入瓶中,填补被消耗氧气的体积", purpose: "压强差驱动" },
                  { title: "得出结论", detail: "进水约占 1/5,说明氧气约占空气体积的 1/5(21%)", purpose: "定量结论" },
                  { title: "误差分析", detail: "少于 1/5 的可能原因:①红磷量不足,O₂ 未耗尽;②未冷却至室温就读数;③装置漏气", purpose: "逐环排查" }
                ],
                analogy: "把集气瓶想象成「密封果汁盒」:红磷燃烧就像用吸管吸走盒里的一部分果汁(O₂),盒内变「空」、气压变低,盒子会被大气压压瘪;这个实验不让盒子瘪,而是开个小口让水被「推进来」填补空缺——推进来多少,就说明吸走了多少。",
                hints: ["进水的直接原因是「谁」在推?瓶内气压为什么变小?", "红磷燃烧后,瓶内气体变多了还是变少了?生成物是什么状态?", "误差分析按「氧气有没有耗尽、装置严不严、读数时机对不对」三条线排查"],
                answer: "(1) 说明氧气约占空气体积的 1/5。(2) 原因:红磷量不足;未冷却至室温;装置漏气(外界空气进入)。",
                transfers: [
                  { question: "若用足量木炭代替红磷(其他条件相同),实验能否成功?为什么?", hint: "木炭燃烧生成什么状态的物质?", answer: "不能。木炭生成二氧化碳气体,瓶内压强几乎不变,水面基本不上升" },
                  { question: "实验前为什么要先点燃红磷再迅速伸入瓶中?", hint: "防止什么气体提前跑掉?", answer: "防止燃烧时瓶内空气因受热膨胀逸出,保证测得准确" }
                ]
              }
            ],
            exerciseAnswers: [
              { no: "习题·第1题(编号待核对)", sync: "pending", question: "【待核对·需按教材原题录入】空气的成分按体积分数计算,含量最多的是(  )", answer: "氮气(约78%)", steps: [ { title: "回忆成分表", detail: "N₂ 78% > O₂ 21% > 稀有 0.94% > 其他" } ] },
              { no: "习题·第2题(编号待核对)", sync: "pending", question: "【待核对·需按教材原题录入】下列属于纯净物的是:A.空气 B.氧气 C.矿泉水", answer: "B", steps: [ { title: "判别标准", detail: "只含一种物质为纯净物;空气、矿泉水含多种物质" } ] }
            ],
            analogies: [
              { target: "压强差进水", source: "密封果汁盒吸一口会瘪", mapping: "盒内(瓶内)物质变少 → 气压降低 → 外界大气压「挤压/推入」;实验用进水量来「计量」被消耗的氧气" },
              { target: "体积分数", source: "教室里的同学占比", mapping: "全班 100 人里 78 个戴红领巾:78% 是「人数比」不是「体重比」——体积分数同理,比的是体积" }
            ],
            hints: [
              { scene: "描述实验现象时", text: "按「烟/光/水」三看顺序说:瓶内什么颜色颗粒?水面变化多少?别漏「冷却后」三个字" },
              { scene: "做误差分析题时", text: "先分类:药品问题(不足)、操作问题(未冷却)、装置问题(漏气),逐类排查不遗漏" }
            ],
            practices: [
              { variant: "变式1·记忆", question: "默写空气各成分体积分数(氮气/氧气/稀有气体/二氧化碳)。", hint: "78-21-0.94-0.03", answer: "氮气78%、氧气21%、稀有气体0.94%、二氧化碳0.03%" },
              { variant: "变式2·迁移", question: "该实验中红磷需「过量」,原因是什么?", hint: "过量才能保证什么?", answer: "保证瓶内氧气完全反应耗尽,水面才能上升至约1/5" },
              { variant: "变式3·拓展", question: "能否用铁丝代替红磷?(提示:铁在空气中能否燃烧?)", hint: "铁丝只在纯氧中燃烧", answer: "不能,铁在空气中不能燃烧,无法消耗瓶内氧气" }
            ]
          }
        },
        { id: "j9-chem-rj-2-2", order: "课题2", title: "氧气", unit: "第二单元 我们周围的空气", sync: "pending", content: null },
        { id: "j9-chem-rj-2-3", order: "课题3", title: "制取氧气", unit: "第二单元 我们周围的空气", sync: "pending", content: null },
        { id: "j9-chem-rj-2-e1", order: "实验活动1", title: "氧气的实验室制取与性质", unit: "第二单元 我们周围的空气", sync: "pending", content: null },
        { id: "j9-chem-rj-3-1", order: "课题1", title: "分子和原子", unit: "第三单元 物质构成的奥秘", sync: "pending", content: null },
        { id: "j9-chem-rj-3-2", order: "课题2", title: "原子的结构", unit: "第三单元 物质构成的奥秘", sync: "pending", content: null },
        { id: "j9-chem-rj-3-3", order: "课题3", title: "元素", unit: "第三单元 物质构成的奥秘", sync: "pending", content: null },
        { id: "j9-chem-rj-4-1", order: "课题1", title: "水资源及其利用(2024新版课题名)", unit: "第四单元 自然界的水", sync: "pending", content: null },
        { id: "j9-chem-rj-4-2", order: "课题2", title: "水的组成", unit: "第四单元 自然界的水", sync: "pending", content: null },
        { id: "j9-chem-rj-4-3", order: "课题3", title: "物质组成的表示(2024新版课题名)", unit: "第四单元 自然界的水", sync: "pending", content: null },
        { id: "j9-chem-rj-5-0", order: "第五单元", title: "化学反应的定量关系(细目待核对)", unit: null, sync: "pending", content: null }
      ]
    },

    /* ---------- 初中·七年级·历史(统编版) ---------- */
    {
      id: "tb-j7-his-tb", stageId: "junior", gradeId: "j7", subjectId: "history",
      publisher: "人民教育出版社(统编)", versionName: "统编版", volume: "七年级上册",
      editionNote: "2024新版", tocSource: "目录已对照检索结果(2026-11-20,见 resources/教材资源索引.md);课文表述仍待纸质核对", sync: "pending",
      chapters: [
        { id: "j7-his-tb-4", order: "第4课", title: "夏商西周王朝的更替(2024新版课名)", unit: "第二单元 夏商周时期", sync: "pending", content: null },
        { id: "j7-his-tb-6", order: "第5课", title: "动荡变化中的春秋时期(2024新版课名)", unit: "第二单元 夏商周时期", sync: "pending", content: null },
        {
          id: "j7-his-tb-8", order: "第7课", title: "百家争鸣", unit: "第二单元 夏商周时期", sync: "pending", content: {
            meta: { duration: "约1课时 / 45分钟", difficulty: 2, extras: ["教材:统编版《中国历史》七年级上册 第7课(2024新版)", "时代背景:春秋战国——社会大变革"] },
            objectives: [
              { text: "知道老子、孔子的生平与主要思想主张", level: "了解" },
              { text: "了解战国时期墨、儒、道、法等学派的代表人物及核心主张", level: "理解" },
              { text: "理解「百家争鸣」局面出现的原因与历史影响", level: "理解" }
            ],
            knowledgePoints: [
              { order: 1, name: "老子:道家学派创始人,《道德经》,顺应自然、事物有对立面且可相互转化", requirement: "了解" },
              { order: 2, name: "孔子:儒家学派创始人,《论语》(弟子整理),核心思想「仁」、为政以德、开创私学有教无类", requirement: "掌握" },
              { order: 3, name: "战国百家:墨家墨子(兼爱、非攻)、儒家孟子(仁政)、道家庄子(顺应自然)、法家韩非(以法治国、中央集权)", requirement: "掌握" },
              { order: 4, name: "百家争鸣:背景(社会大变革)与影响(促进思想和学术繁荣,成为传统文化先声)", requirement: "理解" }
            ],
            framework: { label: "百家争鸣", children: [
              { label: "春秋:两位奠基人", children: [ { label: "老子(道家):《道德经》、辩证思维", children: [] }, { label: "孔子(儒家):仁、为政以德、教育贡献", children: [] } ] },
              { label: "战国:百家争鸣", children: [ { label: "墨家·墨子:兼爱、非攻、尚贤", children: [] }, { label: "儒家·孟子:仁政、民贵君轻", children: [] }, { label: "道家·庄子:顺应自然和民心", children: [] }, { label: "法家·韩非:以法治国、君主专制中央集权", children: [] } ] },
              { label: "为什么争、争出了什么", children: [ { label: "背景:铁器牛耕→社会大变革→士人献策", children: [] }, { label: "影响:思想学术繁荣,传统文化源头之一", children: [] } ] }
            ]},
            notes: [
              { title: "一张时间轴 + 一套学派卡", tags: ["时间轴", "卡片"], blocks: [
                { type: "timeline", items: [
                  { when: "春秋晚期", text: "老子创立道家;孔子创立儒家,兴办私学" },
                  { when: "战国", text: "墨家、儒家(孟子)、道家(庄子)、法家(韩非)等各抒己见" },
                  { when: "影响", text: "百家争鸣促进思想繁荣,成为中国传统文化的重要先声" }
                ]},
                { type: "cards", cards: [
                  { title: "墨家", subtitle: "墨子", body: "兼爱、非攻、尚贤——像「和平志愿者」" },
                  { title: "儒家", subtitle: "孔子→孟子", body: "仁、仁政、为政以德——像「德育班主任」" },
                  { title: "道家", subtitle: "老子→庄子", body: "顺应自然、无为而治——像「顺其自然派」" },
                  { title: "法家", subtitle: "韩非", body: "以法治国、中央集权——像「纪律委员」" }
                ]}
              ]}
            ],
            keyPoints: [
              { type: "重点", text: "孔子的思想与教育贡献", why: "儒家思想影响两千年,是考试与教材的双重重点", strategy: "记三句话:核心「仁」、治国「为政以德」、教育「有教无类+创办私学」" },
              { type: "难点", text: "区分各家主张(易混淆)", why: "诸子观点在选择题中常交叉设错", strategy: "用「治班方案」类比绑定记忆(见类比),一人一岗位不串岗" }
            ],
            pitfalls: [
              { wrong: "「仁政」是孔子提出的", right: "「仁」是孔子;「仁政」「民贵君轻」是孟子", analysis: "孔孟常连称,主张要分开记:孔子「仁」,孟子「仁政」" },
              { wrong: "「无为而治」是法家主张", right: "是道家(老子/庄子);法家主张以法治国、加强君主权力", analysis: "「无为」与「法治」方向相反,最易互串" },
              { wrong: "《论语》是孔子写的", right: "《论语》由孔子弟子及再传弟子整理记录", analysis: "记录者是弟子,类似「课堂笔记合集」" }
            ],
            examples: [
              { sourceNo: "典型例题·选择题(仿中考真题风格,非教材原题)", questionSync: "verified",
                question: "战国时期,主张「兼爱」「非攻」的思想家是(  )。A.墨子 B.孟子 C.庄子 D.韩非",
                type: "选择题·人物-主张匹配",
                keyIdea: "抓关键词「兼爱、非攻」→ 锁定墨家 → 逐项排除。",
                steps: [
                  { title: "抓关键词", detail: "题干两词「兼爱」「非攻」:反对战争、人人互爱", purpose: "定位学派" },
                  { title: "匹配学派", detail: "墨家创始人墨子主张兼爱、非攻、尚贤", purpose: "锁定答案 A" },
                  { title: "逐项排除", detail: "孟子—仁政;庄子—顺应自然;韩非—以法治国", purpose: "双重确认" }
                ],
                analogy: "做题像「接暗号」:每个学派都有自己的接头暗号——听到「兼爱非攻」喊墨家,听到「仁政」喊孟子,听到「无为」喊道家,听到「法治中央集权」喊韩非。暗号一响,人物自来。",
                hints: ["先圈出题干中的思想关键词,别急着看选项", "四个选项分属哪些学派?各自的「暗号」是什么?", "代入验证:墨子的三项主张里有没有「非攻」?"],
                answer: "A。墨子是墨家创始人,主张「兼爱」「非攻」。",
                transfers: [
                  { question: "「民为贵,社稷次之,君为轻」体现谁的主张?", hint: "关键词「民贵君轻」", answer: "孟子(仁政思想)" },
                  { question: "材料:「顺其自然,无为而治。」它最接近哪家观点?", hint: "「无为」是哪家的暗号?", answer: "道家(老子、庄子)" },
                  { question: "若你是战国时期某国国君,要快速富国强兵,你会采纳谁的主张?说明理由。", hint: "乱世重实效,哪家主张最「硬」?", answer: "示例:采纳韩非(法家)主张,以法治国、奖励耕战、加强集权,见效快(秦国的实践可作证据)" }
                ]
              }
            ],
            exerciseAnswers: [
              { no: "问题思考(题干待核对)", sync: "pending", question: "【待核对·需按教材原题录入】孔子有哪些主要思想?他在教育方面有什么贡献?", answer: "思想:核心是「仁」,提倡为政以德;教育:创办私学、有教无类,提出因材施教等(表述以教材为准)", steps: [ { title: "分领域作答", detail: "按「思想」「政治」「教育」三条线组织答案" } ] },
              { no: "课后活动(题干待核对)", sync: "pending", question: "【待核对·需按教材原题录入】列表归纳战国时期各学派及其代表人物、主要主张。", answer: "墨家墨子—兼爱非攻;儒家孟子—仁政;道家庄子—顺应自然;法家韩非—以法治国、中央集权", steps: [ { title: "三列归纳", detail: "学派 / 代表人物 / 主张,一学派一行" } ] }
            ],
            analogies: [
              { target: "诸子百家", source: "班级治班方案大讨论", mapping: "班主任问「怎么把班治好」:儒家像德育组长(以德服人),法家像纪律委员(班规严明、有奖有罚),道家像随缘代表(顺其自然),墨家像热心志愿者(互爱互助、反对打架)。每家方案都能自圆其说,各有适用场景" },
              { target: "百家争鸣的背景", source: "公司转型期人人出方案", mapping: "社会大变革 = 公司面临转型;各家士人 = 纷纷上方案的员工;谁家方案被采纳,谁就「入职变法」(如法家与秦)" }
            ],
            hints: [
              { scene: "做人物-主张匹配题时", text: "先给每个学派写一个「暗号词」,再看选项,绝不凭印象选" },
              { scene: "答「影响」类大题时", text: "从「当时」和「后世」两个时间层作答:当时促进思想繁荣,后世成为传统文化源头" }
            ],
            practices: [
              { variant: "变式1·选择", question: "「知己知彼,百战不殆」反映的兵家智慧与下列哪家思想同属战国时期的争鸣舞台?(结合教材兵家内容,待核对) A.孙膑 B.老子 C.孔子 D.孟子", hint: "兵家代表是谁?", answer: "A(孙膑,兵家;表述以教材为准)" },
              { variant: "变式2·材料", question: "材料:「治世不一道,便国不法古。」该言论最接近哪家?体现怎样的治国取向?", hint: "「不法古」= 反对守旧,主张变革", answer: "法家(商鞅/韩非一脉);主张变革、以法治国、强化君主权力" },
              { variant: "变式3·论述", question: "小论文:如果诸子百家开「新闻发布会」,请为每家写一句 30 字以内的「施政口号」。", hint: "口号要带上各家暗号词", answer: "示例:儒家「以德服人,仁者爱人」;法家「法比天大,令行禁止」;道家「顺其自然,少折腾」;墨家「兼爱天下,非攻和平」" }
            ]
          }
        },
        { id: "j7-his-tb-8b", order: "第8课", title: "夏商周时期的科技与文化", unit: "第二单元 夏商周时期", sync: "pending", content: null },
        { id: "j7-his-tb-9", order: "第9课", title: "秦统一中国", unit: "第三单元 秦汉时期:统一多民族封建国家的建立和巩固", sync: "pending", content: null },
        { id: "j7-his-tb-10", order: "第10课", title: "秦末农民大起义", unit: "第三单元 秦汉时期:统一多民族封建国家的建立和巩固", sync: "pending", content: null },
        { id: "j7-his-tb-11", order: "第11课", title: "西汉建立和「文景之治」", unit: "第三单元 秦汉时期:统一多民族封建国家的建立和巩固", sync: "pending", content: null },
        { id: "j7-his-tb-14", order: "第14课", title: "丝绸之路的开通与经营西域", unit: "第三单元 秦汉时期:统一多民族封建国家的建立和巩固", sync: "pending", content: null }
      ]
    },

    /* ---------- 初中·八年级·地理(人教版) ---------- */
    {
      id: "tb-j8-geo-rj", stageId: "junior", gradeId: "j8", subjectId: "geography",
      publisher: "人民教育出版社", versionName: "人教版", volume: "八年级上册",
      editionNote: "2013课标版", tocSource: "目录已对照检索结果(2026-11-20,见 resources/教材资源索引.md);课文表述仍待纸质核对", sync: "pending",
      chapters: [
        { id: "j8-geo-rj-1-1", order: "第一节", title: "疆域", unit: "第一章 从世界看中国", sync: "pending", content: null },
        { id: "j8-geo-rj-1-2", order: "第二节", title: "人口", unit: "第一章 从世界看中国", sync: "pending", content: null },
        {
          id: "j8-geo-rj-2-1", order: "第一节", title: "地形和地势", unit: "第二章 中国的自然环境", sync: "pending", content: {
            meta: { duration: "约2课时 / 45分钟", difficulty: 2, extras: ["教材:人教版八年级上册 第二章 第一节", "核心图:中国地势三级阶梯分布图、30°N 地形剖面图"] },
            objectives: [
              { text: "说出我国地势特征:西高东低,呈阶梯状分布", level: "掌握" },
              { text: "记住三级阶梯的分界山脉与各级主要地形类型、海拔范围", level: "掌握" },
              { text: "举例说明地势对我国气候、河流(流向、水能)的影响", level: "理解" }
            ],
            knowledgePoints: [
              { order: 1, name: "地势总特征:西高东低,呈三级阶梯状分布", requirement: "掌握" },
              { order: 2, name: "一、二级阶梯分界:昆仑山—祁连山—横断山脉;二、三级阶梯分界:大兴安岭—太行山—巫山—雪峰山(以教材为准,待核对)", requirement: "掌握" },
              { order: 3, name: "各级阶梯概况:一级(4000米以上,青藏高原等)、二级(1000~2000米,高原盆地)、三级(500米以下,平原丘陵)", requirement: "理解" },
              { order: 4, name: "地势影响:大河多自西向东流、沟通东西交通、阶梯交界处水能丰富", requirement: "理解" }
            ],
            framework: { label: "地形和地势", children: [
              { label: "地势(高低起伏总趋势)", children: [ { label: "总特征:西高东低、三级阶梯", children: [] }, { label: "三级阶梯与分界山脉", children: [] } ] },
              { label: "地形(地表形态种类)", children: [ { label: "五类地形:山地、高原、盆地、平原、丘陵", children: [] }, { label: "山区面积广大(约2/3)", children: [] } ] },
              { label: "影响(因果链)", children: [ { label: "河流:大江大河自西向东流", children: [] }, { label: "交通:江河沟通东西", children: [] }, { label: "水能:阶梯交界落差大,水能集中", children: [] } ] }
            ]},
            notes: [
              { title: "一张剖面图记住三级阶梯", tags: ["示意图", "分界线"], blocks: [
                { type: "diagram", title: "我国地势三级阶梯剖面示意(自绘简图,非教材原图)", svg: "<svg viewBox='0 0 640 220' xmlns='http://www.w3.org/2000/svg'><polygon points='20,30 190,30 210,60 380,60 400,110 620,110 620,200 20,200' fill='#cfeee9' stroke='#0d9488' stroke-width='2'/><line x1='210' y1='30' x2='210' y2='200' stroke='#0d9488' stroke-dasharray='5 4'/><line x1='400' y1='30' x2='400' y2='200' stroke='#0d9488' stroke-dasharray='5 4'/><text x='70' y='52' font-size='13' fill='#0f766e'>一级阶梯</text><text x='64' y='70' font-size='11' fill='#4b5262'>青藏高原 4000m+</text><text x='255' y='82' font-size='13' fill='#0f766e'>二级阶梯</text><text x='242' y='100' font-size='11' fill='#4b5262'>高原盆地 1000-2000m</text><text x='460' y='132' font-size='13' fill='#0f766e'>三级阶梯</text><text x='452' y='150' font-size='11' fill='#4b5262'>平原丘陵 &lt;500m</text><text x='212' y='22' font-size='11' fill='#b45309'>昆仑山—祁连山—横断山脉</text><text x='402' y='22' font-size='11' fill='#b45309'>大兴安岭—太行山—巫山—雪峰山</text><path d='M120 44 C200 90,300 140,430 160' stroke='#2563eb' stroke-width='3' fill='none' marker-end='url(#ar)'/><defs><marker id='ar' markerWidth='8' markerHeight='8' refX='6' refY='3' orient='auto'><path d='M0,0 L6,3 L0,6 z' fill='#2563eb'/></marker></defs><text x='300' y='128' font-size='11' fill='#2563eb'>大河东流 ⤵</text></svg>" },
                { type: "table", head: ["阶梯", "平均海拔", "主要地形", "分界线"], rows: [["一级", "4000 米以上", "青藏高原、柴达木盆地", "—"], ["二级", "1000~2000 米", "内蒙古高原、黄土高原、云贵高原、盆地", "昆仑山—祁连山—横断山脉"], ["三级", "500 米以下", "东北/华北/长江中下游平原、丘陵", "大兴安岭—太行山—巫山—雪峰山"]] }
              ]}
            ],
            keyPoints: [
              { type: "重点", text: "两条阶梯分界线的山脉名称", why: "填图题必考,一字之差即失分", strategy: "北中南三段式记:一二级「昆—祁—横」,二三级「大—太—巫—雪」" },
              { type: "难点", text: "地势对河流、水能、交通的影响(因果推理)", why: "需要把静态地势图「动」起来理解,学生易死记结论", strategy: "画「滑梯剖面图」:水从最高台阶流向最低台阶,台阶边缘(阶梯交界)落差最大→水能最富" }
            ],
            pitfalls: [
              { wrong: "一、二级阶梯分界线漏写「横断山脉」", right: "昆仑山—祁连山—横断山脉(三段缺一不可)", analysis: "分界线是山脉组合,只写昆仑山不完整" },
              { wrong: "二、三级分界线答成「秦岭」", right: "大兴安岭—太行山—巫山—雪峰山", analysis: "秦岭是重要地理分界线(如1月0°C等温线),但不是阶梯分界" },
              { wrong: "「我国河流都注入太平洋」", right: "大部分东流入太平洋;雅鲁藏布江、怒江流向印度洋,额尔齐斯河流向北冰洋", analysis: "西高东低决定「大部分」东流,答题注意范围词" }
            ],
            examples: [
              { sourceNo: "典型例题·读图分析(仿教材活动题,非教材原题)", questionSync: "verified",
                question: "读「我国沿 36°N 地形剖面图」回答:(1) 描述我国地势特征;(2) 简述该地势特征对河流的影响。",
                type: "读图分析·特征+影响",
                keyIdea: "读图先看「海拔刻度」再看「起伏形态」;答影响按「流向→航运→水能」三步走。",
                steps: [
                  { title: "读纵轴", detail: "海拔从 4000m+ 逐级降到 500m 以下——西高东低", purpose: "用数据说话" },
                  { title: "读形态", detail: "呈台阶状下降——阶梯状分布", purpose: "特征两句话缺一不可" },
                  { title: "推流向", detail: "水往低处流→大河多自西向东流", purpose: "地势→河流" },
                  { title: "再延伸", detail: "江河自西向东沟通东西交通;阶梯交界落差大→水能丰富", purpose: "影响答全" }
                ],
                analogy: "把中国地形想象成体育场看台:最高的「主席台」是青藏高原,中间看台是高原盆地,场内平地是东部平原。雨水从看台顶往下流,自然一路向东;看台每级「台阶边缘」(阶梯交界处)水流最急——那里正好建水电站(如长江三峡就在二三级阶梯交界)。",
                hints: ["剖面图先看纵轴单位:一格代表多少米?", "「地势特征」要答两个词组:高低趋势 + 分布形态", "答影响时,别只写「向东流」就收笔——航运、水能各补一句"],
                answer: "(1) 地势西高东低,呈三级阶梯状分布。(2) 大江大河多自西向东流,注入太平洋;河流沟通东西交通;阶梯交界处落差大,水能资源丰富。",
                transfers: [
                  { question: "为什么我国大型水电站多建在阶梯交界处(如二、三级交界)?", hint: "落差大→什么能大?", answer: "阶梯交界处地势落差大,水流急,水能资源丰富,适合建水电站" },
                  { question: "假如我国地势「东高西低」,河流流向会发生什么变化?", hint: "水往低处流", answer: "大河将多自东向西流,注入西部内陆或西部海域,航运格局与水能分布随之改变" }
                ]
              }
            ],
            exerciseAnswers: [
              { no: "教材活动第1题(题干待核对)", sync: "pending", question: "【待核对·需按教材原题录入】读中国地势三级阶梯分布图,说出各级阶梯的分界山脉。", answer: "一二级:昆仑山—祁连山—横断山脉;二三级:大兴安岭—太行山—巫山—雪峰山", steps: [ { title: "对图指认", detail: "沿阶梯交界处逐一指认山脉,注意由北向南的顺序" } ] },
              { no: "教材活动第2题(题干待核对)", sync: "pending", question: "【待核对·需按教材原题录入】我国地势特征对气候有什么影响?", answer: "有利于海洋湿润气流深入内陆,形成降水(表述以教材为准)", steps: [ { title: "因果链", detail: "西高东低→面向海洋敞开→湿润气流深入" } ] }
            ],
            analogies: [
              { target: "三级阶梯", source: "体育场看台", mapping: "主席台=一级阶梯(最高)、看台中段=二级、场地=三级;台阶边缘=阶梯交界,落差集中" },
              { target: "大河西流入海的势能", source: "滑梯", mapping: "从滑梯顶端(青藏高原)滑到底(东部平原):位置越高蓄能越大,滑梯越陡(阶梯交界)冲得越急——水能就越丰富" }
            ],
            hints: [
              { scene: "做填图题时", text: "先在图上描出两条分界线,再按「北→南」顺序念山脉名,顺序乱了易漏" },
              { scene: "答「地势影响」时", text: "按河流、交通、水能(气候可加)四个维度各写一句,宁全勿漏" }
            ],
            practices: [
              { variant: "变式1·默写", question: "默写两条阶梯分界线(注意山脉顺序)。", hint: "昆—祁—横;大—太—巫—雪", answer: "一、二级:昆仑山—祁连山—横断山脉;二、三级:大兴安岭—太行山—巫山—雪峰山" },
              { variant: "变式2·判断", question: "下列山脉属于二、三级阶梯分界线的是:A.秦岭 B.巫山 C.祁连山 D.横断山脉", hint: "二三级分界共四条", answer: "B" },
              { variant: "变式3·绘图", question: "凭记忆画出「西高东低三级阶梯」剖面示意,并标注两条分界线位置。", hint: "三条水平线代表三级台阶", answer: "参考学霸笔记中的剖面简图(自绘)" }
            ]
          }
        },
        { id: "j8-geo-rj-2-2", order: "第二节", title: "气候", unit: "第二章 中国的自然环境", sync: "pending", content: null },
        { id: "j8-geo-rj-2-3", order: "第三节", title: "河流", unit: "第二章 中国的自然环境", sync: "pending", content: null },
        { id: "j8-geo-rj-2-4", order: "第四节", title: "自然灾害", unit: "第二章 中国的自然环境", sync: "pending", content: null },
        { id: "j8-geo-rj-3-1", order: "第一节", title: "自然资源的基本特征(细目待核对)", unit: "第三章 中国的自然资源", sync: "pending", content: null },
        { id: "j8-geo-rj-4-1", order: "第一节", title: "交通运输(细目待核对)", unit: "第四章 中国的经济发展", sync: "pending", content: null }
      ]
    },

    /* ---------- 初中·九年级·道德与法治(统编版,政治) ---------- */
    {
      id: "tb-j9-pol-tb", stageId: "junior", gradeId: "j9", subjectId: "politics",
      publisher: "人民教育出版社(统编)", versionName: "统编版", volume: "九年级上册",
      editionNote: "统编版", tocSource: "目录已对照检索结果(2026-11-20,见 resources/教材资源索引.md);课文表述仍待纸质核对", sync: "pending",
      chapters: [
        {
          id: "j9-pol-tb-1", order: "第一课", title: "踏上强国之路", unit: "第一单元 富强与创新", sync: "pending", content: {
            meta: { duration: "约2课时 / 45分钟", difficulty: 2, extras: ["教材:统编版道德与法治九年级上册 第一课", "框题:坚持改革开放 / 走向共同富裕(框题待核对)"] },
            objectives: [
              { text: "知道改革开放的历史进程,理解改革开放是决定当代中国命运的关键一招(表述以教材为准)", level: "理解" },
              { text: "理解中国腾飞的表现,懂得只有改革开放才能发展中国", level: "理解" },
              { text: "初步理解共同富裕的含义,能运用「观点-材料-原理」结构分析时政材料", level: "运用" }
            ],
            knowledgePoints: [
              { order: 1, name: "改革开放的开启:1978年党的十一届三中全会作出改革开放的历史性决策(表述待核对)", requirement: "了解" },
              { order: 2, name: "改革开放的意义:是决定当代中国命运的关键一招,是强国之路、富民之路(表述以教材为准)", requirement: "掌握" },
              { order: 3, name: "中国腾飞的表现:经济、科技、民生、国际地位等方面(表述以教材为准)", requirement: "理解" },
              { order: 4, name: "走向共同富裕:共同富裕是社会主义的本质要求;共同富裕不是同步富裕、平均主义(表述以教材为准)", requirement: "理解" }
            ],
            framework: { label: "踏上强国之路", children: [
              { label: "坚持改革开放(为什么)", children: [ { label: "历史进程:1978 十一届三中全会开启", children: [] }, { label: "意义:关键一招、强国之路、富民之路", children: [] }, { label: "表现:经济总量、脱贫攻坚、科技创新", children: [] } ] },
              { label: "走向共同富裕(怎么办)", children: [ { label: "发展根本目的:增进民生福祉", children: [] }, { label: "共同富裕≠平均主义、同步富裕", children: [] } ] }
            ]},
            notes: [
              { title: "答题神器:观点—材料—原理 三件套", tags: ["答题结构", "时政"], blocks: [
                { type: "cards", cards: [
                  { title: "观点", subtitle: "你要证明什么", body: "例:改革开放是强国之路" },
                  { title: "材料", subtitle: "题目给了什么", body: "例:深圳从边陲小镇变成国际化大都市" },
                  { title: "原理", subtitle: "教材说什么", body: "改革开放是决定当代中国命运的关键一招" }
                ]},
                { type: "hintbox", text: "大题得分公式:观点句 + 材料关键词回扣 + 教材原理,三段缺一不可。" }
              ]}
            ],
            keyPoints: [
              { type: "重点", text: "改革开放的意义(关键一招)", why: "全课的灵魂,一切材料分析的落点", strategy: "背熟三短语:关键一招 / 强国之路 / 富民之路,答题按「历史-现实-未来」三层展开" },
              { type: "难点", text: "正确理解共同富裕(不是平均主义、不是同步富裕)", why: "概念抽象且易被字面误解", strategy: "举「分蛋糕先做大蛋糕」的例子:先发展(做大),再共享(分好)" }
            ],
            pitfalls: [
              { wrong: "改革开放是当前一切工作的中心", right: "以经济建设为中心(改革开放是强国之路、重要动力)", analysis: "「中心工作」只有经济建设一个,易混表述要抠字眼" },
              { wrong: "共同富裕就是让大家同时富、平均分配", right: "共同富裕是普遍富裕基础上的逐步富裕,允许有先有后、有快有慢", analysis: "平均主义会挫伤积极性,背离改革初衷" },
              { wrong: "答题只抄材料不讲原理", right: "必须「材料+原理」结合,光有事实没有理论支撑难得分", analysis: "道法大题采分点在教材原理,材料只作论据" }
            ],
            examples: [
              { sourceNo: "典型例题·材料分析(仿中考题,非教材原题)", questionSync: "verified",
                question: "材料:深圳从一个边陲小镇发展为具有全球影响力的国际化大都市,GDP 位居全国城市前列。结合材料,谈谈深圳巨变说明了什么。",
                type: "材料分析·说明类",
                keyIdea: "说明类大题三步走:亮观点 → 摆原理(教材) → 扣材料(关键词回扣)。",
                steps: [
                  { title: "亮观点", detail: "深圳的巨变充分证明了改革开放是决定当代中国命运的关键一招", purpose: "先给结论" },
                  { title: "摆原理", detail: "改革开放是强国之路、富民之路,只有改革开放才能发展中国", purpose: "教材采分点" },
                  { title: "扣材料", detail: "深圳作为经济特区,正是改革开放的窗口和试验田,小镇变大都市正是改革释放活力的生动例证", purpose: "材料关键词回扣" },
                  { title: "适度升华", detail: "新征程上仍要坚持全面深化改革,以中国式现代化全面推进强国建设", purpose: "体现思维层次" }
                ],
                analogy: "答材料题像「写律师结案陈词」:先亮出主张(观点),再引用法条(教材原理),最后把证据一一对应(材料关键词)。只有证据没有法条,再动人也判不了「胜诉」。",
                hints: ["材料里的时间、地点、数字是命题人埋的「证据」,圈出来", "这道题对应的教材原理在哪一框?先定位再下笔", "最后一句能不能落到「新时代怎么办」?升华一句,层次立现"],
                answer: "深圳巨变说明:改革开放是决定当代中国命运的关键一招,是强国之路、富民之路。深圳作为改革开放的试验田,40余年从小镇成长为国际化大都市,正是改革释放社会活力的生动写照;新征程上必须坚持全面深化改革,推进强国建设。",
                transfers: [
                  { question: "材料:我国打赢脱贫攻坚战,近1亿农村贫困人口全部脱贫。这说明什么?", hint: "落点在「共同富裕/以人民为中心」", answer: "说明党和政府坚持以人民为中心的发展思想,发展的根本目的是增进民生福祉;脱贫攻坚是走向共同富裕的关键一步" },
                  { question: "辨析:既然要共同富裕,就该把高收入人群的收入平分给低收入者。", hint: "共同富裕≠平均主义", answer: "错误。共同富裕不是平均主义;要在做大「蛋糕」的同时分好「蛋糕」,允许先富带后富,逐步实现" }
                ]
              }
            ],
            exerciseAnswers: [
              { no: "探究与分享·参考思路(活动题非标准答案,待核对)", sync: "pending", question: "【待核对·需按教材原活动录入】与家人聊聊:改革开放以来你家生活发生了哪些变化?", answer: "提示:从衣食住行、教育医疗、消费方式等角度举例,并归纳变化背后的国家发展", steps: [ { title: "访谈记录", detail: "按「过去—现在」对照列两栏" }, { title: "由家及国", detail: "从家庭变化归纳国家发展的支撑" } ] }
            ],
            analogies: [
              { target: "改革开放的活力", source: "给老机器升级系统", mapping: "体制机制僵化像卡顿的旧系统;改革开放=系统重装:机制顺了,生产力这台「发动机」才能全速运转" },
              { target: "共同富裕", source: "做大蛋糕与分好蛋糕", mapping: "先共同把蛋糕做大(发展),再公平地分蛋糕(共享);蛋糕不大硬分,人人都吃不饱" }
            ],
            hints: [
              { scene: "做材料分析题时", text: "先在草稿上写「观点/材料/原理」三栏填空,再连缀成文,不会漏点" },
              { scene: "背意义类原理时", text: "按「对一个国家(强国) / 对人民(富民) / 对世界(贡献)」三个受益者维度记忆" }
            ],
            practices: [
              { variant: "变式1·选择", question: "改革开放被称为「关键一招」,是因为它是(  )。A.当前一切工作的中心 B.决定当代中国命运的重要抉择 C.我国的根本制度 D.解决一切问题的唯一办法", hint: "抠字眼:中心工作是经济建设", answer: "B" },
              { variant: "变式2·简答", question: "为什么说共同富裕不是同步富裕、平均主义?", hint: "允许先富带后富;平均挫伤积极性", answer: "共同富裕需要生产力高度发展作基础,是一个长期历史过程;允许一部分人先富,先富带后富;平均主义不等于公平,反而抑制发展活力" },
              { variant: "变式3·实践", question: "用「观点—材料—原理」三件套,自选一条本周时政新闻写一段 100 字分析。", hint: "三栏填空再成文", answer: "评分要点:观点明确 / 材料关键词到位 / 教材原理准确" }
            ]
          }
        },
        { id: "j9-pol-tb-2", order: "第二课", title: "创新驱动发展", unit: "第一单元 富强与创新", sync: "pending", content: null },
        { id: "j9-pol-tb-3", order: "第三课", title: "追求民主价值", unit: "第二单元 民主与法治", sync: "pending", content: null },
        { id: "j9-pol-tb-4", order: "第四课", title: "建设法治中国", unit: "第二单元 民主与法治", sync: "pending", content: null }
      ]
    },

    /* ---------- 高中·数学 人教A版(章节建设中) ---------- */
    {
      id: "tb-s1-math-rja", stageId: "senior", gradeId: "s1", subjectId: "math",
      publisher: "人民教育出版社(A版)", versionName: "人教A版", volume: "必修 第一册",
      editionNote: "2019课标版", tocSource: "目录已对照检索结果(2026-11-20,见 resources/教材资源索引.md);题目原文仍待纸质核对", sync: "pending",
      chapters: [
        { id: "s1-math-rja-1-1", order: "1.1", title: "集合的概念", unit: "第一章 集合与常用逻辑用语", sync: "pending", content: null },
        { id: "s1-math-rja-1-2", order: "1.2", title: "集合间的基本关系", unit: "第一章 集合与常用逻辑用语", sync: "pending", content: null },
        { id: "s1-math-rja-1-3", order: "1.3", title: "集合的基本运算", unit: "第一章 集合与常用逻辑用语", sync: "pending", content: null },
        { id: "s1-math-rja-1-4", order: "1.4", title: "充分条件与必要条件", unit: "第一章 集合与常用逻辑用语", sync: "pending", content: null },
        { id: "s1-math-rja-1-5", order: "1.5", title: "全称量词与存在量词", unit: "第一章 集合与常用逻辑用语", sync: "pending", content: null }
      ]
    },
    /* ---------- 高中·物理 人教版(章节建设中) ---------- */
    {
      id: "tb-s1-phy-rj", stageId: "senior", gradeId: "s1", subjectId: "physics",
      publisher: "人民教育出版社", versionName: "人教版", volume: "必修 第一册",
      editionNote: "2019课标版", tocSource: "目录已对照检索结果(2026-11-20,见 resources/教材资源索引.md);题目原文仍待纸质核对", sync: "pending",
      chapters: [
        { id: "s1-phy-rj-1-1", order: "第1节", title: "质点 参考系", unit: "第一章 运动的描述", sync: "pending", content: null },
        { id: "s1-phy-rj-1-2", order: "第2节", title: "时间 位移", unit: "第一章 运动的描述", sync: "pending", content: null },
        { id: "s1-phy-rj-1-3", order: "第3节", title: "位置变化快慢的描述——速度", unit: "第一章 运动的描述", sync: "pending", content: null },
        { id: "s1-phy-rj-1-4", order: "第4节", title: "速度变化快慢的描述——加速度", unit: "第一章 运动的描述", sync: "pending", content: null }
      ]
    },

    /* ---------- 大学·高等数学(同济版) ---------- */
    {
      id: "tb-u1-amath-tj", stageId: "university", gradeId: "u1", subjectId: "amath",
      publisher: "高等教育出版社", versionName: "同济大学数学系编(第七版)", volume: "上册",
      editionNote: "第七版", tocSource: "目录已对照检索结果(2026-11-20,见 resources/教材资源索引.md;习题编号体系 习题N-M↔第M节 已确认);题干仍待纸质核对", sync: "pending",
      chapters: [
        { id: "u1-amath-tj-1-1", order: "第一节", title: "映射与函数", unit: "第一章 函数与极限", sync: "pending", content: null },
        {
          id: "u1-amath-tj-1-2", order: "第二节", title: "数列的极限", unit: "第一章 函数与极限", sync: "pending", content: {
            meta: { duration: "约2学时 / 90分钟", difficulty: 3, extras: ["教材:高等数学(同济第七版·上册)第一章 第二节", "先修:数列、绝对值不等式、任意大/任意小"] },
            objectives: [
              { text: "从直观上理解「数列无限接近某个常数」的含义", level: "理解" },
              { text: "掌握数列极限的 ε-N 定义,并能复述每个量词的作用", level: "掌握" },
              { text: "会用定义证明简单数列的极限(放缩法求 N)", level: "运用" }
            ],
            knowledgePoints: [
              { order: 1, name: "数列极限的描述性定义:当 n 无限增大时,xₙ 无限接近常数 a", requirement: "理解" },
              { order: 2, name: "ε-N 定义:∀ε>0,∃正整数 N,当 n>N 时,|xₙ−a|<ε(表述以教材为准)", requirement: "掌握" },
              { order: 3, name: "定义的几何解释:第 N 项以后的所有点都落在 (a−ε, a+ε) 邻域内", requirement: "理解" },
              { order: 4, name: "用定义证极限:解不等式 |xₙ−a|<ε,适当放缩求出 N(不唯一)", requirement: "运用" }
            ],
            framework: { label: "数列的极限", children: [
              { label: "直观:无限接近", children: [ { label: "1, 1/2, 1/3, … → 0", children: [] } ] },
              { label: "严格:ε-N 定义", children: [ { label: "ε:任意小的正数(精度要求)", children: [] }, { label: "N:响应精度的「门槛项」", children: [] }, { label: "n>N ⇒ |xₙ−a|<ε", children: [] } ] },
              { label: "应用:证明框架", children: [ { label: "目标:|xₙ−a|<ε", children: [] }, { label: "手段:放缩成 n>g(ε)", children: [] }, { label: "取 N=[g(ε)]+1", children: [] } ] }
            ]},
            notes: [
              { title: "ε-N 定义的两句话人话版", tags: ["定义", "直观"], blocks: [
                { type: "formula", text: "lim(n→∞) xₙ = a ⟺ ∀ε>0, ∃N∈ℕ⁺, 当 n>N 时 |xₙ−a|<ε", note: "人话版:不管你要求的精度 ε 多苛刻,总存在一项 N,从它以后每一项与 a 的距离都小于 ε" },
                { type: "hintbox", text: "两个方向别记反:ε 是「先给定的」(任意小),N 是「后找的」(依赖 ε)。N 不唯一,取大取小都行,存在即可。" }
              ]}
            ],
            keyPoints: [
              { type: "重点", text: "ε-N 定义中每个符号的含义与顺序", why: "它是整个极限理论的基石,后续函数极限、连续、导数定义同构", strategy: "按「先 ε 后 N、N 后全落网」的顺序口头复述十遍" },
              { type: "难点", text: "证明中的不等式放缩", why: "需要主动「放大」|xₙ−a| 使 n 容易解出,初学不知往哪放", strategy: "记住两条常用放缩:分母换小(n+1>n, 2n+1>2n 等)、常数舍去" }
            ],
            pitfalls: [
              { wrong: "「存在一个 n 使 |xₙ−a|<ε」就算收敛", right: "必须是「N 之后的所有项」都满足", analysis: "极限管住的是「尾巴全体」,不是个别项;数列前 100 项随便乱跳都不影响极限" },
              { wrong: "N 由 ε 唯一确定", right: "N 不唯一,比所需的更大也行", analysis: "定义只要求「存在」,证明中取 N=[g(ε)]+1 只是其中一种取法" },
              { wrong: "先取 N 再取 ε", right: "顺序:先任意给 ε>0,再找 N=N(ε)", analysis: "顺序颠倒意味着「精度要求」失效,定义即被破坏" }
            ],
            examples: [
              { sourceNo: "典型例题·用定义证明极限(仿教材例题,非教材原题)", questionSync: "verified",
                question: "用 ε-N 定义证明:lim(n→∞) (3n+1)/(2n+1) = 3/2。",
                type: "证明题·放缩法",
                keyIdea: "先算 |xₙ−a| 并放大成只含 n 的简单式子,令其 < ε 解出 n > g(ε),取 N = [g(ε)]+1。",
                steps: [
                  { title: "算距离", detail: "|(3n+1)/(2n+1) − 3/2| = |(6n+2−6n−3)/(2(2n+1))| = 1/(2(2n+1))", purpose: "通分求 |xₙ−a|" },
                  { title: "放缩", detail: "2(2n+1) > 2·2n = 4n ⇒ 1/(2(2n+1)) < 1/(4n)", purpose: "分母换小,放大成简单式" },
                  { title: "解不等式", detail: "令 1/(4n) < ε ⇒ n > 1/(4ε)", purpose: "化归到 n 的界" },
                  { title: "取 N", detail: "取 N = [1/(4ε)] + 1,则 n>N 时 |xₙ−3/2| < ε", purpose: "完成证明" },
                  { title: "收尾表述", detail: "故 ∀ε>0,取上述 N,当 n>N 时恒有 |xₙ−3/2|<ε,依定义极限为 3/2", purpose: "按定义格式写全" }
                ],
                analogy: "ε-N 就像「网购精度承诺」:买家(ε)随便提多苛刻的误差要求,店家(证明者)总能给出一个「发货批次 N」——从那批起,之后每一件货(每一项 xₙ)都达标。个别早期差评(前几项偏离)不影响承诺成立。",
                hints: ["|xₙ−a| 先化简,别急着放缩", "放缩方向:让分母变小(式子变大),方便解出 n", "N 取整数部分加一,别忘「+1」保证 N 是正整数且严格大于 g(ε)"],
                answer: "证明:∀ε>0,取 N=[1/(4ε)]+1,当 n>N 时 |(3n+1)/(2n+1)−3/2| = 1/(2(2n+1)) < 1/(4n) < ε,故 lim(n→∞)(3n+1)/(2n+1)=3/2。",
                transfers: [
                  { question: "用定义证明 lim(n→∞) (2n−1)/(3n+1) = 2/3。", hint: "|xₙ−a| = 5/(3(3n+1)) < 5/(9n)", answer: "N=[5/(9ε)]+1(放缩过程同理)" },
                  { question: "用定义证明 lim(n→∞) 1/n = 0。", hint: "1/n < ε ⇒ n > 1/ε", answer: "N=[1/ε]+1" }
                ]
              }
            ],
            exerciseAnswers: [
              { no: "习题1-2·第1题(编号待核对)", sync: "pending", question: "【待核对·需按教材原题录入】观察下列数列的变化趋势,写出极限:{1, 1/2, 1/3, …}", answer: "0", steps: [ { title: "直观判断", detail: "n 增大时 1/n 无限接近 0" } ] },
              { no: "习题1-2·第2题(编号待核对)", sync: "pending", question: "【待核对·需按教材原题录入】用 ε-N 定义证明 lim(n→∞) (n+1)/(2n) = 1/2。", answer: "|(n+1)/(2n)−1/2|=1/(2n)<ε ⇒ N=[1/(2ε)]+1", steps: [ { title: "算差", detail: "通分得 1/(2n)" }, { title: "解界", detail: "n>1/(2ε)" } ] }
            ],
            analogies: [
              { target: "ε-N 定义", source: "网购精度承诺", mapping: "ε=买家的误差容忍度(任意苛刻),N=店家的达标批次号,n>N 的所有项=之后每一件都合格" },
              { target: "N 不唯一", source: "赶早八课", mapping: "8:00 前到教室即可,7:30 到可以、7:00 到也可以——「存在」一个到校时间就够了,不必卡点" }
            ],
            hints: [
              { scene: "写证明前", text: "在草稿上完成「算差→放缩→解界」三步,正式书写只按定义格式誊写" },
              { scene: "检查证明时", text: "三查:ε 是否任意给定?N 是否依赖 ε?结论是否管住「n>N 的所有项」" }
            ],
            practices: [
              { variant: "变式1·概念", question: "「数列 {xₙ} 收敛于 a」意味着前 1000 项都落在 (a−0.1, a+0.1) 内。对吗?", hint: "极限只约束「尾巴」", answer: "不对。收敛只要求 N 之后的所有项落网,前有限项可以在任何位置" },
              { variant: "变式2·计算", question: "用定义证明 lim(n→∞) (1+(−1)ⁿ/n) = 1。", hint: "|xₙ−1| = 1/n", answer: "N=[1/ε]+1" },
              { variant: "变式3·反例", question: "举一个不存在极限的数列,并说明理由。", hint: "振荡", answer: "xₙ=(−1)ⁿ:在 ±1 间振荡,任何 a 都无法让「尾巴」全部任意靠近" }
            ]
          }
        },
        { id: "u1-amath-tj-1-3", order: "第三节", title: "函数的极限", unit: "第一章 函数与极限", sync: "pending", content: null },
        { id: "u1-amath-tj-1-4", order: "第四节", title: "无穷小与无穷大", unit: "第一章 函数与极限", sync: "pending", content: null },
        { id: "u1-amath-tj-1-5", order: "第五节", title: "极限运算法则", unit: "第一章 函数与极限", sync: "pending", content: null },
        { id: "u1-amath-tj-1-6", order: "第六节", title: "极限存在准则 两个重要极限", unit: "第一章 函数与极限", sync: "pending", content: null },
        { id: "u1-amath-tj-2-1", order: "第一节", title: "导数概念", unit: "第二章 导数与微分", sync: "pending", content: null }
      ]
    },
    /* ---------- 大学·线性代数(同济版,建设中) ---------- */
    {
      id: "tb-u1-la-tj", stageId: "university", gradeId: "u1", subjectId: "lalgebra",
      publisher: "高等教育出版社", versionName: "同济大学数学系编(第六版)", volume: "线性代数",
      editionNote: "第六版(全书六章)", tocSource: "目录已对照检索结果(2026-11-20,见 resources/教材资源索引.md);题干仍待纸质核对", sync: "pending",
      chapters: [
        { id: "u1-la-tj-1-1", order: "第一节", title: "二阶与三阶行列式", unit: "第一章 行列式", sync: "pending", content: null },
        { id: "u1-la-tj-1-2", order: "第二节", title: "n 阶行列式", unit: "第一章 行列式", sync: "pending", content: null },
        { id: "u1-la-tj-1-3", order: "第三节", title: "行列式的性质(待核对)", unit: "第一章 行列式", sync: "pending", content: null },
        { id: "u1-la-tj-1-4", order: "第四节", title: "行列式按行(列)展开(待核对)", unit: "第一章 行列式", sync: "pending", content: null },
        { id: "u1-la-tj-2-0", order: "第二章", title: "矩阵及其运算", unit: null, sync: "pending", content: null },
        { id: "u1-la-tj-3-0", order: "第三章", title: "矩阵的初等变换与线性方程组", unit: null, sync: "pending", content: null }
      ]
    }
  ]
};

/* 使 data.js 可被 <script> 直接引入(无模块化,便于 file:// 双击运行) */
if (typeof window !== "undefined") window.XUEMAI_SEED = XUEMAI_SEED;
