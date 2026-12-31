/* 药食同源图鉴与汤方食谱数据 */
window.YS = window.YS || {};

window.YS.categories = ['谷豆', '蔬菜', '果品', '根茎', '花草茶', '蛋白坚果', '调味香辛'];

window.YS.ingredients = [
  { name: '小米', cat: '谷豆', nature: '甘、咸，凉（煮后平和）', meridian: '脾、胃、肾', effect: '健脾和胃、安神助眠', nutrition: '富含B族维生素与色氨酸，温和好消化', seasons: ['autumn','winter','spring'], for: ['stress','sleep','fatigue','spleen'], how: '煮粥，晚餐一小碗最舒服', caution: '胃寒者趁热吃，别放凉再食' },
  { name: '粳米', cat: '谷豆', nature: '甘，平', meridian: '脾、胃', effect: '补中益气、养胃生津', nutrition: '温和碳水，病后与胃口差时的基础主食', seasons: ['all'], for: ['fatigue','spleen','gut'], how: '白粥、软饭、米汤', caution: '控糖人群注意份量，可搭配杂粮' },
  { name: '燕麦', cat: '谷豆', nature: '甘，平', meridian: '脾、胃', effect: '益脾养胃、润肠', nutrition: 'β-葡聚糖与可溶性纤维，饱腹稳血糖', seasons: ['all'], for: ['stress','prolactin','gut','fatigue'], how: '煮粥或隔夜燕麦，温热更好', caution: '麸质敏感者选无麸质燕麦' },
  { name: '薏苡仁', cat: '谷豆', nature: '甘、淡，凉（炒后偏平）', meridian: '脾、胃、肺', effect: '健脾渗湿、舒筋除痹', nutrition: '膳食纤维与多种B族', seasons: ['summer','late-summer'], for: ['spleen'], how: '炒薏米煮粥、配赤小豆煲汤', caution: '孕妇慎用；脾胃虚寒宜炒用且少量' },
  { name: '赤小豆', cat: '谷豆', nature: '甘、酸，平', meridian: '心、小肠', effect: '利水消肿、健脾祛湿', nutrition: '植物蛋白、钾与纤维丰富', seasons: ['summer','late-summer'], for: ['spleen'], how: '提前浸泡，配薏米或鲤鱼煮汤', caution: '利水偏强，尿频或体虚者不宜多' },
  { name: '黑豆', cat: '谷豆', nature: '甘，平', meridian: '脾、肾', effect: '补肾益精、养血明目', nutrition: '花青素、植物蛋白与异黄酮', seasons: ['winter','autumn'], for: ['fatigue','cold'], how: '提前泡发，煲汤、煮粥或打豆浆', caution: '易胀气者少量开始，充分煮烂' },
  { name: '白扁豆', cat: '谷豆', nature: '甘，微温', meridian: '脾、胃', effect: '健脾化湿、和中消暑', nutrition: '植物蛋白与膳食纤维', seasons: ['late-summer','summer'], for: ['spleen'], how: '必须彻底煮熟，入粥或炖汤', caution: '生扁豆有毒，务必煮透' },
  { name: '山药', cat: '根茎', nature: '甘，平', meridian: '脾、肺、肾', effect: '补脾养胃、生津益肺、补肾涩精', nutrition: '黏液蛋白与淀粉，温和养胃', seasons: ['all'], for: ['fatigue','spleen','prolactin','dry','immunity'], how: '蒸食、煮粥、煲汤，鲜品最佳', caution: '去皮时戴手套防手痒；湿盛胀满者适量' },
  { name: '莲子', cat: '谷豆', nature: '甘、涩，平', meridian: '脾、肾、心', effect: '养心安神、健脾止泻', nutrition: '淀粉、钾与莲子心生物碱', seasons: ['summer','autumn'], for: ['sleep','stress','fatigue'], how: '去芯煮羹、配百合小米', caution: '便秘者少食；莲子心偏苦寒，脾胃弱者去芯' },
  { name: '芡实', cat: '谷豆', nature: '甘、涩，平', meridian: '脾、肾', effect: '益肾固精、健脾除湿', nutrition: '淀粉与多种矿物质', seasons: ['late-summer','autumn','winter'], for: ['spleen','fatigue'], how: '配山药、莲子煮粥', caution: '不易消化，一次别多，便秘者慎用' },
  { name: '茯苓', cat: '根茎', nature: '甘、淡，平', meridian: '心、肺、脾、肾', effect: '健脾渗湿、宁心安神', nutrition: '多糖与膳食纤维，性平和', seasons: ['late-summer','autumn'], for: ['spleen','sleep'], how: '茯苓粉调粥、与山药陈皮煮水', caution: '宜长期少量，不宜一次大量' },
  { name: '白萝卜', cat: '蔬菜', nature: '辛、甘，凉（熟后平和）', meridian: '肺、胃', effect: '清热生津、下气宽中、化痰', nutrition: '芥子油、维生素C与膳食纤维', seasons: ['winter','autumn'], for: ['immunity','gut'], how: '炖汤、清炒；剧中是薄片生嚼的小灵感', caution: '脾胃虚寒者熟食为宜；服补气类中药期间先咨询医生' },
  { name: '胡萝卜', cat: '蔬菜', nature: '甘，平', meridian: '脾、肝、肺', effect: '健脾和胃、养肝明目', nutrition: 'β-胡萝卜素（脂溶性，配少许油更好吸收）', seasons: ['all'], for: ['dry'], how: '炖汤、清炒或蒸熟', caution: '一次别过量，以免皮肤暂时发黄' },
  { name: '冬瓜', cat: '蔬菜', nature: '甘、淡，凉', meridian: '肺、大肠、小肠', effect: '清热利水、消肿生津', nutrition: '高水分、低热量、含钾', seasons: ['summer','late-summer'], for: ['spleen'], how: '连皮煮水或煲汤，清甜不腻', caution: '脾胃虚寒、易腹泻者少食' },
  { name: '苦瓜', cat: '蔬菜', nature: '苦，寒', meridian: '心、脾、肺', effect: '清热解暑、明目除烦', nutrition: '苦瓜苷与维生素C', seasons: ['summer'], for: ['stress'], how: '焯水后清炒或酿肉，配姜平衡寒性', caution: '脾胃虚寒、孕妇及低血糖者不宜多' },
  { name: '南瓜', cat: '蔬菜', nature: '甘，温', meridian: '脾、胃', effect: '补中益气、健脾暖胃', nutrition: '果胶与胡萝卜素，软糯饱腹', seasons: ['late-summer','autumn','winter'], for: ['spleen','fatigue'], how: '蒸块、煮粥、煲汤', caution: '控糖者注意总量，替代部分主食' },
  { name: '菠菜', cat: '蔬菜', nature: '甘，凉', meridian: '肝、胃、大肠', effect: '养血润燥、舒肝明目', nutrition: '叶酸、镁、维生素B6与铁（草酸较高）', seasons: ['spring','autumn'], for: ['stress','prolactin','dry','fatigue'], how: '沸水焯 30 秒去草酸，再凉拌或煮汤', caution: '肾结石人群遵医嘱控制；不宜与高钙同顿大量生食' },
  { name: '荠菜', cat: '蔬菜', nature: '甘，平', meridian: '肝、脾', effect: '清肝明目、健脾和胃', nutrition: '钙、维生素C与膳食纤维', seasons: ['spring'], for: ['stress'], how: '包饺子、煮羹、清炒', caution: '野生采摘需确认无污染，过敏体质慎尝' },
  { name: '春笋', cat: '蔬菜', nature: '甘、微寒', meridian: '胃、肺', effect: '清热化痰、利水通便、开胃', nutrition: '高纤维、低脂，鲜味来自氨基酸', seasons: ['spring'], for: ['gut'], how: '务必焯水去涩，煮饭、炖汤或油焖', caution: '草酸与粗纤维多，胃溃疡、结石与过敏者少食' },
  { name: '莲藕', cat: '根茎', nature: '生寒、熟温，甘', meridian: '心、脾、胃', effect: '生清热生津，熟健脾开胃、养血', nutrition: '淀粉、膳食纤维与维生素C', seasons: ['autumn','winter'], for: ['dry','fatigue'], how: '秋日煲排骨汤粉糯，或清炒脆藕', caution: '脾胃虚寒选熟藕，少生食' },
  { name: '丝瓜', cat: '蔬菜', nature: '甘，凉', meridian: '肺、肝、胃', effect: '清热化痰、凉血通络', nutrition: '水分足、热量低', seasons: ['summer','late-summer'], for: ['dry'], how: '清炒、煮汤，配鸡蛋或虾皮', caution: '体寒腹泻时少食' },
  { name: '秋葵', cat: '蔬菜', nature: '甘，寒', meridian: '肾、膀胱', effect: '清热利湿、润燥', nutrition: '黏液多糖与可溶性纤维', seasons: ['summer','late-summer'], for: ['gut','dry'], how: '整根焯水后蘸酱油或入汤', caution: '脾胃虚寒者适量' },
  { name: '百合', cat: '根茎', nature: '甘，微寒', meridian: '心、肺', effect: '养阴润肺、清心安神', nutrition: '淀粉与多种生物碱', seasons: ['autumn','summer'], for: ['sleep','stress','dry'], how: '干百合泡发，配银耳雪梨或莲子煮羹', caution: '风寒咳嗽、脾胃虚寒便溏者少食' },
  { name: '银耳', cat: '根茎', nature: '甘、淡，平', meridian: '肺、胃、肾', effect: '滋阴润肺、养胃生津', nutrition: '银耳多糖，炖出胶质感', seasons: ['autumn','winter'], for: ['dry','sleep'], how: '泡发撕小朵，小火慢炖 40 分钟以上', caution: '现煮现吃，别隔夜久放；控糖者少放冰糖' },
  { name: '黑木耳', cat: '根茎', nature: '甘，平', meridian: '肺、脾、大肠', effect: '补气养血、润燥通便', nutrition: '膳食纤维、铁与多糖', seasons: ['all'], for: ['gut','fatigue'], how: '泡发后焯水凉拌或炒山药', caution: '泡发不超过 4 小时（冷藏），久泡勿食' },
  { name: '梨', cat: '果品', nature: '甘、微酸，凉', meridian: '肺、胃', effect: '生津润燥、清热化痰', nutrition: '水分、果糖与膳食纤维', seasons: ['autumn','winter'], for: ['dry','immunity','gut'], how: '秋日蒸梨，或与银耳百合同炖，更温和', caution: '脾胃虚寒者蒸熟吃，别贪生冷' },
  { name: '苹果', cat: '果品', nature: '甘、酸，平', meridian: '脾、胃', effect: '生津止渴、健脾和胃', nutrition: '果胶与多酚，血糖反应平缓', seasons: ['autumn','winter'], for: ['gut','prolactin'], how: '洗净带皮吃，或蒸苹果暖胃', caution: '胃酸过多者空腹少食' },
  { name: '金柑', cat: '果品', nature: '甘、酸，温', meridian: '肺、胃', effect: '理气解郁、生津消食', nutrition: '维生素C与果皮芳香油', seasons: ['winter','autumn'], for: ['stress'], how: '连皮洗净泡温水、煮蜂蜜金柑或当小食', caution: '胃酸多者别空腹大量吃；剧里第六集同款' },
  { name: '香蕉', cat: '果品', nature: '甘，寒', meridian: '肺、大肠', effect: '清热润肠、舒缓情绪', nutrition: '维生素B6、钾与抗性淀粉', seasons: ['all'], for: ['stress','prolactin','gut'], how: '熟透的香蕉配燕麦粥，温和不刺激', caution: '未熟香蕉含鞣酸反而加重便秘；肾功能不全者控钾' },
  { name: '大枣', cat: '果品', nature: '甘，温', meridian: '脾、胃、心', effect: '补中益气、养血安神、调和药性', nutrition: '糖类、环磷酸腺苷与钾', seasons: ['autumn','winter','spring'], for: ['fatigue','cold','sleep'], how: '掰开配姜枣茶或小米粥，3–5 枚足够', caution: '腹胀、糖尿病与湿热重者少食' },
  { name: '桂圆', cat: '果品', nature: '甘，温', meridian: '心、脾', effect: '补心脾、益气血、安神', nutrition: '葡萄糖与多种氨基酸', seasons: ['winter','autumn'], for: ['sleep','cold','fatigue'], how: '剥壳煮粥或与红枣泡水，3–5 颗', caution: '上火、口干口疮、感冒发热时暂缓' },
  { name: '枸杞子', cat: '果品', nature: '甘，平', meridian: '肝、肾、肺', effect: '滋补肝肾、益精明目', nutrition: '玉米黄质、枸杞多糖与类胡萝卜素', seasons: ['autumn','winter'], for: ['dry'], how: '泡水温饮或煲汤最后放，10 粒左右', caution: '感冒发热、脾虚湿滞者暂缓；别当零食一把把吃' },
  { name: '核桃', cat: '蛋白坚果', nature: '甘，温', meridian: '肾、肺、大肠', effect: '补肾温肺、润肠通便', nutrition: 'ω-3 系 α-亚麻酸、镁与维生素E', seasons: ['winter','autumn'], for: ['stress','prolactin','cold','dry','gut'], how: '每日 2–3 颗，配粥或当加餐', caution: '油脂高，腹泻与控重者适量；坚果过敏禁用' },
  { name: '腰果 / 杏仁', cat: '蛋白坚果', nature: '甘，平', meridian: '脾、肺', effect: '润肺和胃、补充好脂肪', nutrition: '镁、B6与不饱和脂肪酸', seasons: ['all'], for: ['stress','prolactin','dry'], how: '原味一小把（约 10–15g）', caution: '选无盐无糖；坚果过敏禁用' },
  { name: '黑芝麻', cat: '蛋白坚果', nature: '甘，平', meridian: '肝、肾、大肠', effect: '补肝肾、润五脏、润肠燥', nutrition: '钙、维生素E、不饱和脂肪与木脂素', seasons: ['autumn','winter'], for: ['dry','gut','fatigue'], how: '炒香磨粉，温水或热粥冲服', caution: '热量高，每日一小勺；便溏者减量' },
  { name: '栗子', cat: '蛋白坚果', nature: '甘，温', meridian: '脾、胃、肾', effect: '养胃健脾、补肾强筋', nutrition: '淀粉与膳食纤维，可当部分主食', seasons: ['autumn','winter'], for: ['cold','fatigue'], how: '蒸、煮或入鸡汤，5–8 颗', caution: '吃栗子要相应减主食，以免胀气与热量超标' },
  { name: '生姜', cat: '调味香辛', nature: '辛，微温', meridian: '肺、脾、胃', effect: '解表散寒、温中止呕', nutrition: '姜辣素，温热感来自外周血流', seasons: ['winter','spring','late-summer'], for: ['cold','spleen','immunity'], how: '晨起姜枣茶 2–3 片，或入汤去腥', caution: '阴虚火旺、口干口疮、夜晚不宜多食' },
  { name: '陈皮', cat: '调味香辛', nature: '辛、苦，温', meridian: '脾、肺', effect: '理气健脾、燥湿化痰', nutrition: '挥发油与黄酮类', seasons: ['spring','late-summer','autumn'], for: ['stress','spleen','gut'], how: '2–3 克温水冲泡，或煲汤时放一小片', caution: '阴虚燥咳、气虚自汗者不宜长期大量' },
  { name: '玫瑰花', cat: '花草茶', nature: '甘、微苦，温', meridian: '肝、脾', effect: '疏肝解郁、理气和血', nutrition: '芳香挥发油，闻香本身也让人放松', seasons: ['spring'], for: ['stress','prolactin'], how: '3–5 朵温水冲泡，别用滚水久煮', caution: '孕妇、月经过多者慎用；单靠花茶不能治疗疾病' },
  { name: '菊花', cat: '花草茶', nature: '甘、苦，微寒', meridian: '肺、肝', effect: '疏散风热、平肝明目', nutrition: '黄酮类与挥发油', seasons: ['autumn','summer'], for: ['dry','stress'], how: '3–5 朵配枸杞泡温水', caution: '脾胃虚寒、易腹泻者少饮' },
  { name: '酸枣仁', cat: '花草茶', nature: '甘、酸，平', meridian: '肝、胆、心', effect: '养心补肝、宁心安神', nutrition: '皂苷与黄酮，传统用于虚烦不眠', seasons: ['autumn','winter'], for: ['sleep','stress'], how: '捣碎后煮水 10–15 分钟，睡前 1 小时温饮', caution: '属食药物质也需适量；孕期、服药中先咨询医生' },
  { name: '荷叶', cat: '花草茶', nature: '苦，平', meridian: '肝、脾、胃', effect: '清暑化湿、升发清阳', nutrition: '荷叶黄酮与生物碱', seasons: ['summer','late-summer'], for: ['spleen'], how: '干荷叶剪小片煮水或煮粥，清香解腻', caution: '脾胃虚寒、体瘦乏力者不宜长期大量' },
  { name: '薄荷', cat: '花草茶', nature: '辛，凉', meridian: '肺、肝', effect: '疏散风热、清利头目、疏肝', nutrition: '薄荷醇，清凉感明显', seasons: ['summer','spring'], for: ['stress'], how: '两片鲜叶泡温水，后放避免香气散尽', caution: '哺乳期与部分人对薄荷敏感，泌乳素偏高者观察自身反应' },
  { name: '山楂', cat: '果品', nature: '酸、甘，微温', meridian: '脾、胃、肝', effect: '消食化积、行气散瘀', nutrition: '有机酸与果胶，助肉食消化', seasons: ['autumn','winter'], for: ['gut'], how: '2–3 片煮水温饮，饭后少量', caution: '胃酸过多、孕期慎用；别空腹吃' },
  { name: '蜂蜜', cat: '调味香辛', nature: '甘，平', meridian: '脾、肺、大肠', effect: '补中润燥、止痛解毒', nutrition: '果糖与葡萄糖，润喉缓和', seasons: ['autumn','winter'], for: ['dry','gut'], how: '60℃ 以下温水冲服，别用沸水', caution: '1 岁以下婴儿禁用；糖尿病者遵医嘱' },
  { name: '玉米须', cat: '花草茶', nature: '甘，平', meridian: '肝、胆、膀胱', effect: '利水消肿、清利湿热', nutrition: '钾与黄酮类，日剧中被提及的排水小物', seasons: ['summer','late-summer'], for: ['spleen'], how: '洗净后煮水 10 分钟，当日常温茶', caution: '低血压、肾功能异常或服利尿剂者先咨询医生' },
  { name: '葱白', cat: '调味香辛', nature: '辛，温', meridian: '肺、胃', effect: '发汗解表、通阳散寒', nutrition: '含硫化合物与挥发油', seasons: ['winter','spring'], for: ['immunity','cold'], how: '受凉初起时与生姜同煮水，趁热温饮', caution: '表虚多汗、阴虚者不宜多' },
  { name: '鲫鱼 / 鲷鱼', cat: '蛋白坚果', nature: '甘，平', meridian: '脾、胃、大肠', effect: '健脾益气、通乳利水（鲫鱼）；清补鲜甜（鲷鱼）', nutrition: '优质蛋白与不饱和脂肪，脂肪较低', seasons: ['all'], for: ['fatigue','immunity'], how: '剧中用鲷鱼骨熬潮汁；鲫鱼豆腐汤清润好吸收', caution: '鱼类过敏禁用；痛风急性期遵医嘱' },
  { name: '鸡肉 / 鸡蛋', cat: '蛋白坚果', nature: '甘，温 / 平', meridian: '脾、胃', effect: '温中益气、补精养血', nutrition: '完全蛋白与B族，病后调养的基础', seasons: ['all'], for: ['fatigue','immunity','prolactin'], how: '清炖鸡汤去浮油、蒸蛋羹最温和', caution: '高胆固醇与肾病者按医嘱控制' },
  { name: '豆腐 / 豆浆', cat: '蛋白坚果', nature: '甘，凉（平）', meridian: '脾、胃、大肠', effect: '补中益气、清热润燥', nutrition: '大豆蛋白、钙与异黄酮', seasons: ['all'], for: ['prolactin','fatigue'], how: '味噌渍豆腐、鲫鱼豆腐汤；剧中的「换个视角」料理', caution: '豆制品不必因泌乳素偏高一刀切禁食，观察自身反应即可' },
  { name: '桑葚', cat: '果品', nature: '甘、酸，寒', meridian: '心、肝、肾', effect: '滋阴补血、生津润燥', nutrition: '花青素、铁、维C与白藜芦醇', seasons: ['spring','summer'], for: ['hair','menopause','dry'], how: '新鲜洗净少量吃，或干品 10g 煮水温饮、配黑芝麻糊', caution: '脾胃虚寒便溏者少食；未成熟桑葚勿食' },
  { name: '黑米', cat: '谷豆', nature: '甘，平', meridian: '脾、胃、肾', effect: '滋阴补肾、健脾养血', nutrition: '花青素、B族维生素与铁', seasons: ['autumn','winter'], for: ['hair','fatigue','menopause'], how: '提前浸泡 4 小时，与黑豆、黑芝麻煮粥', caution: '黑米外皮较硬，胃弱者煮软烂；别指望单靠「黑色食物」生发' },
  { name: '牡蛎', cat: '蛋白坚果', nature: '咸，平', meridian: '肝、胆、肾', effect: '滋阴养血、软坚', nutrition: '锌含量极高，并含优质蛋白与B12', seasons: ['winter','autumn'], for: ['hair','fatigue'], how: '清蒸或入汤，彻底加热熟透，一次 2–3 只', caution: '海鲜过敏禁用；痛风急性期、高尿酸者遵医嘱；务必选新鲜来源' },
  { name: '南瓜子', cat: '蛋白坚果', nature: '甘，平', meridian: '肝、大肠', effect: '补气健脾、润燥', nutrition: '锌、镁、植物甾醇与不饱和脂肪', seasons: ['all'], for: ['hair','prolactin','stress','mood'], how: '原味烘焙一小把（约 15g），配燕麦或沙拉', caution: '热量较高，控重者适量；坚果种子过敏禁用' },
  { name: '三文鱼 / 沙丁鱼', cat: '蛋白坚果', nature: '甘，平', meridian: '脾、胃', effect: '补虚养血、活血通络', nutrition: 'EPA/DHA、维生素D与优质蛋白', seasons: ['all'], for: ['hair','mood','menopause','dry'], how: '清蒸、煎烤少油，每周 2 次左右', caution: '鱼类过敏禁用；痛风急性期遵医嘱；尽量选来源可靠的产品' },
  { name: '亚麻籽', cat: '蛋白坚果', nature: '甘，平', meridian: '肺、大肠', effect: '润燥滑肠、补益', nutrition: 'α-亚麻酸、木脂素与膳食纤维', seasons: ['all'], for: ['menopause','gut','hair'], how: '磨碎后加入燕麦粥、豆浆或酸奶，每日 1 小勺', caution: '整粒不易消化，务必磨碎并多喝水；肠梗阻或服抗凝药者先咨询医生' },
  { name: '牛奶 / 无糖酸奶', cat: '蛋白坚果', nature: '甘，平', meridian: '肺、胃、大肠', effect: '补虚损、益肺胃、养血', nutrition: '钙、优质蛋白与B12，围绝经期与运动恢复的基础', seasons: ['all'], for: ['menopause','overtraining','sleep','prolactin'], how: '每天 1 杯（约 250–300ml），睡前温饮或练后配香蕉', caution: '乳糖不耐受选无乳糖或酸奶；牛奶蛋白过敏禁用；控脂选低脂' },
  { name: '纳豆', cat: '蛋白坚果', nature: '甘，平', meridian: '脾、胃', effect: '健脾消食、发酵和胃', nutrition: '大豆蛋白、纳豆激酶与维生素K2', seasons: ['all'], for: ['menopause','gut'], how: '拌温热米饭、加少许酱油与葱花', caution: '服用华法林等抗凝药者慎用维生素K2含量高的食物，先咨询医生' },
  { name: '蓝莓 / 樱桃', cat: '果品', nature: '甘、酸，平', meridian: '肝、肾', effect: '补益肝肾、生津', nutrition: '花青素与多酚，运动后抗氧化与睡眠节律的小帮手', seasons: ['summer','autumn'], for: ['overtraining','dry','mood'], how: '洗净直接吃，或配无糖酸奶', caution: '控糖者注意份量，一次一小把即可' },
  { name: '猕猴桃', cat: '果品', nature: '甘、酸，寒', meridian: '脾、胃、肝', effect: '生津润燥、开胃', nutrition: '维生素C含量突出，帮助植物性铁吸收', seasons: ['autumn','winter'], for: ['hair','dry','immunity'], how: '与菠菜、黑米、豆类同餐，提升铁利用率', caution: '胃酸过多者别空腹吃；对猕猴桃过敏者禁用' },
  { name: '彩椒', cat: '蔬菜', nature: '甘，平', meridian: '脾、胃', effect: '和胃开胃、补充津液', nutrition: '维C与类胡萝卜素，和含铁菜同炒助吸收', seasons: ['all'], for: ['hair','dry','immunity'], how: '快炒或生食，配牛肉、菠菜都合适', caution: '无特殊禁忌，肠胃敏感者熟食更舒服' },
  { name: '红薯', cat: '根茎', nature: '甘，平', meridian: '脾、胃、大肠', effect: '补中和血、宽肠通便', nutrition: '复合碳水、钾与膳食纤维，运动后补糖原', seasons: ['autumn','winter'], for: ['overtraining','gut','fatigue'], how: '蒸熟替代部分主食，练后配鸡蛋或牛奶', caution: '吃红薯要相应减米饭；胃酸多者别空腹大量吃' },
  { name: '土豆', cat: '根茎', nature: '甘，平', meridian: '脾、胃', effect: '健脾和胃、补气', nutrition: '钾与淀粉，出汗多时的温和碳水来源', seasons: ['all'], for: ['overtraining','spleen','fatigue'], how: '蒸、煮、炖汤，少油炸', caution: '发芽、发绿土豆含龙葵碱，务必丢弃勿食' },
  { name: '佛手', cat: '花草茶', nature: '辛、苦，温', meridian: '肝、脾、胃、肺', effect: '疏肝理气、和胃止痛', nutrition: '挥发油与黄酮，香气舒缓', seasons: ['spring','all'], for: ['mood','stress','prolactin'], how: '干片 2–3g 配玫瑰、陈皮温水冲泡', caution: '阴虚火旺、气虚者不宜长期大量；孕期先咨询医生' },
  { name: '姜黄', cat: '调味香辛', nature: '辛、苦，温', meridian: '脾、肝', effect: '破血行气、通经止痛', nutrition: '姜黄素，运动后恢复期常被研究的抗炎成分', seasons: ['winter','autumn'], for: ['overtraining'], how: '一小撮入汤、炖菜或温牛奶（黄金奶），配黑胡椒与少许油脂', caution: '孕期、胆道疾病、服抗凝药或手术前慎用；可能染黄餐具，别过量' },
  { name: '小麦胚芽', cat: '谷豆', nature: '甘，平', meridian: '心、脾、肾', effect: '养心益脾、补充谷气', nutrition: '维生素E、B族、锌与优质植物蛋白', seasons: ['all'], for: ['hair','mood','fatigue'], how: '一勺撒入牛奶、燕麦粥或酸奶', caution: '小麦/麸质过敏或乳糜泻者禁用；热量较高适量即可' },
  { name: '海带 / 紫菜', cat: '蔬菜', nature: '咸，寒', meridian: '肝、胃、肾', effect: '软坚散结、清热利水', nutrition: '碘、膳食纤维与褐藻多糖', seasons: ['all'], for: ['hair'], how: '海带排骨汤、紫菜蛋花汤，少量常吃', caution: '甲亢或需限碘者遵医嘱；脾胃虚寒者不宜大量生冷' },
  { name: '糙米', cat: '谷豆', nature: '甘，平', meridian: '脾、胃', effect: '健脾和胃、稳中益气', nutrition: 'B族维生素、镁与膳食纤维，升糖比白米平缓', seasons: ['all'], for: ['daytime-sleepy','brain-fog','listless'], how: '提前浸泡 2 小时后与白米 1:1 煮饭或煮粥', caution: '胃弱者先少量、煮软；别一下子全换粗粮' },
  { name: '荞麦', cat: '谷豆', nature: '甘，平', meridian: '脾、胃、大肠', effect: '健脾消食、下气宽肠', nutrition: '芦丁、B族与低升糖碳水，午餐不易犯困', seasons: ['autumn','all'], for: ['brain-fog','daytime-sleepy','prolactin'], how: '荞麦面配鸡胸与蔬菜，或煮荞麦粥', caution: '荞麦过敏者禁用；脾胃虚寒者别吃冰镇荞麦面' },
  { name: '鹰嘴豆', cat: '谷豆', nature: '甘，平', meridian: '脾、胃', effect: '健脾和胃、补益', nutrition: '植物蛋白、纤维与B6，饱腹且血糖平稳', seasons: ['all'], for: ['brain-fog','listless','prolactin'], how: '泡发煮熟拌沙拉、打泥或入炖菜', caution: '易胀气者从少量开始、充分煮烂；豆类过敏禁用' },
  { name: '干香菇（日晒）', cat: '蔬菜', nature: '甘，平', meridian: '脾、胃', effect: '补气健脾、开胃', nutrition: '日晒后含维生素D2，另有香菇多糖与鲜味', seasons: ['autumn','winter','all'], for: ['listless','daytime-sleepy','fatigue'], how: '泡发后蒸蛋、煲汤或煮饭，温水泡菇水可一同入菜', caution: '痛风急性期、高尿酸者控制浓菇汤；对菌菇过敏者禁用' },
  { name: '牛油果', cat: '果品', nature: '甘，平', meridian: '脾、胃', effect: '润燥和胃、补益', nutrition: '单不饱和脂肪、钾与纤维，饱腹感久', seasons: ['all'], for: ['brain-fog','dry','prolactin'], how: '半个切块拌酸奶、鸡蛋或全麦吐司', caution: '脂肪与热量较高，一次半个即可；乳胶过敏者慎用' },
  { name: '奇亚籽', cat: '蛋白坚果', nature: '甘，平', meridian: '肺、胃、大肠', effect: '润燥通便、补益', nutrition: 'α-亚麻酸、可溶性纤维与钙', seasons: ['all'], for: ['brain-fog','gut','menopause'], how: '1 小勺泡入牛奶、酸奶或燕麦，静置 10 分钟吸水膨胀', caution: '务必泡开后食用、并多喝水；吞咽困难者慎用；服抗凝药先咨询医生' },
  { name: '合欢花', cat: '花草茶', nature: '甘，平', meridian: '心、肝', effect: '解郁安神、和血', nutrition: '黄酮与挥发油，传统用于心神不安、郁郁不乐', seasons: ['spring','all'], for: ['sensitivity','mood','sleep'], how: '干花 3–5g 配玫瑰温水冲泡，傍晚或睡前 1 小时饮', caution: '孕期、低血压者先咨询医生；花茶舒缓情绪，不替代心理诊疗' },
  { name: '洋甘菊', cat: '花草茶', nature: '甘、微苦，微寒', meridian: '肺、肝、脾', effect: '清润安神、和胃', nutrition: '芹菜素等黄酮，温和的睡前代用茶', seasons: ['spring','all'], for: ['sensitivity','sleep','stress'], how: '干花 2–3g 温水焖 5 分钟，可配温牛奶', caution: '对菊科植物（菊花、豚草）过敏者禁用；孕期与服镇静药者先问医生' },
  { name: '肉桂', cat: '调味香辛', nature: '辛、甘，温', meridian: '肾、脾、心、肝', effect: '温中散寒、补火助阳、引火归元', nutrition: '肉桂醛与多酚，少量用于暖身与香气', seasons: ['winter','autumn'], for: ['sluggish','listless','cold'], how: '一小撮撒入燕麦粥、热牛奶或炖菜，别过量', caution: '阴虚火旺、口舌生疮、孕期慎用；肝病或服抗凝药者先咨询医生，肉桂并非降糖药替代品' },
  { name: '小茴香', cat: '调味香辛', nature: '辛，温', meridian: '肝、肾、脾、胃', effect: '散寒止痛、理气和胃', nutrition: '茴香脑等挥发油，帮助温中醒脾', seasons: ['winter','late-summer'], for: ['sluggish','spleen','cold'], how: '一小撮入汤、炖肉或炒米茶，香气柔和', caution: '阴虚火旺者少用；孕期用量宜谨慎' },
  { name: '猪肝 / 鸡肝', cat: '蛋白坚果', nature: '甘、苦，温', meridian: '肝', effect: '补肝明目、养血', nutrition: '血红素铁、B12、叶酸与维生素A，补铁效率高', seasons: ['autumn','winter'], for: ['hair','daytime-sleepy','listless','brain-fog'], how: '焯水后煮汤或快炒，每次 50g 左右、每周 1–2 次', caution: '维生素A含量高，孕妇、备孕期与儿童勿频繁大量吃；高尿酸、高胆固醇者遵医嘱；务必选检疫合格新鲜品并彻底煮熟' }
];

window.YS.recipes = [
  {
    id: 'sora-bean-rice', name: '蚕豆饭', jp: 'そら豆ごはん', drama: true,
    time: '40 分钟', level: '简单', seasons: ['spring'], conditions: ['fatigue','stress'],
    story: '《吃饱睡足等幸福》第 2 集，聪子第一次认真做的药膳饭。把煮蚕豆的水留下来煮米，淡淡的绿与豆香，是春天最轻盈的一碗。',
    ingredients: ['大米 2 合（约 300g）', '带荚蚕豆 10–15 荚（去壳约 150g）', '煮豆汁 约 360ml', '清酒 1 大勺', '粗盐 1 小勺', '昆布 约 5cm'],
    steps: ['大米淘洗、浸泡 30 分钟后沥干。', '蚕豆剥壳，薄皮划一小口，入 400ml 沸水煮至软，捞出摊凉去皮；留住煮豆汁，不足可加水补足至 360ml。', '米、清酒、粗盐与放凉的煮豆汁入电饭煲轻拌，放上昆布，按常规煮饭。', '煮好取出昆布，拌入去皮蚕豆，焖 5 分钟即可。'],
    tip: '蚕豆别煮过头，否则去皮易碎；用刚好没过豆子的水煮，豆香才不会变淡。',
    caution: '蚕豆病患者禁用；对豆类过敏者慎用。'
  },
  {
    id: 'bamboo-rice', name: '竹笋饭', jp: 'たけのこごはん', drama: true,
    time: '45 分钟', level: '简单', seasons: ['spring'], conditions: ['gut','spleen'],
    story: '第 7 集团地厨房里的春味。竹笋的清脆与油豆腐的柔和，配一碗出汁煮出的饭，整个人都轻了。',
    ingredients: ['大米 2 合', '焯水竹笋 150–200g', '油豆腐 半张', '鲣鱼昆布出汁 360ml', '清酒 1 大勺', '淡口酱油 1 大勺', '味醂 半大勺', '盐 半小勺', '木芽或葱花少许'],
    steps: ['米洗净浸泡后沥干；竹笋切薄片，油豆腐用热水烫去多余油分后切条。', '锅中放入米、出汁、清酒、淡口酱油、味醂与盐拌匀。', '竹笋与油豆腐铺在米上，按常规煮饭。', '盛碗后点缀木芽或葱花。'],
    tip: '竹笋务必先焯水去涩；没有出汁可用昆布水代替，味道更清。',
    caution: '竹笋粗纤维较多，胃溃疡、结石人群少食。'
  },
  {
    id: 'chaojiru', name: '鲷鱼潮汁', jp: '潮汁', drama: true,
    time: '35 分钟', level: '简单', seasons: ['summer','spring'], conditions: ['fatigue','immunity'],
    story: '第 7 集里那一碗清得透亮的汤。不用浓油赤酱，只用盐、昆布与一点冬葱，鲜味自己会慢慢浮上来。',
    ingredients: ['鲷鱼骨 250–300g', '盐（腌渍）半大勺', '水 800ml', '清酒 1 大勺', '昆布 10cm 一片', '白萝卜 5cm 段', '冬葱或小葱 3 根', '盐适量'],
    steps: ['鲷鱼骨切段，撒盐腌 20–30 分钟。', '浇热水至鱼骨发白，沥去热水并冲净血水。', '锅中放鱼骨、水、清酒、昆布，煮开后撇浮沫，加白萝卜条大火煮约 20 分钟。', '以盐轻轻调味，盛碗撒葱花。'],
    tip: '全程保持清汤，别放酱油；白萝卜切细条更易入味。',
    caution: '鱼类过敏者禁用；痛风急性期请遵医嘱。'
  },
  {
    id: 'kumquat', name: '蜂蜜渍金柑', jp: '金柑の蜂蜜漬け', drama: true,
    time: '10 分钟 + 腌渍', level: '极简', seasons: ['winter','autumn'], conditions: ['stress','dry','immunity'],
    story: '第 6 集里被婉拒回礼的金柑。洗净连皮泡温水、或薄切渍一点蜂蜜，酸甜里有一点点治意。',
    ingredients: ['金柑 10–15 颗', '蜂蜜 1–2 大勺', '温水适量'],
    steps: ['金柑用盐轻搓表皮，洗净擦干，对半切或切片去籽。', '放入干净玻璃罐，淋蜂蜜拌匀，冷藏腌 2 小时以上。', '取 1–2 片冲温水，或配热茶、酸奶一起吃。'],
    tip: '连皮吃最能闻到金柑的清香；蜂蜜别用沸水冲。',
    caution: '胃酸过多者少量；1 岁以下婴儿禁用蜂蜜；控糖者少放蜂蜜。'
  },
  {
    id: 'tochanage', name: '早春杂蔬汤', jp: 'とっちゃなげ汁', drama: true,
    time: '25 分钟', level: '简单', seasons: ['spring','winter'], conditions: ['fatigue','spleen','immunity'],
    story: '早春特别篇里，圆子妈妈教聪子的家常汤——把手边刚摘的蔬菜都放进一锅，汤淡，心却很满。',
    ingredients: ['当季嫩蔬菜（小松菜、萝卜、葱、豌豆等）200g', '油豆腐或薄豆腐 半块', '昆布出汁 600ml', '淡口酱油 半小勺', '盐少许'],
    steps: ['昆布出汁小火加热，先放耐煮的根茎类。', '蔬菜切一口大小，陆续下锅，煮至刚变色。', '加豆腐，以淡口酱油与少许盐调味，关火焖 1 分钟。'],
    tip: '菜别煮烂，留一点清脆的口感；一锅只放当季有的就好。',
    caution: '无特殊禁忌，按个人过敏情况调整。'
  },
  {
    id: 'miso-tofu', name: '味噌渍豆腐', jp: '味噌漬け豆腐', drama: true,
    time: '隔夜腌渍', level: '极简', seasons: ['all'], conditions: ['prolactin','fatigue','spleen'],
    story: '特别篇里「换个视角」的妙招：剩下的味噌别丢，把豆腐腌一晚，竟有了奶油奶酪般的绵密。',
    ingredients: ['老豆腐或绢豆腐 1 盒', '味噌 3 大勺', '味醂 1 小勺（可选）'],
    steps: ['豆腐用厨房纸包好压 30 分钟去水。', '味噌加味醂拌匀，厚厚抹在豆腐四周。', '包保鲜膜冷藏腌 6–12 小时。', '吃前轻轻冲掉表面味噌，切块，淋一点橄榄油或配热粥。'],
    tip: '味噌含盐，冲洗后切块更清爽；搭配温热米饭特别合适。',
    caution: '高血压、肾病需控盐者请减量或咨询医生。'
  },
  {
    id: 'daikon-head', name: '生白萝卜薄片', jp: '生大根', drama: true,
    time: '2 分钟', level: '极简', seasons: ['winter','autumn'], conditions: ['immunity'],
    story: '第 1 集，房东铃奶奶递给头痛的聪子一片生萝卜，教她让辛味「咻—」地穿过鼻子。这是原作者亲身的小经验，也是这段故事温柔的起点。',
    ingredients: ['新鲜白萝卜 1 小段', '（可选）少许盐或柚子皮'],
    steps: ['白萝卜洗净，切薄薄一片。', '慢慢咬下一小口，感受辛辣气息从鼻腔散开，配合几次深呼吸。'],
    tip: '选水分足、辛味明显的萝卜；一次一小片即可，不必勉强。',
    caution: '这只是剧中的生活小经验，不能治疗头痛或炎症；胃溃疡、胃炎者避免生食；头痛反复或剧烈请就医。'
  },
  {
    id: 'corn-silk-tea', name: '玉米须温茶', jp: 'とうもろこしのひげ茶', drama: true,
    time: '12 分钟', level: '极简', seasons: ['summer','late-summer'], conditions: ['spleen'],
    story: '剧里提到玉米与玉米须帮助身体排水。夏天湿气重时，煮一壶淡淡的须茶，温温地喝一下午。',
    ingredients: ['干玉米须 5g（或新鲜玉米须洗净一小把）', '清水 600ml'],
    steps: ['玉米须略冲洗，入锅加水。', '大火煮开后转小火 10 分钟，滤出茶汤。', '温饮，可续煮一次。'],
    tip: '不加糖最清爽；也可与冬瓜皮同煮。',
    caution: '低血压、肾功能异常、正在服利尿剂或孕期请先咨询医生；别当药长期大量喝。'
  },
  {
    id: 'meatball-soup', name: '肉团子蔬菜汤', jp: '肉団子と野菜のスープ', drama: true,
    time: '35 分钟', level: '简单', seasons: ['all'], conditions: ['fatigue','immunity','cold'],
    story: '第 1 集司做的汤，也是最终回聪子自己端上桌的那一碗。薄盐、出汁充足，喝下去从胃暖到指尖。',
    ingredients: ['猪肉末或鸡肉末 150g', '洋葱碎 少许', '鸡蛋 半个', '淀粉 1 小勺', '胡萝卜、白萝卜、小松菜 适量', '昆布或鸡汤底 700ml', '盐、姜丝少许'],
    steps: ['肉末加洋葱碎、鸡蛋、淀粉与少许盐拌匀，团成小丸子。', '汤底煮开，下胡萝卜、白萝卜煮软。', '转中小火下肉丸，煮至浮起熟透，再放小松菜。', '加姜丝与少许盐调味即可。'],
    tip: '肉丸别捏太紧，口感更松软；汤保持清亮，不加浓汤宝也够鲜。',
    caution: '控盐人群注意盐量；对鸡蛋或肉类过敏者调整。'
  },
  {
    id: 'shanyao-millet', name: '山药小米粥', jp: '山薬小米粥',
    time: '30 分钟', level: '极简', seasons: ['all'], conditions: ['fatigue','spleen','sleep','prolactin'],
    story: '最不挑人的一碗底子。胃口不好、熬夜之后、或者只是想被温柔对待的晚上，煮一锅就对了。',
    ingredients: ['小米 60g', '鲜山药 100g', '清水 700ml', '（可选）大枣 2 枚、枸杞 5 粒'],
    steps: ['小米淘洗一遍，浸泡 15 分钟；山药去皮切小丁。', '水开后下小米，小火煮 15 分钟，偶尔搅动防粘底。', '加山药丁再煮 10 分钟至软糯，最后放枸杞焖 2 分钟。'],
    tip: '想更细腻可把山药压成泥融入粥里；晚餐吃最舒服。',
    caution: '控糖者小米量减半、搭配蛋白质；山药去皮戴手套。'
  },
  {
    id: 'banana-oat-porridge', name: '香蕉燕麦坚果粥', jp: '朝のやさしいお粥',
    time: '15 分钟', level: '极简', seasons: ['all'], conditions: ['prolactin','stress','gut'],
    story: '为「压力与激素节律」准备的一碗温和早餐：燕麦稳住血糖，香蕉与坚果提供 B6、镁和一点点甜，不需要复杂的补品。',
    ingredients: ['燕麦片 40g', '牛奶或无糖豆浆 250ml', '熟香蕉 半根', '核桃 2 颗 / 腰果 5 颗', '（可选）肉桂粉一点点'],
    steps: ['燕麦加牛奶小火煮 5–8 分钟，边煮边搅至浓稠。', '香蕉压泥或切片铺在粥面，撒碎坚果。', '喜欢的话点一点肉桂粉，趁温热吃。'],
    tip: '用熟透带斑点的香蕉更甜、更润；想增加蛋白可加一个水煮蛋。',
    caution: '坚果过敏者去掉坚果；乳糖不耐受换豆浆；控糖者减少香蕉用量。'
  },
  {
    id: 'rose-chenpi', name: '玫瑰陈皮舒缓茶', jp: 'バラと陳皮のお茶',
    time: '8 分钟', level: '极简', seasons: ['spring','all'], conditions: ['stress','prolactin','spleen'],
    story: '闷在胸口的一天，给自己泡一杯有香气的温水。玫瑰疏解、陈皮醒脾，香气本身也是让肩膀松下来的开关。',
    ingredients: ['干玫瑰花 3–4 朵', '陈皮 2g（一小片）', '温水 300ml', '（可选）蜂蜜少许'],
    steps: ['陈皮用温水快速冲洗，与玫瑰一同放入杯中。', '注入 85℃ 左右温水，盖盖焖 5 分钟。', '可续水 1–2 次；温热慢饮。'],
    tip: '别用滚水久煮，玫瑰的香气会散；下午喝比睡前更合适。',
    caution: '孕妇、月经过多者慎用玫瑰；胃酸多者陈皮减量；花茶用于舒缓情绪，不替代医学治疗。'
  },
  {
    id: 'suanzaoren-lianzi', name: '酸枣仁莲子安神汤', jp: '酸棗仁と蓮子の安神湯',
    time: '35 分钟', level: '简单', seasons: ['autumn','winter'], conditions: ['sleep','stress'],
    story: '睡前两小时煮一小锅，盛在喜欢的杯子里慢慢喝。让「该休息了」成为一件有仪式感的小事。',
    ingredients: ['酸枣仁 10g（捣碎）', '干莲子 20g（去芯）', '干百合 10g', '清水 600ml'],
    steps: ['莲子、百合提前泡 30 分钟；酸枣仁略捣碎装入茶包。', '所有材料入锅，水开后转小火煮 25–30 分钟。', '滤出汤水温饮，睡前 1 小时喝一小碗。'],
    tip: '味道微酸微甘，不必加糖；连同煮软的莲子百合一起吃也很好。',
    caution: '孕期、正在服镇静类药物或肝肾疾病者先咨询医生；不要为求效果自行加大酸枣仁用量。'
  },
  {
    id: 'pear-tremella', name: '银耳雪梨百合羹', jp: '銀耳雪梨百合羹',
    time: '50 分钟', level: '简单', seasons: ['autumn','winter'], conditions: ['dry','sleep','immunity'],
    story: '秋风吹得喉咙发紧时，慢慢炖一锅。银耳出胶的那一刻，厨房里都是安静的甜香。',
    ingredients: ['干银耳 半朵', '雪梨 半个', '干百合 8g', '大枣 2 枚', '清水 800ml', '冰糖少许（可省）'],
    steps: ['银耳泡发 1 小时，去黄根撕小朵；百合泡软；梨去皮切块。', '银耳加水大火煮开，转小火炖 30 分钟至出胶。', '加入梨、百合、大枣再炖 15 分钟，最后按需加一点点冰糖。'],
    tip: '脾胃虚寒的人趁热喝，梨也可先蒸过再入锅；现做现吃，别隔夜。',
    caution: '控糖者不加冰糖；风寒咳嗽、痰多清稀者暂缓。'
  },
  {
    id: 'yimi-redbean', name: '赤小豆炒薏米茯苓汤', jp: '除湿の温かいスープ',
    time: '60 分钟', level: '简单', seasons: ['summer','late-summer'], conditions: ['spleen'],
    story: '梅雨季身体发沉的时候，把豆子提前泡一晚，慢慢煮到开花。清淡，却很替脾胃分担。',
    ingredients: ['赤小豆 40g', '炒薏苡仁 30g', '茯苓 10g', '陈皮 1 小片', '清水 1L'],
    steps: ['赤小豆与炒薏米提前浸泡 4 小时以上（或过夜）。', '所有材料入锅，大火煮开转小火 45–60 分钟，至豆子开花。', '滤出汤水当日常温饮，豆子也可少量同食。'],
    tip: '炒薏米比生薏米温和；加一小片陈皮，喝起来更香、不腻。',
    caution: '孕妇慎用薏苡仁；尿频、体虚消瘦者不宜多饮；不建议长期天天当水喝。'
  },
  {
    id: 'ginger-jujube', name: '姜枣桂圆暖茶', jp: '生姜と棗の温かい茶',
    time: '15 分钟', level: '极简', seasons: ['winter','autumn'], conditions: ['cold','fatigue','sleep'],
    story: '手凉、肩冷、刚从风里回到家。两片姜、三颗枣，煮出一小杯从掌心暖到胃里的甜。',
    ingredients: ['生姜 2–3 片', '大枣 3 枚（掰开）', '桂圆 3 颗', '清水 400ml'],
    steps: ['大枣掰开去核，与姜片、桂圆一同入锅。', '水开后小火煮 10 分钟，倒出温饮。'],
    tip: '上午到午后喝最合适，晚上少喝姜；怕辣可多放一枚枣。',
    caution: '口干口疮、发热、阴虚火旺者不宜；糖尿病者注意枣与桂圆的糖分。'
  },
  {
    id: 'lamb-ginger', name: '当归生姜羊肉汤（家庭温和版）', jp: '羊肉の温かい鍋',
    time: '90 分钟', level: '中等', seasons: ['winter'], conditions: ['cold','fatigue'],
    story: '古籍里流传很久的冬日温补汤，配白萝卜解腻、，温而不燥。适合真正怕冷、手脚凉的人，不适合「跟着别人补」。',
    ingredients: ['羊肉 300g', '生姜 5 片', '当归 3g（可选，建议先问中医师）', '白萝卜 半根', '大枣 3 枚', '葱段、料酒、盐少许'],
    steps: ['羊肉切块冷水下锅，加姜片料酒焯去血沫，温水冲净。', '砂锅加温水，放羊肉、姜片、大枣（及当归），大火煮开转小火炖 60 分钟。', '加白萝卜块再炖 20 分钟，出锅前少许盐与葱花。'],
    tip: '当归属中药材，非人人适用：孕期、经期量多、湿热或正在服药者请先咨询专业医师；只用生姜羊肉同样温润。',
    caution: '体质偏热、口舌生疮、痛风、高尿酸、慢性肝病者不宜；冬季进补也要控制肉量与盐。'
  },
  {
    id: 'lotus-rib', name: '莲藕山药排骨汤', jp: '蓮根と山薬のスープ',
    time: '70 分钟', level: '简单', seasons: ['autumn','winter'], conditions: ['fatigue','dry','spleen'],
    story: '秋后莲藕粉糯，山药温软。汤色微奶白，是最家常、也最不惹人负担的「补」。',
    ingredients: ['排骨 300g', '粉藕 200g', '鲜山药 120g', '姜 3 片', '大枣 2 枚', '盐少许'],
    steps: ['排骨冷水下锅焯去血沫，冲净。', '砂锅加温水与排骨、姜片，小火炖 40 分钟。', '加莲藕块再炖 20 分钟，最后放山药煮 10 分钟，盐调味。'],
    tip: '山药最后放，能保持粉糯不散；想更清淡可撇去浮油。',
    caution: '高血脂、痛风者控制汤与肉量；控盐者少放盐。'
  },
  {
    id: 'radish-soup', name: '白萝卜生姜清汤', jp: '大根のあたたかい汁',
    time: '25 分钟', level: '极简', seasons: ['winter','autumn'], conditions: ['immunity','gut','spleen'],
    story: '换季时最朴素的一锅：萝卜煮到半透明，撒一点葱花。什么都不加，身体反而安静下来。',
    ingredients: ['白萝卜 半根', '生姜 3 片', '昆布 一小片（可选）', '葱花、盐少许', '清水 700ml'],
    steps: ['白萝卜切厚片或滚刀块，姜切片。', '加水与昆布煮开，转小火煮 20 分钟至萝卜透亮。', '加少许盐，撒葱花即可。'],
    tip: '加几粒虾皮或一小块豆腐，鲜味会更圆润。',
    caution: '服用人参等补气类中药期间是否适合吃萝卜，请先咨询开方医师。'
  },
  {
    id: 'goji-chrysanthemum', name: '枸杞菊花明目茶', jp: '枸杞と菊の茶',
    time: '6 分钟', level: '极简', seasons: ['autumn','spring'], conditions: ['dry','stress'],
    story: '屏幕看了一整天，泡一杯淡淡的花茶。不追求立竿见影，只是给眼睛一个温柔的停顿。',
    ingredients: ['枸杞子 8–10 粒', '干菊花 3–4 朵', '温水 300ml'],
    steps: ['枸杞与菊花略冲洗，放入杯中。', '注入 85℃ 温水，焖 5 分钟，温饮。'],
    tip: '可续水 2 次，最后把枸杞吃掉；下午喝更舒服。',
    caution: '感冒发热、腹泻时暂缓；对菊科植物过敏者禁用。'
  },
  {
    id: 'sesame-blackbean-paste', name: '黑芝麻黑豆核桃糊', jp: '黒ごま黒豆の温かい糊',
    time: '35 分钟（含泡发）', level: '简单', seasons: ['autumn','winter','all'], conditions: ['hair','menopause','dry'],
    story: '为「发为血之余」准备的一碗温和甜糊。黑芝麻、黑豆与核桃磨得细细的，热热地喝下去，先把脾胃照顾好，再谈滋养。',
    ingredients: ['黑芝麻 2 大勺', '黑豆 40g（提前泡 4 小时）', '核桃 2 颗', '糯米或燕麦 1 小勺（增加稠度）', '清水 500ml', '（可选）少许冰糖或红枣 1 枚'],
    steps: ['黑豆提前泡发并煮至软烂；黑芝麻小火干炒至微香（别炒焦）。', '把黑豆、黑芝麻、核桃、糯米与清水一同放入破壁机或料理机打成细浆。', '倒入小锅小火慢煮，边煮边搅至浓稠顺滑，约 5–8 分钟。', '按口味加一点点冰糖或去核红枣，趁温热喝。'],
    tip: '黑芝麻一定要炒香、打细，吸收更好；控糖者不加糖，用红枣的天然甜就够。',
    caution: '每天一小碗即可，黑芝麻与核桃油脂较高，腹泻或控重者减量；黑色食物是营养补给，不能替代脱发的皮肤科诊疗。'
  },
  {
    id: 'rose-fohand-tea', name: '玫瑰佛手百合饮', jp: 'バラと仏手のやさしい茶',
    time: '10 分钟', level: '极简', seasons: ['spring','all'], conditions: ['mood','stress','prolactin'],
    story: '胸口闷、想叹气、又有点浮躁的下午。玫瑰与佛手的香气先舒展开来，百合添一点清润，像给自己留了一扇透气的窗。',
    ingredients: ['干玫瑰花 3 朵', '佛手干片 2g', '干百合 5g', '陈皮 1 小片（可选）', '温水 350ml'],
    steps: ['百合用温水快速冲洗，与佛手、陈皮一同入杯。', '注入 85℃ 温水焖 5 分钟，最后放玫瑰再焖 2 分钟，留住花香。', '温热慢饮，可续水 1–2 次。'],
    tip: '玫瑰后放、别用滚水久煮；情绪紧绷时先闻香再小口喝，比一口闷更放松。',
    caution: '孕妇、月经过多者慎用玫瑰；阴虚口干明显者减少佛手与陈皮用量；花茶舒缓情绪，不能替代心理或精神科诊疗。'
  },
  {
    id: 'soy-sesame-yam', name: '豆乳黑芝麻山药羹', jp: '豆乳と山薬の温かい羹',
    time: '25 分钟', level: '简单', seasons: ['autumn','winter','all'], conditions: ['menopause','hair','dry'],
    story: '围绝经期，，慢慢煮一碗温润的豆乳羹：大豆的温和、山药的软糯、黑芝麻的香，潮热之后胃口不清爽时也很容易入口。',
    ingredients: ['无糖豆浆 300ml', '鲜山药 100g', '熟黑芝麻粉 1 小勺', '干百合 6g（可选）', '（可选）枸杞 5 粒'],
    steps: ['山药去皮切小块，百合泡软；上锅蒸 12 分钟至软（或加水煮软）。', '把山药、百合与无糖豆浆放入小锅，小火加热并轻轻搅动至微稠。', '关火后撒入黑芝麻粉与枸杞，拌匀即可温饮。'],
    tip: '豆浆别大火滚沸以免糊底；想更饱腹可加一小勺燕麦片同煮。',
    caution: '大豆过敏禁用；服用甲状腺素片者，豆浆与药物间隔至少 4 小时并遵医嘱；更年期症状明显请到妇科 / 更年期门诊评估。'
  },
  {
    id: 'recovery-beef-porridge', name: '山药牛肉鸡蛋恢复粥', jp: '回復のための山薬牛肉粥',
    time: '35 分钟', level: '简单', seasons: ['all'], conditions: ['overtraining','fatigue'],
    story: '大强度训练后，最需要的不是再拼一组，而是一碗热乎乎的「碳水 + 蛋白」。牛肉补铁与蛋白，山药养胃，鸡蛋收尾，身体才有原料去修复。',
    ingredients: ['粳米 60g', '瘦牛肉 80g', '鲜山药 80g', '鸡蛋 1 个', '生姜 2 片', '菠菜或青菜 一小把', '盐、白胡椒少许'],
    steps: ['牛肉切薄片，用少许盐、姜丝抓匀静置 10 分钟；米淘洗后加水煮成软粥。', '粥快好时放入山药丁煮 8 分钟，再下牛肉片滑散煮 3–4 分钟至熟。', '打入鸡蛋搅成蛋花，放青菜烫软，少许盐与白胡椒调味。'],
    tip: '练后 30–60 分钟内吃最合适；大量出汗时搭配一点淡盐温水或香蕉补钾。',
    caution: '牛肉过敏或需限红肉者换鸡胸肉、鱼肉或豆腐；痛风急性期遵医嘱；恢复期仍需保证睡眠与休息日。'
  },
  {
    id: 'pepper-spinach-beef', name: '彩椒菠菜牛肉汤', jp: 'パプリカとほうれん草の牛肉汁',
    time: '25 分钟', level: '简单', seasons: ['all'], conditions: ['hair','fatigue','dry'],
    story: '补铁不一定要浓重：牛肉的血红素铁、菠菜的叶酸、彩椒的维C，清清爽爽煮成一锅，是给毛囊与气色的踏实底料。',
    ingredients: ['瘦牛肉 120g', '菠菜 1 小把', '红彩椒 半个', '姜 2 片', '昆布或清水汤底 600ml', '盐、少量生抽'],
    steps: ['牛肉切薄片，菠菜焯水 30 秒去草酸，彩椒切细条。', '汤底加姜片煮开，下牛肉片煮至变色，撇去浮沫。', '放彩椒煮 2 分钟，最后放菠菜，少许盐调味即可。'],
    tip: '菠菜务必焯水；维C怕久煮，彩椒与菠菜后放，和牛肉同餐更利于铁吸收。',
    caution: '肾结石人群按医嘱控制菠菜；牛肉过敏者换鸡肉或豆腐加维C水果；脱发明显请查铁蛋白与甲功。'
  },
  {
    id: 'cherry-yogurt-bowl', name: '樱桃香蕉酸奶燕麦碗', jp: 'さくらんぼとバナナのヨーグルトボウル',
    time: '10 分钟', level: '极简', seasons: ['summer','spring','all'], conditions: ['overtraining','mood','sleep'],
    story: '练完、或者心里乱糟糟的时候， 10 分钟就能端上桌的一碗：酸奶补蛋白与钙，香蕉补钾与碳水，樱桃的酸甜像给神经系统轻轻收了个尾。',
    ingredients: ['无糖浓酸奶 180g', '燕麦片 30g', '熟香蕉 半根', '樱桃或蓝莓 一小把', '核桃 1 颗（碎）', '（可选）亚麻籽粉 1 小勺'],
    steps: ['燕麦片用少量温水泡软，或提前一晚冷藏泡成隔夜燕麦。', '碗中铺酸奶与燕麦，摆上香蕉片、洗净的樱桃或蓝莓。', '撒碎核桃与亚麻籽粉，趁凉润但不冰镇时吃。'],
    tip: '训练后若想更补糖原，可把燕麦用热牛奶煮软再拌酸奶；睡前吃请提前 1 小时。',
    caution: '乳糖不耐受换无乳糖酸奶或豆浆；坚果过敏去掉核桃；控糖者减少香蕉与果干用量。'
  },
  {
    id: 'brown-rice-yam-porridge', name: '糙米山药姜枣粥', jp: '玄米と山薬の朝粥',
    time: '45 分钟（含泡米）', level: '简单', seasons: ['autumn','winter','all'], conditions: ['daytime-sleepy','sluggish','listless'],
    story: '睡不醒、身子发沉的早晨，不靠第二杯咖啡，给自己煮一锅温软的糙米粥。姜两片、枣两枚，清阳慢慢升起来，胃也跟着醒了。',
    ingredients: ['糙米 30g', '粳米 30g', '鲜山药 80g', '生姜 2 片', '大枣 2 枚', '清水 800ml'],
    steps: ['糙米提前泡 2 小时（或与粳米一同多煮一会儿）；山药去皮切小丁，大枣掰开。', '水开后下两种米与姜片、大枣，小火煮 30 分钟，偶尔搅动。', '加山药丁再煮 10–12 分钟至软糯，趁温热吃。'],
    tip: '想更有饱腹与稳血糖，配一颗水煮蛋或一小碟豆腐；糙米与白米 1:1，口感更容易接受。',
    caution: '控糖者注意粥的总量并搭配蛋白；口干口疮、阴虚火旺者把姜减到 1 片或省略。'
  },
  {
    id: 'yam-lotus-chicken', name: '山药莲子清炖鸡汤', jp: '山薬と蓮子の鶏のスープ',
    time: '60 分钟', level: '简单', seasons: ['all'], conditions: ['listless','fatigue','daytime-sleepy'],
    story: '没什么兴致、整个人蔫蔫的时候，一锅不放太多调料的清汤最妥帖。汤色淡，香气轻，喝下去像有人轻轻拍了拍背。',
    ingredients: ['鸡腿肉或鸡胸肉 200g', '鲜山药 120g', '干莲子 20g（去芯）', '大枣 2 枚', '姜 2 片', '盐少许'],
    steps: ['鸡肉冷水下锅焯去血沫，温水冲净；莲子提前泡 30 分钟。', '砂锅加温水，放鸡肉、姜片、莲子、大枣，小火炖 40 分钟。', '加山药块再炖 15 分钟，出锅前少许盐调味，撇去浮油。'],
    tip: '病后或胃口差时先只喝汤与少量鸡肉，第二天再加量；配一碗软米饭就是踏实的一餐。',
    caution: '痛风急性期、高尿酸者控制浓汤摄入；鸡肉过敏禁用；持续萎靡超过两周请做一次基础检查。'
  },
  {
    id: 'chenpi-fuling-soup', name: '陈皮茯苓小米暖汤', jp: '陳皮と茯苓の温かい汁',
    time: '30 分钟', level: '极简', seasons: ['late-summer','summer','all'], conditions: ['sluggish','spleen','daytime-sleepy'],
    story: '闷湿天不想动，煮一锅淡淡的陈皮茯苓小米汤。没有浓重的药味，只有米香与一点橘皮的清气，替脾胃松松绑。',
    ingredients: ['小米 40g', '茯苓 10g', '陈皮 1 小片', '生姜 1–2 片（可选）', '清水 700ml'],
    steps: ['小米淘洗，陈皮温水略冲；茯苓掰成小块。', '所有材料入锅，大火煮开转小火 25 分钟，煮至小米开花、汤微稠。', '温热喝，可只饮汤，也可连小米一起吃。'],
    tip: '饭后觉得沉时喝一小碗最舒服；陈皮别放多，一点香气就够。',
    caution: '阴虚口干、胃酸多者陈皮减量；孕妇与服利尿剂者用茯苓前先咨询医生。'
  },
  {
    id: 'hehuan-rose-tea', name: '合欢玫瑰安神茶', jp: '合歓の花とバラの茶',
    time: '8 分钟', level: '极简', seasons: ['spring','all'], conditions: ['sensitivity','mood','sleep'],
    story: '今天被太多声音、太多消息塞满了。傍晚泡一杯合欢与玫瑰，花香淡淡地散开，给神经系统留一道「可以关上门」的缝。',
    ingredients: ['合欢花 3g', '干玫瑰花 3 朵', '温水 320ml', '（可选）百合 3g'],
    steps: ['合欢花与百合用温水快冲，入杯注 85℃ 温水焖 5 分钟。', '最后放玫瑰再焖 2 分钟，留住香气，温热慢饮。'],
    tip: '适合傍晚或睡前 1 小时；别用滚水久煮，也别当水一整天猛喝。',
    caution: '孕期、低血压者先咨询医生；对花草过敏者停用；高敏感特质不是疾病，茶饮只是放松仪式。'
  },
  {
    id: 'chamomile-warm-milk', name: '洋甘菊温牛奶', jp: 'カモミールの温かい牛乳',
    time: '10 分钟', level: '极简', seasons: ['all'], conditions: ['sensitivity','sleep','stress'],
    story: '容易被惊到、夜里翻来覆去的时候，一杯不冰不烫的洋甘菊热奶，像把房间里的灯调暗了两档。',
    ingredients: ['干洋甘菊 2g', '牛奶 200ml（或无糖豆奶）', '（可选）蜂蜜少许'],
    steps: ['牛奶小火加热至微温起泡（别煮沸）。', '关火放入洋甘菊，加盖焖 4–5 分钟，滤出花瓣。', '按需加一点点蜂蜜，睡前 30–60 分钟慢慢喝。'],
    tip: '温度以「捧着杯不烫手」为宜；乳糖不耐受换无乳糖奶或豆奶。',
    caution: '对菊科植物过敏者禁用；孕期、服镇静类药物者先咨询医生；1 岁以下婴儿禁蜂蜜。'
  },
  {
    id: 'buckwheat-chicken-noodles', name: '荞麦鸡胸蔬菜面', jp: '蕎麦のやさしいランチ',
    time: '25 分钟', level: '简单', seasons: ['all'], conditions: ['brain-fog','daytime-sleepy','prolactin'],
    story: '午后脑雾、饭气一上来就犯困？换一碗荞麦面：低升糖的主食、足够的蛋白与一盘青菜，让下午的思路清亮一点。',
    ingredients: ['荞麦面 80g', '鸡胸肉 100g', '小松菜或菠菜 一小把', '胡萝卜丝 少许', '昆布酱油或淡口酱油 1 小勺', '葱花、白芝麻少许'],
    steps: ['鸡胸肉煮熟撕丝（或切薄片烫熟）；蔬菜焯水备用。', '荞麦面按包装煮好，过一下温水沥干，放入碗中。', '摆上鸡丝与蔬菜，淋温热的昆布高汤或少许淡口酱油，撒葱花芝麻。'],
    tip: '别吃成「纯碳水一碗面」，鸡胸、鸡蛋或豆腐至少选一样；汤温热，不加冰。',
    caution: '荞麦过敏者改全麦面或米粉；胃寒者煮软热食，别过冰水；控盐者少放酱油。'
  },
  {
    id: 'chickpea-avocado-bowl', name: '鹰嘴豆牛油果能量碗', jp: 'ひよこ豆とアボカドのボウル',
    time: '15 分钟（不含泡豆）', level: '极简', seasons: ['all'], conditions: ['brain-fog','listless','prolactin'],
    story: '不想开火、又想让脑子清醒一点时的一碗：鹰嘴豆的蛋白与纤维、牛油果的好脂肪、彩椒的维C，颜色也让人心情亮起来。',
    ingredients: ['熟鹰嘴豆 100g', '牛油果 半个', '红彩椒 半个', '菠菜或生菜 一小把', '水煮蛋 1 个', '橄榄油、柠檬汁、少许盐'],
    steps: ['鹰嘴豆提前泡发煮软（或用熟制无盐鹰嘴豆沥干）；蔬菜洗净切块。', '碗中铺绿叶菜，摆鹰嘴豆、牛油果、彩椒与切半的水煮蛋。', '淋少许橄榄油与柠檬汁，撒一点盐即可。'],
    tip: '肠胃偏弱的人把菠菜与鹰嘴豆略微焯热再拌，吃得温润不凉；当午餐配一小碗糙米饭更顶饱。',
    caution: '豆类或乳胶过敏者按情况替换；牛油果热量较高，半个足够；胀气者鹰嘴豆从少量开始。'
  }
];
