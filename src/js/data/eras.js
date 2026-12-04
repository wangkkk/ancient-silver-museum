import hanImage from '../../assets/images/han.jpg';
import tangImage from '../../assets/images/tang.jpg';
import songImage from '../../assets/images/song.jpg';
import mingImage from '../../assets/images/ming.jpg';
import qingImage from '../../assets/images/qing.jpg';
import beiyangImage from '../../assets/images/beiyang.jpg';
import goldenImage from '../../assets/images/golden.jpg';
import inflationImage from '../../assets/images/inflation.jpg';
// 八大历史时代节点：史料物价、职业收入、衣袜、医药及娶妻养娃配置
export const ERAS = [
  {
    id: 'han',
    shortName: '西汉 · 长安',
    barLabel: '西汉',
    period: '约公元前 100 – 公元 50 年',
    title: '西汉长安与河西：五铢钱与半钱半谷的时代',
    subtitle: '汉承秦制以五铢钱通天下，官俸实行“半钱半谷”，《居延汉简》为我们保留了两千年前边塞小吏与百姓最真实的柴米衣食账单。',
    image: hanImage,
    particleStyle: 'gold',
    rmbPerUnit: 1100,
    unitLabel: '千钱(贯)',
    unitNote: '1千五铢钱 ≈ 10石常平粟米',
    basis: {
      source: '据国家民委《居延汉简》考据，汉代 1 石米约合今 30 公斤（60 斤）；两汉常平年米价多在 100 钱/石左右。',
      formula: '1,000 五铢钱可买 10 石 = 600 斤粮食，按现代平价粮约 ¥1.83/斤锚定，折合 ¥1,100（1 枚五铢钱 ≈ ¥1.1）。',
      note: '汉代尚无白银日常流通，大额赏赐用黄金，民间日常与官俸则通用五铢钱与粟谷。'
    },
    housePriceRmb: 165000,
    family: {
      wifeMonthlyRmb: 480,
      wifeAncient: '约 436 钱/月',
      dowryRmb: 5500,
      dowryAncient: '聘礼喜宴约 5,000 钱',
      wifeBasis: {
        source: '结合《居延汉简》粟米、麻布、草鞋及日常用度，娶妻后新增一人三餐口粮、衣履布袜及偶发医疗开销。',
        formula: '三餐 ¥330/月 + 衣裳鞋袜 ¥85/月 + 医疗与脂粉杂费 ¥65/月 ≈ ¥480/月（聘礼喜宴一次性约 ¥5,500）。',
        note: '汉代民间婚嫁讲究聘财与置酒宴客，寻常百姓聘礼常在三五千钱。'
      },
      childMonthlyRmb: 340,
      childAncient: '约 309 钱/月/娃',
      childBasis: {
        source: '汉代养育一孩需计入成长口粮、年年换新的布衣草鞋袜子、小儿伤寒抓药及启蒙识字简牍费。',
        formula: '口粮 ¥190/月 + 童衣鞋袜 ¥70/月 + 医药及蒙学简牍 ¥80/月 ≈ ¥340/月/娃。',
        note: '汉代人丁税（口赋/算赋）规定 7 岁起亦须缴纳口赋钱。'
      }
    },
    roles: [
      {
        id: 'han_duwei', name: '边郡都尉（比二千石）', tag: '高阶武官',
        incomeYearRmb: 79200, ancientIncome: '月奉谷 60 石（年 720 石）',
        desc: '《建武三年居延都尉吏奉例》载比二千石边郡都尉月奉六十石，执掌一方军政。',
        basis: {
          source: '新华社援引甘肃简牍博物馆藏《建武三年居延都尉吏奉例》：秩比二千石的居延都尉月奉谷 60 石。',
          formula: '60 石/月 × 12 月 × ¥110/石 = ¥79,200/年（月均 ¥6,600）。',
          note: '太平盛世比二千石俸例可达月百斛，此处按出土简牍实发数额折算。'
        },
        monthPlan: [
          { itemId: 'han_meals', qty: 30, reason: '本人一日三餐饭菜（30天）' },
          { itemId: 'han_clothes', qty: 2, reason: '四季袍服、布鞋与麻袜置办' },
          { itemId: 'han_daily', qty: 2, reason: '灯油炭火、茶盐酱醋及日用杂项' },
          { itemId: 'han_med', qty: 1, reason: '风寒请医抓药月均储备' },
          { itemId: 'han_rent', qty: 1, reason: '官舍修缮与同僚人情杂费' }
        ]
      },
      {
        id: 'han_magistrate', name: '百里县令 / 长吏', tag: '地方主官',
        incomeYearRmb: 52800, ancientIncome: '月粟 20 斛 + 钱 2,000',
        desc: '人民网史料载东汉百里长吏“一月之禄，得粟二十斛，钱二千”，需养家并自备马匹。',
        basis: {
          source: '人民网历史考据援引汉代俸制：百里长吏月禄得粟 20 斛（石）、钱 2,000，实行半钱半谷。',
          formula: '(20 石 × ¥110 + 2,000 钱 × ¥1.1) × 12 月 = ¥4,400/月 = ¥52,800/年。',
          note: '史称这些俸禄“只能养活两个人和一匹马”。'
        },
        monthPlan: [
          { itemId: 'han_meals', qty: 30, reason: '本人一日三餐饭菜（30天）' },
          { itemId: 'han_clothes', qty: 1, reason: '官服麻衣、鞋袜月均分摊' },
          { itemId: 'han_daily', qty: 1.5, reason: '柴米油盐、灯油草料等日用' },
          { itemId: 'han_med', qty: 1, reason: '伤寒抓药看医月均开销' },
          { itemId: 'han_rent', qty: 1, reason: '宅舍维护、人情往来与杂支' }
        ]
      },
      {
        id: 'han_clerk', name: '边塞斗食小吏', tag: '基层公务员',
        incomeYearRmb: 11880, ancientIncome: '月奉钱 900 钱',
        desc: '《居延汉简考释》载“斗食吏三人一月奉用钱二千七百”，人均月入九百五铢钱。',
        basis: {
          source: '《居延汉简考释》明确记录：斗食吏三人一月奉用钱 2,700，即每人月领 900 钱。',
          formula: '900 钱/月 × ¥1.1/钱 = ¥990/月 = ¥11,880/年。',
          note: '属于汉代最基层文书吏员，单身温饱，娶妻生娃立显拮据。'
        },
        monthPlan: [
          { itemId: 'han_meals', qty: 30, reason: '粗茶淡饭一日三餐（30天）' },
          { itemId: 'han_clothes', qty: 0.6, reason: '粗布衣裳、草鞋布袜月均分摊' },
          { itemId: 'han_daily', qty: 0.8, reason: '盐油薪炭及日用杂物' },
          { itemId: 'han_med', qty: 0.5, reason: '小病买草药月均预留' },
          { itemId: 'han_rent', qty: 0.5, reason: '简陋居所分摊与人情杂费' }
        ]
      },
      {
        id: 'han_worker', name: '河西雇工 / 短工', tag: '底层劳工',
        incomeYearRmb: 5808, ancientIncome: '日薪二斗粮（月约 4.4 石）',
        desc: '《居延简册》载百姓寇恩之子日薪二斗粮（约12斤），靠出卖劳力艰难维生。',
        basis: {
          source: '国家民委《居延简册》考据：寇恩儿子日工资二斗粮（今约 12 斤），按月出工 22 天计 4.4 石。',
          formula: '4.4 石/月 × ¥110/石 = ¥484/月 = ¥5,808/年。',
          note: '遇上生病停工或娶妻养娃极易负债。'
        },
        monthPlan: [
          { itemId: 'han_meals', qty: 30, reason: '最简粟米菜羹三餐（30天）' },
          { itemId: 'han_clothes', qty: 0.4, reason: '麻衣草鞋与粗布袜最低换新' },
          { itemId: 'han_daily', qty: 0.5, reason: '盐巴、薪柴与日用最低开销' },
          { itemId: 'han_med', qty: 0.4, reason: '劳累生病抓药月均支出' }
        ]
      }
    ],
    items: [
      {
        id: 'han_meals', name: '一日三餐饭菜（单人）', spec: '1 天（粟米干饭+菜羹豆酱）', category: '三餐', icon: '🥣',
        priceRmb: 11, ancientPrice: '10 钱',
        source: '汉代普通人日食米约二升（约 2 钱），加上菜蔬、豆豉、盐油与柴火摊销，一日三餐约 10 钱。',
        formula: '10 钱 × ¥1.1/钱 = ¥11/天（一月约 ¥330）。',
        note: '汉代以两餐为主、劳作者加餐，此处折合现代一日三餐成本。'
      },
      {
        id: 'han_clothes', name: '四季麻衣、草鞋与布袜', spec: '1 套 / 月均添置（含衣裤鞋袜）', category: '衣袜', icon: '🧦',
        priceRmb: 165, ancientPrice: '150 钱',
        source: '《居延汉简》载汉代麻布裤衫约百余钱、草鞋/麻履十余钱、布袜二十钱，合置一身寻常衣袜约 150 钱。',
        formula: '150 钱 × ¥1.1/钱 = ¥165。',
        note: '古代没有化纤弹力袜，百姓多穿布缝短袜或裹脚布配草鞋。'
      },
      {
        id: 'han_med', name: '请医问诊+汤药抓药', spec: '1 次（风寒发热/伤科）', category: '医药', icon: '🌿',
        priceRmb: 132, ancientPrice: '120 钱',
        source: '汉代医家诊病并配伍麻黄、桂枝、甘草等本草方剂，寻常看诊加三五剂草药约百余钱。',
        formula: '120 钱 × ¥1.1/钱 = ¥132/次。',
        note: '一场大病抓药动辄耗去底层雇工半月收入。'
      },
      {
        id: 'han_daily', name: '柴米油盐与日用杂项', spec: '1 个月（灯油/盐/陶器/剃理）', category: '日用', icon: '🪔',
        priceRmb: 165, ancientPrice: '150 钱',
        source: '据汉简日常用度记录，盐铁官营下食盐、灯油、薪炭、日用陶器杂支月均约 150 钱。',
        formula: '150 钱 × ¥1.1/钱 = ¥165/月。',
        note: '食盐与灯油是寻常家庭刚性支出。'
      },
      {
        id: 'han_rent', name: '居所赁租 / 修缮与人情', spec: '1 个月（普通坊舍与杂费）', category: '住行', icon: '🏠',
        priceRmb: 220, ancientPrice: '200 钱',
        source: '综合汉代城邑民居租赁、屋瓦修缮与乡里红白份子杂费，月均约 200 钱。',
        formula: '200 钱 × ¥1.1/钱 = ¥220/月。',
        note: '长安城内核心里坊租金远高于边郡县城。'
      },
      {
        id: 'han_rice', name: '关中常平粟米', spec: '1 石（约 30 公斤 / 60 斤）', category: '三餐', icon: '🌾',
        priceRmb: 110, ancientPrice: '100 钱',
        source: '《居延汉简》及《汉书·食货志》载汉代太平年间常平粟米每石约百钱。',
        formula: '100 钱 × ¥1.1/钱 = ¥110/石。',
        note: '灾荒年份可暴涨至数千钱一石。'
      },
      {
        id: 'han_horse', name: '乘马与轺车', spec: '1 套（官吏士人代步）', category: '社交大件', icon: '🐎',
        priceRmb: 8800, ancientPrice: '8,000 钱',
        source: '据《居延汉简》马匹交易记录，寻常乘马四五千钱，配轺车全套约八千钱。',
        formula: '8,000 钱 × ¥1.1/钱 = ¥8,800。',
        note: '马匹日常草料损耗才是长期大头。'
      }
    ]
  },
  {
    id: 'tang',
    shortName: '盛唐 · 开元',
    barLabel: '盛唐',
    period: '约公元 725–740 年',
    title: '盛唐长安西市：斗米十钱的黄金时代',
    subtitle: '开元盛世物阜民丰，《旧唐书》载东都米斗仅十钱。此时一贯铜钱（折一两银）的购买力高达今日两千余元。',
    image: tangImage,
    particleStyle: 'lantern',
    rmbPerUnit: 2065,
    unitLabel: '贯 / 两',
    unitNote: '1两银 ≈ 1贯 = 1000文铜钱',
    basis: {
      source: '《旧唐书·玄宗纪》载开元十三年“东都米斗十钱”；《通典》卷七载“两京米斗不至二十文，面三十二文，绢一匹二百一十文”。',
      formula: '唐代 1 石（10 斗）约合今 59 公斤（118 斤）。按开元米价 10 文/斗算，1 贯（1000 文）买 10 石 = 1,180 斤大米 × ¥1.75/斤 ≈ ¥2,065。',
      note: '贞观年间米斗 5 文时购买力高达 ¥4,130；唐代民间日常以铜钱与绢帛为主。'
    },
    housePriceRmb: 309750,
    family: {
      wifeMonthlyRmb: 760,
      wifeAncient: '约 368 文/月',
      dowryRmb: 16520,
      dowryAncient: '聘财喜宴约 8 贯',
      wifeBasis: {
        source: '按盛唐长安物价，娶妻后新增配偶三餐、生绢/布衣鞋袜、黛粉首饰及医疗储备。',
        formula: '三餐 ¥495/月 + 衣裙布袜鞋履 ¥145/月 + 医疗与脂粉杂支 ¥120/月 ≈ ¥760/月（聘财喜宴约 8 贯 ≈ ¥16,520）。',
        note: '唐代士族豪门尚重财婚，聘财动辄数十上百贯，普通长安市民约数贯至十贯。'
      },
      childMonthlyRmb: 520,
      childAncient: '约 252 文/月/娃',
      childBasis: {
        source: '盛唐养育一孩涵盖每日口粮点心、四季童衣布鞋袜子、请医抓药及私塾蒙学束脩。',
        formula: '口粮 ¥280/月 + 童衣鞋袜 ¥100/月 + 医药与蒙学纸笔 ¥140/月 ≈ ¥520/月/娃。',
        note: '唐代雕版印刷初兴，纸笔书籍仍属较高教育投入。'
      }
    },
    roles: [
      {
        id: 'tang_sima', name: '地方司马（如白居易）', tag: '外官厚俸',
        incomeYearRmb: 1239000, ancientIncome: '月领 5 万文（年 600 贯）',
        desc: '白居易任江州司马时月领五六万文，诗酒花茶、养家置业毫无压力。',
        basis: {
          source: '据《全唐诗》白居易自曝俸禄诗及陈寅恪先生考证，白居易任江州司马按规定月领五万文。',
          formula: '50 贯/月 × 12 月 × ¥2,065/贯 = ¥1,239,000/年（月均 ¥103,250）。',
          note: '唐代中后期外官俸料远超京官，另有职田与公廨补贴。'
        },
        monthPlan: [
          { itemId: 'tang_meals', qty: 30, reason: '本人精致三餐（30天）' },
          { itemId: 'tang_clothes', qty: 3, reason: '官服圆领袍、丝袜乌皮靴与便服' },
          { itemId: 'tang_daily', qty: 3, reason: '茶饼、香烛、灯油炭火与日用' },
          { itemId: 'tang_med', qty: 1, reason: '名医诊脉与中药调理' },
          { itemId: 'tang_rent', qty: 2, reason: '宅院养护、人情礼金与仆从月钱' },
          { itemId: 'tang_wine', qty: 3, reason: '曲江/江州诗酒宴客' }
        ]
      },
      {
        id: 'tang_rank1', name: '正一品京官', tag: '朝廷重臣',
        incomeYearRmb: 144550, ancientIncome: '年禄米 700 石（正禄基准）',
        desc: '《新唐书》载唐初正一品年禄七百石，另有月俸料钱与朝廷赏赐。',
        basis: {
          source: '《新唐书·百官志》载公元 618 年正一品年薪为禄米七百石。',
          formula: '700 石 × 100 文/石 = 70 贯 × ¥2,065 = ¥144,550/年（月均 ¥12,046）。',
          note: '此处仅计基础正禄米，未含月俸料钱及公廨田收益。'
        },
        monthPlan: [
          { itemId: 'tang_meals', qty: 30, reason: '京城府邸三餐膳食（30天）' },
          { itemId: 'tang_clothes', qty: 2, reason: '四季绫罗衣裳、靴履与布袜' },
          { itemId: 'tang_daily', qty: 2, reason: '炭火灯油、茶盐酱醋及日用品' },
          { itemId: 'tang_med', qty: 1, reason: '请郎中看诊抓药月均支出' },
          { itemId: 'tang_rent', qty: 1.5, reason: '坊宅维护与同僚人情往来' },
          { itemId: 'tang_wine', qty: 1, reason: '长安同僚小酌' }
        ]
      },
      {
        id: 'tang_rank9', name: '从九品基层官吏', tag: '芝麻京官',
        incomeYearRmb: 10325, ancientIncome: '年禄米 50 石',
        desc: '最低品级文官，靠正禄在长安养家租房颇为拮据，极怕家里人生病。',
        basis: {
          source: '《新唐书》及人民网考据：从九品在任官员年禄米 50 石。',
          formula: '50 石 × 100 文/石 = 5 贯 × ¥2,065 = ¥10,325/年（月均 ¥860）。',
          note: '白居易初入长安也曾感叹“长安居，大不易”。'
        },
        monthPlan: [
          { itemId: 'tang_meals', qty: 30, reason: '节俭一日三餐饭菜（30天）' },
          { itemId: 'tang_clothes', qty: 0.6, reason: '四季布衣、鞋袜月均添置' },
          { itemId: 'tang_daily', qty: 0.8, reason: '柴米油盐与日常杂费' },
          { itemId: 'tang_med', qty: 0.4, reason: '偶发小病抓药月均分摊' },
          { itemId: 'tang_rent', qty: 0.6, reason: '长安外坊赁屋与杂支' }
        ]
      },
      {
        id: 'tang_farmer', name: '关中自耕农男丁', tag: '底层百姓',
        incomeYearRmb: 2478, ancientIncome: '扣租后年净余约 12 石米',
        desc: '岁纳田租二石粟，丰年仅够自家糊口，最怕灾荒与生病抓药。',
        basis: {
          source: '据唐代租庸调制考据，成年男丁岁纳田租 2 石粟（1.2 石米），反推全家年净余约 12 石米。',
          formula: '12 石 × 100 文/石 = 1.2 贯 × ¥2,065 = ¥2,478/年（月均 ¥206.5）。',
          note: '古代农民多数粮食自产自食，现金极度匮乏。'
        },
        monthPlan: [
          { itemId: 'tang_meals', qty: 18, reason: '粗粮野菜三餐折算（自产抵部分）' },
          { itemId: 'tang_clothes', qty: 0.3, reason: '粗麻衣裤、草鞋布袜最低支出' },
          { itemId: 'tang_daily', qty: 0.3, reason: '食盐、农具修补与最低日用' },
          { itemId: 'tang_med', qty: 0.2, reason: '生病抓草药月均预留' }
        ]
      }
    ],
    items: [
      {
        id: 'tang_meals', name: '长安一日三餐饭菜', spec: '1 天（胡饼汤饼+米饭时蔬）', category: '三餐', icon: '🫓',
        priceRmb: 16.5, ancientPrice: '8 文',
        source: '开元米斗 10 文、面 32 文，长安市民一日买胡饼、蒸饭与菜蔬肉丝约花 8 文铜钱。',
        formula: '8 文 ÷ 1000 × ¥2,065 = ¥16.5/天（一月约 ¥495）。',
        note: '盛唐粮价极低，西市买两个热胡饼仅需两三文。'
      },
      {
        id: 'tang_clothes', name: '唐风布衣、鞋履与布袜', spec: '1 套（圆领衫裤+麻鞋布袜）', category: '衣袜', icon: '🧦',
        priceRmb: 248, ancientPrice: '120 文',
        source: '《通典》载生绢一匹 210 文，普通麻布衫裤加布鞋、毡袜/布袜全套约 120 文。',
        formula: '120 文 ÷ 1000 × ¥2,065 = ¥247.8，取整 ¥248。',
        note: '唐代达官显贵穿锦袜皮靴，平民则穿缝制布袜与麻鞋。'
      },
      {
        id: 'tang_med', name: '药铺抓药+郎中诊金', spec: '1 次（常规汤药三剂+诊脉）', category: '医药', icon: '🩺',
        priceRmb: 165, ancientPrice: '80 文',
        source: '唐代东西市皆有药行，寻常郎中出诊脉礼加三剂汤药多在七八十文至百文。',
        formula: '80 文 ÷ 1000 × ¥2,065 = ¥165/次。',
        note: '西域胡商贩来的名贵药材则动辄数贯。'
      },
      {
        id: 'tang_daily', name: '柴炭灯油与日用百货', spec: '1 个月（木炭/盐茶/皂角/杂项）', category: '日用', icon: '🕯️',
        priceRmb: 207, ancientPrice: '100 文',
        source: '综合长安市民每月薪炭、灯油、茶盐酱醋、皂角洗澡及日用陶器杂项约百文。',
        formula: '100 文 ÷ 1000 × ¥2,065 = ¥206.5，取整 ¥207/月。',
        note: '冬季长安取暖木炭开销明显高于夏季。'
      },
      {
        id: 'tang_rent', name: '长安坊市房租与人情', spec: '1 个月（外坊租赁+日常礼金）', category: '住行', icon: '🏠',
        priceRmb: 413, ancientPrice: '200 文',
        source: '唐代长安外坊寻常客舍/民房月租约百余至二百文，含基本人情往来。',
        formula: '200 文 ÷ 1000 × ¥2,065 = ¥413/月。',
        note: '靠近东西市繁华坊里的租金可达数贯一月。'
      },
      {
        id: 'tang_silk', name: '官标生绢', spec: '1 匹（约 4 丈）', category: '衣袜', icon: '👘',
        priceRmb: 434, ancientPrice: '210 文',
        source: '《通典》卷七载：“绢一匹二百一十文”；《新唐书》载天宝五载“绢一匹钱二百”。',
        formula: '210 文 ÷ 1000 × ¥2,065 = ¥434。',
        note: '既是高级衣料，也是唐代通行硬通货。'
      },
      {
        id: 'tang_wine', name: '长安西市佳酿', spec: '1 斗（约 6 升）', category: '社交大件', icon: '🍶',
        priceRmb: 620, ancientPrice: '300 文',
        source: '据《新唐书》及唐代酒政考据，盛唐长安市酒常价每斗约二三百文。',
        formula: '300 文 ÷ 1000 × ¥2,065 = ¥620。',
        note: '三五诗友聚饮一斗，颇具大唐风流。'
      },
      {
        id: 'tang_house', name: '长安外坊小宅', spec: '1 处（普通民宅）', category: '社交大件', icon: '🏯',
        priceRmb: 309750, ancientPrice: '150 贯',
        source: '盛唐长安外坊普通民宅常见交易价在百余至二百贯区间。',
        formula: '150 贯 × ¥2,065/贯 = ¥309,750。',
        note: '核心权贵坊里豪宅则动辄数千贯。'
      }
    ]
  },
  {
    id: 'song',
    shortName: '北宋 · 汴京',
    barLabel: '北宋',
    period: '约公元 1050–1110 年',
    title: '北宋汴京虹桥：夜市不夜城与天价房',
    subtitle: '汴京外卖、点心与夜市小吃发达至极，一份炒肺仅 20 文；但首都开封寸土寸金，连宰相都感叹“虽宰执亦是赁屋”。',
    image: songImage,
    particleStyle: 'willow',
    rmbPerUnit: 700,
    unitLabel: '贯 / 两',
    unitNote: '1贯铜钱 ≈ 1两银（约1000文）',
    basis: {
      source: '王磊《古代人的日常生活》与澎湃新闻考据：宋仁宗时期米价约 650 文/石，宋代 1 石合今 118.4 市斤。',
      formula: '1 石米按现代散装米价折合 ¥450，对应 650 文，得出 1 文 ≈ ¥0.7，1 贯 ≈ ¥700。',
      note: '学术界另有“金米折中法”定 1 贯 ≈ ¥300，此处取米价基准 ¥700。'
    },
    housePriceRmb: 6580000,
    family: {
      wifeMonthlyRmb: 1120,
      wifeAncient: '约 1.6 贯/月',
      dowryRmb: 21000,
      dowryAncient: '汴京婚嫁聘礼喜宴约 30 贯',
      wifeBasis: {
        source: '宋代东京“论财婚嫁”风气盛行，日常养妻需计入汴京高物价下的三餐、衣裙鞋袜、胭脂及医疗。',
        formula: '三餐 ¥840/月 + 衣裙鞋袜 ¥180/月 + 医疗与日用 ¥100/月 ≈ ¥1,120/月（婚嫁喜宴约 30 贯 ≈ ¥21,000）。',
        note: '苏辙曾为嫁女儿把许昌房子都卖了，可见宋代婚嫁成本极高。'
      },
      childMonthlyRmb: 750,
      childAncient: '约 1.07 贯/月/娃',
      childBasis: {
        source: '北宋科举极盛，开封市民极其重视教育，养娃除吃穿鞋袜外，私塾束脩与雕版书本费开销显著。',
        formula: '饮食 ¥420/月 + 童衣鞋袜 ¥130/月 + 私塾束脩与医药 ¥200/月 ≈ ¥750/月/娃。',
        note: '“万般皆下品，惟有读书高”的鸡娃传统正盛行于宋代。'
      }
    },
    roles: [
      {
        id: 'song_pm', name: '北宋宰相', tag: '顶级高薪',
        incomeYearRmb: 2520000, ancientIncome: '月本俸 300 贯（年 3,600 贯）',
        desc: '《宋史·职官志》载宰相正俸月薪三百贯，外加职钱、茶汤钱与公使钱。',
        basis: {
          source: '《宋史·职官志》载宋代宰相正俸每月 300 贯铜钱，尚未计禄粟及赏赐。',
          formula: '300 贯/月 × 12 月 × ¥700/贯 = ¥2,520,000/年（月均 ¥210,000）。',
          note: '虽为历代最高官俸，面对开封 9400 贯住宅仍多选择租房。'
        },
        monthPlan: [
          { itemId: 'song_meals', qty: 30, reason: '相府精致三餐及茶点（30天）' },
          { itemId: 'song_clothes', qty: 4, reason: '官服罗衫、丝履袜子与四季换装' },
          { itemId: 'song_daily', qty: 5, reason: '炭火石煤、名茶香料与全府日用' },
          { itemId: 'song_med', qty: 2, reason: '太医/名医问诊与官药局配药' },
          { itemId: 'song_rent', qty: 6, reason: '京城大宅租赁与家仆俸钱' },
          { itemId: 'song_banquet', qty: 4, reason: '樊楼酒馆宴请同僚（4桌）' }
        ]
      },
      {
        id: 'song_chef', name: '汴京酒楼点心厨娘', tag: '城市技术岗',
        incomeYearRmb: 42000, ancientIncome: '月入 5 贯（年 60 贯）',
        desc: '北宋东京餐饮极盛，熟练厨娘月薪五贯，日常逛夜市、吃鱼买钗十分滋润。',
        basis: {
          source: '据宋代城市雇工及《梦华录》背景考据，汴京熟练厨娘/点心师傅月工钱约 5 贯。',
          formula: '5 贯/月 × 12 月 × ¥700/贯 = ¥42,000/年（月均 ¥3,500）。',
          note: '在开封不买房的情况下，日常衣食医疗均游刃有余。'
        },
        monthPlan: [
          { itemId: 'song_meals', qty: 30, reason: '汴京市井三餐+偶尔夜市加餐（30天）' },
          { itemId: 'song_clothes', qty: 1, reason: '褙子裙衫、绣鞋布袜月均添置' },
          { itemId: 'song_daily', qty: 1, reason: '石煤柴火、胰子胭脂与日用杂项' },
          { itemId: 'song_med', qty: 0.5, reason: '惠民药局看诊抓药月均储备' },
          { itemId: 'song_rent', qty: 1, reason: '城内厢房月租与人情往来' }
        ]
      },
      {
        id: 'song_worker', name: '进城打工青年农民', tag: '基层打工人',
        incomeYearRmb: 7560, ancientIncome: '月挣 900 文（年 10.8 贯）',
        desc: '洪迈《夷坚丙志》载青年农民外出务工月挣九百文，租房吃饭后几乎月光。',
        basis: {
          source: '宋代洪迈《夷坚丙志》明确记载，一名青年农民外出务工每月可得工钱 900 文。',
          formula: '0.9 贯/月 × 12 月 × ¥700/贯 = ¥7,560/年（月均 ¥630）。',
          note: '可见北宋繁华背后，底层打工者依然紧巴巴过日子。'
        },
        monthPlan: [
          { itemId: 'song_meals', qty: 24, reason: '极简三餐（部分靠雇主供饭）' },
          { itemId: 'song_clothes', qty: 0.4, reason: '粗布短褐、草鞋布袜最低支出' },
          { itemId: 'song_daily', qty: 0.4, reason: '盐油杂项与基本日用' },
          { itemId: 'song_med', qty: 0.3, reason: '官办药局抓药月均预留' },
          { itemId: 'song_rent', qty: 0.3, reason: '城郊合租通铺月租' }
        ]
      }
    ],
    items: [
      {
        id: 'song_meals', name: '汴京一日三餐饭菜', spec: '1 天（早点炊饼+午晚米饭鲜鱼菜）', category: '三餐', icon: '🍲',
        priceRmb: 28, ancientPrice: '40 文',
        source: '《东京梦华录》载夜市“炒肺”仅 20 文，鲜鱼约 15 文/斤，市民一日三餐约 40 文。',
        formula: '40 文 × ¥0.7/文 = ¥28/天（一月约 ¥840）。',
        note: '北宋东京外食文化发达，许多市民家中甚至不开火。'
      },
      {
        id: 'song_clothes', name: '宋式衣衫、布鞋与袜子', spec: '1 套（褙子/直裰+布鞋棉袜）', category: '衣袜', icon: '🧦',
        priceRmb: 210, ancientPrice: '300 文',
        source: '据《梦粱录》及宋代市井成衣铺记载，寻常百姓置办一身布衫裤、一双布鞋与两双布袜约 300 文。',
        formula: '300 文 × ¥0.7/文 = ¥210。',
        note: '汴京已有专门售卖成衣、靴袜的街市铺面。'
      },
      {
        id: 'song_med', name: '看郎中+惠民和剂局抓药', spec: '1 次（诊金+成药/汤剂）', category: '医药', icon: '💊',
        priceRmb: 140, ancientPrice: '200 文',
        source: '北宋设官办“太平惠民和剂局”平价售药，寻常诊金加几剂汤药约 200 文。',
        formula: '200 文 × ¥0.7/文 = ¥140/次。',
        note: '宋代官办药局堪称古代平价医保雏形。'
      },
      {
        id: 'song_daily', name: '石煤灯油与日用百货', spec: '1 个月（煤炭/盐茶/肥皂/理发）', category: '日用', icon: '🧴',
        priceRmb: 280, ancientPrice: '400 文',
        source: '汴京已普及“石炭”（煤炭）做饭取暖，加茶盐酱醋、胰子肥皂月均约 400 文。',
        formula: '400 文 × ¥0.7/文 = ¥280/月。',
        note: '“柴米油盐酱醋茶”开门七件事自宋代定型。'
      },
      {
        id: 'song_rent', name: '开封普通厢房月租与杂费', spec: '1 个月（民居租赁+人情份子）', category: '住行', icon: '🏘️',
        priceRmb: 700, ancientPrice: '1 贯',
        source: '北宋开封房源紧俏，普通单间厢房月租约一贯钱。',
        formula: '1 贯 × ¥700/贯 = ¥700/月。',
        note: '连苏轼一家在开封也只能租房度日。'
      },
      {
        id: 'song_banquet', name: '小饭馆三人酒菜', spec: '1 桌（好酒三四瓶+菜随便上）', category: '社交大件', icon: '🥂',
        priceRmb: 700, ancientPrice: '1 贯（1两银）',
        source: '《水浒传》载陆谦、杨林在饭馆请客，拿出一两银子点三四瓶好酒、菜随便上。',
        formula: '1 贯 × ¥700/贯 = ¥700。',
        note: '三五好友聚餐痛快吃喝一顿。'
      },
      {
        id: 'song_hairpin', name: '东京精致银发簪', spec: '1 支', category: '衣袜', icon: '🪮',
        priceRmb: 1400, ancientPrice: '2 贯',
        source: '据宋代市井首饰物价考据，汴京精致银钗/发簪约 2 贯。',
        formula: '2 贯 × ¥700/贯 = ¥1,400。',
        note: '轻奢首饰消费代表。'
      },
      {
        id: 'song_house', name: '开封府普通住宅', spec: '1 套（京城民宅）', category: '社交大件', icon: '🏯',
        priceRmb: 6580000, ancientPrice: '9,400 贯',
        source: '史料载宋徽宗时期开封一栋普通住宅卖 9,400 贯；朱熹叹“虽宰执亦是赁屋”。',
        formula: '9,400 贯 × ¥700/贯 = ¥6,580,000。',
        note: '古代第一高房价之都。'
      }
    ]
  },
  {
    id: 'ming',
    shortName: '明朝 · 万历',
    barLabel: '明万历',
    period: '约公元 1573–1620 年',
    title: '明代万历江南：白银帝国与市井账本',
    subtitle: '一条鞭法后白银通行天下，《宛署杂记》与《金瓶梅》细录每分每厘开销；但七品知县年正俸仅 45 两，堪称薄俸之最。',
    image: mingImage,
    particleStyle: 'gold',
    rmbPerUnit: 660,
    unitLabel: '两白银',
    unitNote: '1两 = 10钱 = 100分 = 1000厘',
    basis: {
      source: '《明史·食货二》载万历年间一两银可买一般大米二石；明代 1 石合今 188.8 市斤。',
      formula: '1 两买 2 石 = 377.6 斤大米 × ¥1.75/斤 = ¥660.8，取整 ¥660。',
      note: '光明日报《金瓶梅》经济账按市井综合口径亦有 ¥200/两的估算。'
    },
    housePriceRmb: 330000,
    family: {
      wifeMonthlyRmb: 860,
      wifeAncient: '约 1.3 两/月',
      dowryRmb: 19800,
      dowryAncient: '聘礼喜酒约 30 两白银',
      wifeBasis: {
        source: '参考《金瓶梅》及江南婚俗，普通人家娶妻聘礼加酒席约二三十两，婚后新增配偶三餐、棉布衣袜与看病费用。',
        formula: '三餐 ¥600/月 + 衣裙棉袜绣鞋 ¥150/月 + 医药脂粉 ¥110/月 ≈ ¥860/月（聘礼喜酒约 30 两 ≈ ¥19,800）。',
        note: '明代棉花普及，普通家庭女眷常自织布做衣袜省钱。'
      },
      childMonthlyRmb: 560,
      childAncient: '约 0.85 两/月/娃',
      childBasis: {
        source: '晚明江南文风极盛，养育一孩需计入饮食、童衣鞋袜、看病抓药及私塾束脩（拜师礼与年节礼）。',
        formula: '饮食 ¥300/月 + 童衣布鞋袜子 ¥110/月 + 私塾束脩与医药 ¥150/月 ≈ ¥560/月/娃。',
        note: '考科举买八股文选集、笔墨纸砚是明代家庭重要开销。'
      }
    },
    roles: [
      {
        id: 'ming_merchant', name: '清河县富商（西门庆级）', tag: '商业豪绅',
        incomeYearRmb: 792000, ancientIncome: '年净利约 1,200 两',
        desc: '坐拥生药铺、绸缎庄与典当放贷，晚明江南运河商镇里的顶级富户。',
        basis: {
          source: '参考《金瓶梅》清河县豪商西门庆置宅、设宴及商铺经营规模估算年净利约 1,200 两。',
          formula: '1,200 两 × ¥660/两 = ¥792,000/年（月均 ¥66,000）。',
          note: '地方大商年入千两已是豪门。'
        },
        monthPlan: [
          { itemId: 'ming_meals', qty: 30, reason: '大宅院日常酒肉三餐（30天）' },
          { itemId: 'ming_clothes', qty: 4, reason: '绸缎道袍、云头履与细布袜置办' },
          { itemId: 'ming_daily', qty: 4, reason: '府邸炭火、脂粉香茶及日常采购' },
          { itemId: 'ming_med', qty: 2, reason: '请名医看诊与滋补膏方抓药' },
          { itemId: 'ming_rent', qty: 3, reason: '宅院修缮、轿夫赏钱与官场人情' },
          { itemId: 'ming_banquet', qty: 3, reason: '花园卷棚设宴请客（3桌）' }
        ]
      },
      {
        id: 'ming_magistrate', name: '明代七品知县', tag: '薄俸清官',
        incomeYearRmb: 29700, ancientIncome: '年正俸 45 两白银',
        desc: '《明史》载知县正俸仅 45 两，还要自掏腰包雇师爷、养家眷，清官极易入不敷出。',
        basis: {
          source: '《明史》载七品知县名义 90 石，折色后正当俸禄约 45 两白银。',
          formula: '45 两 × ¥660/两 = ¥29,700/年（月均 ¥2,475）。',
          note: '明朝“薄俸制”逼出海瑞式清贫或火耗陋规。'
        },
        monthPlan: [
          { itemId: 'ming_meals', qty: 30, reason: '知县清淡一日三餐（30天）' },
          { itemId: 'ming_clothes', qty: 1, reason: '补服青衣、官靴棉袜月均分摊' },
          { itemId: 'ming_daily', qty: 1.2, reason: '衙署日用油盐炭火与笔墨纸砚' },
          { itemId: 'ming_med', qty: 0.8, reason: '看病抓药月均支出' },
          { itemId: 'ming_rent', qty: 1.2, reason: '自雇幕僚补贴与同僚人情杂费' }
        ]
      },
      {
        id: 'ming_artisan', name: '江南城镇手工业匠人', tag: '市井手艺人',
        incomeYearRmb: 11880, ancientIncome: '月入 1.5 两（年 18 两）',
        desc: '在苏州松江织坊或木作谋生，丰年够养家，遇灾荒粮价暴涨即陷困境。',
        basis: {
          source: '据明中后期江南匠人日薪 3–5 分银推算，熟练工匠月入约 1.5 两白银。',
          formula: '1.5 两/月 × 12 月 × ¥660/两 = ¥11,880/年（月均 ¥990）。',
          note: '万历十六年大荒米价涨至一两六钱一石。'
        },
        monthPlan: [
          { itemId: 'ming_meals', qty: 30, reason: '工匠日常三餐饭菜（30天）' },
          { itemId: 'ming_clothes', qty: 0.5, reason: '松江棉布衣裤、布鞋棉袜分摊' },
          { itemId: 'ming_daily', qty: 0.6, reason: '柴米油盐及日常杂用' },
          { itemId: 'ming_med', qty: 0.4, reason: '伤风劳损抓药月均储备' },
          { itemId: 'ming_rent', qty: 0.5, reason: '城镇简房月租与日常杂支' }
        ]
      }
    ],
    items: [
      {
        id: 'ming_meals', name: '晚明一日三餐饭菜', spec: '1 天（米饭时蔬+少量猪肉豆腐）', category: '三餐', icon: '🍚',
        priceRmb: 20, ancientPrice: '0.03 两（三分银）',
        source: '《宛署杂记》载猪肉 0.02 两/斤、大米 0.5 两/石，寻常人家单人一日三餐约三分银。',
        formula: '0.03 两 × ¥660/两 = ¥19.8，取整 ¥20/天（一月约 ¥600）。',
        note: '三分碎银足够一日吃得有滋有味。'
      },
      {
        id: 'ming_clothes', name: '棉布衣裳、布鞋与棉袜', spec: '1 套（松江棉布衫裤+千层底鞋袜）', category: '衣袜', icon: '🧦',
        priceRmb: 198, ancientPrice: '0.3 两（三钱银）',
        source: '明代江南松江棉布兴盛，一身寻常棉布衣裤配布鞋及两双棉布袜子约三钱银。',
        formula: '0.3 两 × ¥660/两 = ¥198。',
        note: '明代起棉花全面取代麻葛，棉布衣袜成为百姓标配。'
      },
      {
        id: 'ming_med', name: '郎中诊脉+生药铺抓药', spec: '1 次（诊金+三副中药）', category: '医药', icon: '🌿',
        priceRmb: 198, ancientPrice: '0.3 两（三钱银）',
        source: '《金瓶梅》等史料记载，请医生诊脉礼银一二钱，加抓三剂中药共约三钱银。',
        formula: '0.3 两 × ¥660/两 = ¥198/次。',
        note: '请名医或用人参鹿茸动辄数两白银。'
      },
      {
        id: 'ming_daily', name: '柴米油盐与日用杂项', spec: '1 个月（灯油/盐酱/炭火/剃头）', category: '日用', icon: '🪔',
        priceRmb: 264, ancientPrice: '0.4 两（四钱银）',
        source: '综合晚明市井家庭每月盐酱茶醋、灯油薪炭、剃头澡堂及杂货约四钱银。',
        formula: '0.4 两 × ¥660/两 = ¥264/月。',
        note: '《金瓶梅》中连剃头、磨镜皆以几分碎银计。'
      },
      {
        id: 'ming_rent', name: '房租修缮与人情杂支', spec: '1 个月（普通民房租赁+礼金）', category: '住行', icon: '🏠',
        priceRmb: 330, ancientPrice: '0.5 两（五钱银）',
        source: '明代江南城镇普通民房月租及红白份子月均分摊约五钱银。',
        formula: '0.5 两 × ¥660/两 = ¥330/月。',
        note: '亲友婚丧份子钱在市井社交中必不可少。'
      },
      {
        id: 'ming_pork', name: '市井猪肉', spec: '1 斤（约 600 克）', category: '三餐', icon: '🥓',
        priceRmb: 13.2, ancientPrice: '0.02 两（二分银）',
        source: '明沈榜《宛署杂记》记录：“猪肉每斤白银 0.02 两”。',
        formula: '0.02 两 × ¥660/两 = ¥13.2。',
        note: '明代一斤合今 600 克。'
      },
      {
        id: 'ming_banquet', name: '西门庆家花园酒席', spec: '1 桌（烧鸭+两鸡+金华酒+凉糕）', category: '社交大件', icon: '🍽️',
        priceRmb: 660, ancientPrice: '1 两白银',
        source: '《金瓶梅》第五十二回：潘金莲与李瓶儿共凑一两银子办一桌丰盛花园酒席。',
        formula: '1 两 × ¥660/两 = ¥660。',
        note: '可见明朝一两银子含金量极高。'
      },
      {
        id: 'ming_fur', name: '顶级貂鼠皮袄', spec: '1 件（豪门奢侈冬衣）', category: '衣袜', icon: '🧥',
        priceRmb: 39600, ancientPrice: '60 两白银',
        source: '《金瓶梅》载李瓶儿貂鼠皮袄值白银 60 两，远超知县一年正俸。',
        formula: '60 两 × ¥660/两 = ¥39,600。',
        note: '古代顶奢高定代表。'
      }
    ]
  },
  {
    id: 'qing',
    shortName: '清代 · 乾隆',
    barLabel: '清乾隆',
    period: '约公元 1736–1840 年',
    title: '清代乾隆前门：白银贬值与养廉银时代',
    subtitle: '全球七成白银涌入换取丝瓷茶，银价跌至明朝不足三分之一；知县全靠十倍以上的养廉银撑起门面。',
    image: qingImage,
    particleStyle: 'autumn',
    rmbPerUnit: 200,
    unitLabel: '两白银',
    unitNote: '1两 ≈ 1000–1600文（1两=10钱=100分）',
    basis: {
      source: '鸦片战争前每年世界银产量 70% 以上流入中国，导致清中晚期白银购买力大幅贬值至明朝不足三分之一。',
      formula: '综合粮价与底层月薪考据，清中晚期 1 两白银约合今日人民币 ¥150–¥220，取中值 ¥200/两。',
      note: '道光二十年后因白银外流，一两银换铜钱飙升至一千六七百文。'
    },
    housePriceRmb: 300000,
    family: {
      wifeMonthlyRmb: 380,
      wifeAncient: '约 1.9 两/月',
      dowryRmb: 8000,
      dowryAncient: '寻常婚嫁彩礼酒席约 40 两',
      wifeBasis: {
        source: '对照《红楼梦》刘姥姥五口之家全年 22 两总生活费，城镇养妻计入三餐、袄裙布鞋袜及医药约 1.9 两/月。',
        formula: '三餐 ¥240/月 + 衣裙鞋袜 ¥80/月 + 医疗与脂粉 ¥60/月 ≈ ¥380/月（彩礼喜酒约 40 两 ≈ ¥8,000）。',
        note: '清代底层小工月入仅 1.2 两，攒彩礼娶妻往往需要全家凑钱。'
      },
      childMonthlyRmb: 260,
      childAncient: '约 1.3 两/月/娃',
      childBasis: {
        source: '清代城镇养娃计入饮食、棉袄虎头鞋布袜、小儿抓药及私塾束脩银（常年约二三两银）。',
        formula: '饮食 ¥130/月 + 童衣鞋袜 ¥60/月 + 私塾与医药 ¥70/月 ≈ ¥260/月/娃。',
        note: '清代乡间义学与私塾普及度较高，但科考之路依旧漫长。'
      }
    },
    roles: [
      {
        id: 'qing_governor', name: '一品封疆总督', tag: '封疆大吏',
        incomeYearRmb: 3036000, ancientIncome: '正俸 180 两 + 养廉银 15,000 两',
        desc: '《大清会典》载总督养廉银一万三千至两万两，需自行供养庞大幕府师爷。',
        basis: {
          source: '《大清会典》卷十八载一品正俸 180 两，乾隆朝总督养廉银 13,000–20,000 两（取 15,000 两）。',
          formula: '15,180 两 × ¥200/两 = ¥3,036,000/年（月均 ¥253,000）。',
          note: '养廉银占清代官员固定收入近七成。'
        },
        monthPlan: [
          { itemId: 'qing_meals', qty: 30, reason: '督署家眷日常精美三餐（30天）' },
          { itemId: 'qing_clothes', qty: 6, reason: '朝服马褂、缎靴丝袜四季置办' },
          { itemId: 'qing_daily', qty: 10, reason: '衙署炭火灯油、茶点及日常开销' },
          { itemId: 'qing_med', qty: 3, reason: '名医诊治与同仁堂丸散滋补' },
          { itemId: 'qing_rent', qty: 15, reason: '幕府师爷薪俸、马匹与京城冰敬炭敬' },
          { itemId: 'qing_crab_feast', qty: 2, reason: '招待钦差同僚顶级宴席（2桌）' }
        ]
      },
      {
        id: 'qing_magistrate', name: '七品知县（含养廉银）', tag: '百里侯',
        incomeYearRmb: 209000, ancientIncome: '正俸 45 两 + 养廉银 1,000 两',
        desc: '单靠 45 两正俸连六天家用都不够，靠 1000 两养廉银方成体面中高产。',
        basis: {
          source: '《大清会典》载七品知县正俸 45 两，雍乾朝养廉银 600–2,000 两（取 1,000 两）。',
          formula: '1,045 两 × ¥200/两 = ¥209,000/年（月均 ¥17,417）。',
          note: '《大清会典》叹知县“一家一日粗食安饱兼喂马匹，须银五六钱”。'
        },
        monthPlan: [
          { itemId: 'qing_daily_yamen', qty: 30, reason: '知县一家三餐粗食兼喂马（30天）' },
          { itemId: 'qing_clothes', qty: 2, reason: '长袍马褂、皂靴棉袜月均置办' },
          { itemId: 'qing_daily', qty: 3, reason: '衙署日用百货、炭火笔墨杂费' },
          { itemId: 'qing_med', qty: 1, reason: '看病同仁堂抓药月均支出' },
          { itemId: 'qing_rent', qty: 4, reason: '聘请师爷幕僚与官场人情往来' }
        ]
      },
      {
        id: 'qing_maid', name: '京城大户得力丫鬟', tag: '豪门服务业',
        incomeYearRmb: 4800, ancientIncome: '月钱 2 两（包吃住）',
        desc: '类似《红楼梦》大丫鬟，月钱二两且府里包吃住，攒钱速度超过乡下小户。',
        basis: {
          source: '据清代京城雇佣考据及《红楼梦》设定，大户得力丫鬟月钱约 2 两白银。',
          formula: '2 两/月 × 12 月 × ¥200/两 = ¥4,800/年（月均 ¥400，不含包吃住福利）。',
          note: '年薪 24 两已超过刘姥姥五口之家全年生活费 22 两。'
        },
        monthPlan: [
          { itemId: 'qing_meals', qty: 6, reason: '府里包三餐，偶出府外食加餐（6天）' },
          { itemId: 'qing_clothes', qty: 0.6, reason: '自添绣鞋、布袜与贴身小衣' },
          { itemId: 'qing_daily', qty: 0.5, reason: '脂粉头油、针线及贴身日用' },
          { itemId: 'qing_med', qty: 0.3, reason: '自备常用药膏丸散月均分摊' }
        ]
      },
      {
        id: 'qing_laborer', name: '县城小工 / 杂役', tag: '底层劳工',
        incomeYearRmb: 2880, ancientIncome: '月钱 1.2 两（年 14.4 两）',
        desc: '县城小工月钱八钱至一两四钱，单人养活五口之家必然入不敷出。',
        basis: {
          source: '据清代底层工资考据，县城小工月钱 0.8–1.4 两（取 1.2 两）。',
          formula: '1.2 两/月 × 12 月 × ¥200/两 = ¥2,880/年（月均 ¥240）。',
          note: '对比刘姥姥家五口人年开销 22 两，全家必须共同劳作。'
        },
        monthPlan: [
          { itemId: 'qing_meals', qty: 30, reason: '小馆简餐/粗粮三餐（30天）' },
          { itemId: 'qing_clothes', qty: 0.4, reason: '粗布短衫、布鞋袜子最低换新' },
          { itemId: 'qing_daily', qty: 0.5, reason: '盐油柴火及最低日用' },
          { itemId: 'qing_med', qty: 0.3, reason: '头疼脑热抓药月均支出' },
          { itemId: 'qing_rent', qty: 0.4, reason: '简陋土屋租住与杂费' }
        ]
      }
    ],
    items: [
      {
        id: 'qing_meals', name: '市井一日三餐饭菜', spec: '1 天（粗粮馒头+荤素小炒汤饭）', category: '三餐', icon: '🍜',
        priceRmb: 8, ancientPrice: '0.04 两（四分银）',
        source: '《儒林外史》载牛玉圃吃一顿猪头肉+青菜豆干+大碗汤饭仅花一分七厘，一日三餐约四分银子。',
        formula: '0.04 两 × ¥200/两 = ¥8/天（一月约 ¥240）。',
        note: '清代底层小馆饮食价格极低，但普通人收入同样微薄。'
      },
      {
        id: 'qing_clothes', name: '清式棉衣、布鞋与棉袜', spec: '1 套（大褂/短衫+布鞋+白布袜）', category: '衣袜', icon: '🧦',
        priceRmb: 120, ancientPrice: '0.6 两（六钱银）',
        source: '清代京城前门大栅栏成衣鞋袜铺林立，一身寻常大布衫裤加千层底布鞋与两双白布袜约六钱银。',
        formula: '0.6 两 × ¥200/两 = ¥120。',
        note: '内联升、瑞蚨祥等老字号鞋帽绸缎铺均始创于清代前门。'
      },
      {
        id: 'qing_med', name: '同仁堂抓药+大夫脉礼', spec: '1 次（诊金+中药三剂）', category: '医药', icon: '🩺',
        priceRmb: 100, ancientPrice: '0.5 两（五钱银）',
        source: '清代京城请大夫诊脉礼银多为二三钱，在同仁堂等药铺抓三剂中药约二三钱，合计半两银。',
        formula: '0.5 两 × ¥200/两 = ¥100/次。',
        note: '小工看一次病几乎花掉半个月薪水。'
      },
      {
        id: 'qing_daily', name: '柴炭灯油与日用杂项', spec: '1 个月（煤球/盐茶/剃头/杂货）', category: '日用', icon: '🕯️',
        priceRmb: 120, ancientPrice: '0.6 两（六钱银）',
        source: '综合清代城镇家庭每月煤球薪柴、茶盐酱醋、灯油剃头及日用杂货约六钱银。',
        formula: '0.6 两 × ¥200/两 = ¥120/月。',
        note: '清代男子须定期剃头编辫，剃头钱成为固定日常开销。'
      },
      {
        id: 'qing_rent', name: '房租修缮与人情杂支', spec: '1 个月（居所租费+红白份子）', category: '住行', icon: '🏡',
        priceRmb: 160, ancientPrice: '0.8 两（八钱银）',
        source: '对照《红楼梦》刘姥姥五口之家全年 22 两总开销，城镇单间月租与人情杂费约八钱银。',
        formula: '0.8 两 × ¥200/两 = ¥160/月。',
        note: '京城内城租金远高于县城与乡村。'
      },
      {
        id: 'qing_daily_yamen', name: '知县一家日用兼喂马', spec: '1 天（一家粗食安饱+马料）', category: '三餐', icon: '🐴',
        priceRmb: 110, ancientPrice: '0.55 两（五六钱）',
        source: '《大清会典》载知县“一家一日粗食安饱兼喂马匹，须银五六钱”。',
        formula: '0.55 两 × ¥200/两 = ¥110/天。',
        note: '含一大家子伙食与官马草料。'
      },
      {
        id: 'qing_crab_feast', name: '荣国府顶级螃蟹宴', spec: '1 顿（400斤蟹+酒菜全席）', category: '社交大件', icon: '🏮',
        priceRmb: 4800, ancientPrice: '24 两白银',
        source: '《红楼梦》载贾府一顿螃蟹宴花 20–24 两银，刘姥姥叹“够庄稼人过一年”。',
        formula: '24 两 × ¥200/两 = ¥4,800。',
        note: '顶级豪门消费写照。'
      },
      {
        id: 'qing_house', name: '京城/江南体面宅院', spec: '1 处（中等四合院）', category: '社交大件', icon: '🏛️',
        priceRmb: 300000, ancientPrice: '1,500 两白银',
        source: '清中晚期北京与江南中等四合院契约价常见于一千至两千两。',
        formula: '1,500 两 × ¥200/两 = ¥300,000。',
        note: '知县攒两三年可买，小工需干百年。'
      }
    ]
  },
  {
    id: 'beiyang',
    shortName: '民国 · 北洋时期',
    barLabel: '北洋',
    period: '1912–1927 年（北平/北京）',
    title: '民国北洋北京：一块袁大头与八百元四合院',
    subtitle: '一块银元能买 8–10 斤猪肉或 10 尺棉布；鲁迅月薪三百大洋轻松在京购置四合院，而胡同车夫却仍在温饱线上挣扎。',
    image: beiyangImage,
    particleStyle: 'willow',
    rmbPerUnit: 100,
    unitLabel: '块大洋',
    unitNote: '1块银元(袁大头) = 10角 = 100分',
    basis: {
      source: '新浪财经与平安考据鲁迅收入及当时物价：1913–1916 年猪肉每斤 1 角 2 分，一块银元可买 8–10 斤猪肉或 10 尺棉布。',
      formula: '按 1 块银元买 8–9 斤猪肉（今约 ¥100）折算，民国北洋时期 1 块银元 ≈ ¥100 RMB。',
      note: '当时北京房多人少，四合院价格远低于同时期的上海。'
    },
    housePriceRmb: 80000,
    family: {
      wifeMonthlyRmb: 820,
      wifeAncient: '约 8.2 银元/月',
      dowryRmb: 12000,
      dowryAncient: '北平体面婚礼彩礼约 120 银元',
      wifeBasis: {
        source: '按民国北洋时期北平物价，娶妻后新增配偶每日三餐、棉布旗袍/衫裤线袜及日常医疗开销。',
        formula: '三餐 ¥540/月 + 衣衫鞋袜 ¥150/月 + 医疗与日用 ¥130/月 ≈ ¥820/月（婚礼彩礼酒席约 120 大洋 ≈ ¥12,000）。',
        note: '民国初年新式文明婚礼逐渐兴起，比传统旧式花轿省钱不少。'
      },
      childMonthlyRmb: 580,
      childAncient: '约 5.8 银元/月/娃',
      childBasis: {
        source: '北洋时期新式小学普及，养娃计入饮食、童装布鞋洋袜、看病打针及小学学费书本费。',
        formula: '饮食 ¥300/月 + 童衣鞋袜 ¥120/月 + 小学学费与医药 ¥160/月 ≈ ¥580/月/娃。',
        note: '民国初年普通小学每学期学费约数块大洋。'
      }
    },
    roles: [
      {
        id: 'by_luxun', name: '教育部佥事 / 北大教授（鲁迅级）', tag: '顶流文化人',
        incomeYearRmb: 360000, ancientIncome: '月薪 300 银元',
        desc: '鲁迅 1916 年月薪达 300 块大洋，在北平买书、下馆子、买四合院游刃有余。',
        basis: {
          source: '史料及鲁迅日记考据：1913 年鲁迅月薪 220 银元，1916 年涨至 300 银元。',
          formula: '300 银元/月 × 12 月 × ¥100 = ¥360,000/年（月均 ¥30,000）。',
          note: '攒三个月工资就够在北京买一套精致小四合院（约 800 大洋）。'
        },
        monthPlan: [
          { itemId: 'by_meals', qty: 30, reason: '日常三餐与馆子打牙祭（30天）' },
          { itemId: 'by_clothes', qty: 2, reason: '定制长衫、皮鞋/布鞋与洋线袜' },
          { itemId: 'by_daily', qty: 2.5, reason: '买书购报、洋烟茶叶与家用炭煤' },
          { itemId: 'by_med', qty: 1.5, reason: '看西医/中医诊金与常备药费' },
          { itemId: 'by_rent', qty: 3, reason: '宅院佣工月钱、电灯水费与人情' }
        ]
      },
      {
        id: 'by_teacher', name: '中学教员 / 报社编辑', tag: '城市中产',
        incomeYearRmb: 60000, ancientIncome: '月薪 50 银元',
        desc: '民国北平受人尊敬的知识中产，租住体面小院、一家温饱有余。',
        basis: {
          source: '据民国初年北平公私立中学教员薪俸标准，月薪多在 40–60 银元区间（取 50 元）。',
          formula: '50 银元/月 × 12 月 × ¥100 = ¥60,000/年（月均 ¥5,000）。',
          note: '若无军阀欠薪，生活水准十分体面。'
        },
        monthPlan: [
          { itemId: 'by_meals', qty: 30, reason: '一日三餐荤素搭配（30天）' },
          { itemId: 'by_clothes', qty: 1, reason: '青布长衫、布鞋线袜月均添置' },
          { itemId: 'by_daily', qty: 1.2, reason: '煤球洋火、报刊肥皂与日用百货' },
          { itemId: 'by_med', qty: 1, reason: '看病买药月均预留' },
          { itemId: 'by_rent', qty: 1.5, reason: '胡同两间瓦房月租与人情礼金' }
        ]
      },
      {
        id: 'by_police', name: '京师巡警 / 邮局伙计', tag: '普通工薪',
        incomeYearRmb: 14400, ancientIncome: '月薪 12 银元',
        desc: '北平街头最常见的基层公职与店员，勉强维持小家庭日常柴米。',
        basis: {
          source: '民国北洋时期北京巡警及普通店员月薪常在 8–15 银元之间（取 12 元）。',
          formula: '12 银元/月 × 12 月 × ¥100 = ¥14,400/年（月均 ¥1,200）。',
          note: '家里若有人生大病，很快便会捉襟见肘。'
        },
        monthPlan: [
          { itemId: 'by_meals', qty: 30, reason: '家常三餐（窝头小米粥+素菜，30天）' },
          { itemId: 'by_clothes', qty: 0.5, reason: '棉布衫裤、圆口布鞋与线袜分摊' },
          { itemId: 'by_daily', qty: 0.6, reason: '柴煤油盐与基础日用' },
          { itemId: 'by_med', qty: 0.5, reason: '小病看医抓药月均支出' },
          { itemId: 'by_rent', qty: 0.8, reason: '大杂院单间月租与杂支' }
        ]
      },
      {
        id: 'by_rickshaw', name: '人力洋车夫（祥子级）', tag: '底层苦力',
        incomeYearRmb: 12000, ancientIncome: '月净入 10 银元',
        desc: '每天拉车十余小时，交完车厂车份钱后所剩无几，雨雪生病就断粮。',
        basis: {
          source: '参考老舍《骆驼祥子》时代北平人力车夫收入考据，扣除车份后月净入约 10 银元。',
          formula: '10 银元/月 × 12 月 × ¥100 = ¥12,000/年（月均 ¥1,000）。',
          note: '买一辆属于自己的新车约需 100 块大洋。'
        },
        monthPlan: [
          { itemId: 'by_meals', qty: 30, reason: '大碗面窝头加咸菜三餐（30天）' },
          { itemId: 'by_clothes', qty: 0.5, reason: '耐穿粗布褂、胶底布鞋与厚棉袜' },
          { itemId: 'by_daily', qty: 0.4, reason: '茶水、车灯油与基本日用' },
          { itemId: 'by_med', qty: 0.4, reason: '风吹雨淋伤风买药储备' },
          { itemId: 'by_rent', qty: 0.6, reason: '大杂院简房月租' }
        ]
      }
    ],
    items: [
      {
        id: 'by_meals', name: '北平一日三餐饭菜', spec: '1 天（豆汁烧饼+炒菜米面）', category: '三餐', icon: '🥟',
        priceRmb: 18, ancientPrice: '1 角 8 分（0.18 银元）',
        source: '新浪财经考据民国初猪肉 1 角 2 分/斤、白糖 6 分/斤、食盐 1–2 分/斤，一日三餐约 1 角 8 分大洋。',
        formula: '0.18 银元 × ¥100 = ¥18/天（一月约 ¥540）。',
        note: '当时一元大洋足以让单身汉在街头吃上五天。'
      },
      {
        id: 'by_clothes', name: '棉布长衫、布鞋与线袜', spec: '1 套（10尺棉布衣+布鞋+2双线袜）', category: '衣袜', icon: '🧦',
        priceRmb: 160, ancientPrice: '1.6 银元',
        source: '新浪财经载棉布 1 角/市尺，1 银元买 10 尺棉布做衣，加一双老北京布鞋（约 4 角）与两双针织线袜（约 2 角）合 1.6 银元。',
        formula: '1.6 银元 × ¥100 = ¥160。',
        note: '民国初年机制针织线袜（“洋袜”）开始进入北方城市寻常人家。'
      },
      {
        id: 'by_med', name: '西医/中医看诊与药费', spec: '1 次（挂号诊金+药方）', category: '医药', icon: '🏥',
        priceRmb: 150, ancientPrice: '1.5 银元',
        source: '民国初年协和等医院及名中医诊金常为 1 块大洋左右，加中西药费合计约 1.5 银元。',
        formula: '1.5 银元 × ¥100 = ¥150/次。',
        note: '平民往往去便宜的胡同中药铺花几角钱抓草药。'
      },
      {
        id: 'by_daily', name: '煤球洋火与日用杂货', spec: '1 个月（取暖煤/油盐/肥皂/电车）', category: '日用', icon: '🚋',
        priceRmb: 350, ancientPrice: '3.5 银元',
        source: '综合民国北平家庭煤球、煤油、食盐白糖、洋火肥皂及铛铛车零花，月均约 3.5 银元。',
        formula: '3.5 银元 × ¥100 = ¥350/月。',
        note: '1924 年北京前门有轨电车开通。'
      },
      {
        id: 'by_rent', name: '胡同大杂院房租与人情', spec: '1 个月（普通民房租赁+礼金）', category: '住行', icon: '🏠',
        priceRmb: 250, ancientPrice: '2.5 银元',
        source: '民国北平房多人少，普通大杂院一间瓦房月租仅 2–3 块大洋。',
        formula: '2.5 银元 × ¥100 = ¥250/月。',
        note: '相比同时期上海租界，北京居住成本极为友好。'
      },
      {
        id: 'by_pork', name: '新鲜猪肉', spec: '1 斤', category: '三餐', icon: '🥩',
        priceRmb: 12, ancientPrice: '1 角 2 分（0.12 银元）',
        source: '新浪财经考据：“猪肉每斤平均 1 角 2 分至 1 角 3 分钱，1 银元可以买 8 斤猪肉。”',
        formula: '0.12 银元 × ¥100 = ¥12/斤。',
        note: '银元含银量足，物价十分稳定。'
      },
      {
        id: 'by_house', name: '北京精致四合院', spec: '1 套（鲁迅购置同款级）', category: '社交大件', icon: '🏛️',
        priceRmb: 80000, ancientPrice: '800 银元',
        source: '新浪财经载鲁迅曾在北京花约 800 大洋买下一套四合院；1930 年北平四合院瓦房每间均价 130 大洋。',
        formula: '800 银元 × ¥100 = ¥80,000。',
        note: '近代史上北平房产最便宜的窗口期。'
      }
    ]
  },
  {
    id: 'golden',
    shortName: '民国 · 黄金十年',
    barLabel: '黄金十年',
    period: '1928–1936 年（上海滩）',
    title: '民国黄金十年上海：十里洋场与亭子间沪漂',
    subtitle: '南京路百货林立、GDP年增近10%，但上海房价与租房“顶费”惊人；鲁迅月入三百元仍吐槽“连吸空气也要钱”。',
    image: goldenImage,
    particleStyle: 'lantern',
    rmbPerUnit: 100,
    unitLabel: '元(银元/法币)',
    unitNote: '1935年废两改元推行法币，初期币值稳定',
    basis: {
      source: '上观新闻与《上海市工人生活费指数》考据：1928–1936 银本位及法币初期，1 元购买力稳健折合今 ¥100–¥130（取 ¥100）。',
      formula: '以 1929 年上海工人一家年生活费 454.38 元（约今 ¥4.5 万）及物价交叉印证，定 1 元 ≈ ¥100 RMB。',
      note: '这是民国工商业最繁荣的十年，但上海生活成本居全国之冠。'
    },
    housePriceRmb: 5000000,
    family: {
      wifeMonthlyRmb: 1450,
      wifeAncient: '约 14.5 元/月',
      dowryRmb: 30000,
      dowryAncient: '上海滩体面婚礼约 300 元',
      wifeBasis: {
        source: '上海滩物价全国最高，娶妻后新增配偶每日三餐、旗袍丝袜皮鞋、雪花膏日用及西医开销。',
        formula: '三餐 ¥1,050/月 + 衣裙鞋袜 ¥240/月 + 医疗与百货 ¥160/月 ≈ ¥1,450/月（婚礼酒席约 300 元 ≈ ¥30,000）。',
        note: '当年上海白领结婚流行穿婚纱去大酒店办酒席，费用不菲。'
      },
      childMonthlyRmb: 980,
      childAncient: '约 9.8 元/月/娃',
      childBasis: {
        source: '1930 年代上海租界与华界小学林立，养娃涵盖奶粉饮食、童装球鞋线袜、西医疫苗及学费。',
        formula: '饮食 ¥480/月 + 童衣鞋袜 ¥180/月 + 小学学费与医疗 ¥320/月 ≈ ¥980/月/娃。',
        note: '在“连吸空气也要钱”的上海养娃，压力直逼当代一线城市。'
      }
    },
    roles: [
      {
        id: 'gd_writer', name: '沪漂顶流文豪（鲁迅级）', tag: '文化大V',
        incomeYearRmb: 360000, ancientIncome: '月入约 300 元',
        desc: '上观新闻载鲁迅定居上海月入约 300 元，却仍买不起 5 万元的景云里洋房。',
        basis: {
          source: '上观新闻《旧上海“沪漂”生活成本有多高》：鲁迅在上海月薪/版税合计约 300 块大洋。',
          formula: '300 元/月 × 12 月 × ¥100 = ¥360,000/年（月均 ¥30,000）。',
          note: '租住四川北路房子光给二房东交“顶费”就花掉 500 元。'
        },
        monthPlan: [
          { itemId: 'gd_meals', qty: 30, reason: '日常三餐及内山书店/咖啡馆社交（30天）' },
          { itemId: 'gd_clothes', qty: 3, reason: '绸缎长衫/西装、皮鞋与线袜丝袜' },
          { itemId: 'gd_daily', qty: 3, reason: '买书、水电煤、有轨电车及日用百货' },
          { itemId: 'gd_med', qty: 2, reason: '租界西医诊治与肺病调理药费' },
          { itemId: 'gd_rent', qty: 5, reason: '石库门整套洋房月租与佣人开销' },
          { itemId: 'gd_cinema', qty: 2, reason: '霞飞路看电影、请友吃西餐（2次）' }
        ]
      },
      {
        id: 'gd_tingzi', name: '亭子间撰稿人 / 小学教员', tag: '青年沪漂',
        incomeYearRmb: 36000, ancientIncome: '月入 30 元',
        desc: '上观新闻载初来乍到的撰稿人月稿费二三十元，蜗居六平米朝北“亭子间”。',
        basis: {
          source: '上观新闻考据：“没有名气的一般撰稿人每月稿费只有二三十元，只够上海一月的生活费。”',
          formula: '30 元/月 × 12 月 × ¥100 = ¥36,000/年（月均 ¥3,000）。',
          note: '虽清贫却怀揣文学与现代都市梦想。'
        },
        monthPlan: [
          { itemId: 'gd_meals', qty: 30, reason: '大饼油条泡饭+弄堂小炒三餐（30天）' },
          { itemId: 'gd_clothes', qty: 1, reason: '体面布衫、胶鞋与针织袜子月均添置' },
          { itemId: 'gd_daily', qty: 1, reason: '稿纸墨水、电灯水费与日常百货' },
          { itemId: 'gd_med', qty: 0.6, reason: '看诊买西药/中药月均预留' },
          { itemId: 'gd_rent', qty: 1, reason: '石库门朝北亭子间月租（8元）' }
        ]
      },
      {
        id: 'gd_avg', name: '上海普通市民 / 黄包车夫', tag: '城市平均线',
        incomeYearRmb: 24000, ancientIncome: '月薪 20 元',
        desc: '上观新闻载同期上海市民月平均工资基本只有 20 元，黄包车夫还挣不到 20 元。',
        basis: {
          source: '上观新闻考据：“与鲁迅同时期的上海市民，月平均工资基本只有 20 元。”',
          formula: '20 元/月 × 12 月 × ¥100 = ¥24,000/年（月均 ¥2,000）。',
          note: '在物价全国最高的上海，月入 20 元只够勉强糊口。'
        },
        monthPlan: [
          { itemId: 'gd_meals', qty: 30, reason: '弄堂平价一日三餐（30天）' },
          { itemId: 'gd_clothes', qty: 0.6, reason: '阴丹士林布衣、布鞋袜子分摊' },
          { itemId: 'gd_daily', qty: 0.7, reason: '煤球水电与最低日用开销' },
          { itemId: 'gd_med', qty: 0.5, reason: '看病买药月均预留' },
          { itemId: 'gd_rent', qty: 0.8, reason: '棚户/亭子间合租月费' }
        ]
      },
      {
        id: 'gd_factory', name: '沪西烟厂 / 纱厂女工', tag: '底层产业工',
        incomeYearRmb: 10800, ancientIncome: '月薪 9 元',
        desc: '上观新闻载烟厂女工月薪仅 9 元，每天在机器轰鸣中劳作 12 小时。',
        basis: {
          source: '上观新闻考据：“烟厂的女工只有 9 元”；蔡元培序《上海市工人生活费指数》亦叹工人薪资常不及最低生活费。',
          formula: '9 元/月 × 12 月 × ¥100 = ¥10,800/年（月均 ¥900）。',
          note: '往往靠厂里集体宿舍或全家多人做工拼凑生计。'
        },
        monthPlan: [
          { itemId: 'gd_meals', qty: 22, reason: '厂区极简糙米咸菜三餐（精省）' },
          { itemId: 'gd_clothes', qty: 0.4, reason: '粗布工装、布鞋与线袜最低开销' },
          { itemId: 'gd_daily', qty: 0.3, reason: '肥皂牙粉等最基础日用' },
          { itemId: 'gd_med', qty: 0.3, reason: '劳累生病抓草药储备' },
          { itemId: 'gd_rent', qty: 0.3, reason: '女工通铺床位分摊' }
        ]
      }
    ],
    items: [
      {
        id: 'gd_meals', name: '上海弄堂一日三餐', spec: '1 天（大饼油条泡饭+家常两菜）', category: '三餐', icon: '🥡',
        priceRmb: 35, ancientPrice: '3 角 5 分（0.35 元）',
        source: '《上海市工人生活费指数》载 1929 年上海工人一家年生活费 454.38 元（日均 1.24 元一家），单人三餐约 0.35 元。',
        formula: '0.35 元 × ¥100 = ¥35/天（一月约 ¥1,050）。',
        note: '上海作为十里洋场，饮食开销明显高于同时期北平。'
      },
      {
        id: 'gd_clothes', name: '四季衣裳、胶鞋与国货线袜', spec: '1 套（阴丹士林布衫+鞋+鹅牌线袜）', category: '衣袜', icon: '🧦',
        priceRmb: 260, ancientPrice: '2.6 元',
        source: '1930 年代上海国货针织厂（如鹅牌汗衫袜子、回力球鞋）风靡南京路，一身布衣配胶鞋与两双线袜约 2.6 元。',
        formula: '2.6 元 × ¥100 = ¥260。',
        note: '穿洋袜、回力鞋、阴丹士林布旗袍是黄金十年上海的摩登日常。'
      },
      {
        id: 'gd_med', name: '租界医院看诊+西药费', spec: '1 次（挂号+退烧消炎西药）', category: '医药', icon: '🩺',
        priceRmb: 250, ancientPrice: '2.5 元',
        source: '1930 年代上海租界医院及私家诊所挂号费 1–2 元，加进口西药合计约 2.5 元。',
        formula: '2.5 元 × ¥100 = ¥250/次。',
        note: '上海西医普及度全国最高，但进口西药价格昂贵。'
      },
      {
        id: 'gd_daily', name: '水电煤、电车与日用百货', spec: '1 个月（自来水电灯/日化/交通）', category: '日用', icon: '💡',
        priceRmb: 600, ancientPrice: '6 元',
        source: '民国黄金十年上海已普及自来水、电灯、有轨电车与国货百货，月均日用杂支约 6 元。',
        formula: '6 元 × ¥100 = ¥600/月。',
        note: '现代城市基础设施让生活便利，也带来固定账单。'
      },
      {
        id: 'gd_rent', name: '石库门“亭子间”月租', spec: '1 个月（约 6–7 平米朝北单间）', category: '住行', icon: '🏢',
        priceRmb: 800, ancientPrice: '8 元',
        source: '上观新闻载上海石库门二房东房租高昂，最差的朝北亭子间月租亦需 8 元左右。',
        formula: '8 元 × ¥100 = ¥800/月。',
        note: '冬冷夏热的亭子间见证了无数沪漂文人的青春。'
      },
      {
        id: 'gd_cinema', name: '霞飞路西餐 / 大光明电影', spec: '1 次（摩登都市社交）', category: '社交大件', icon: '🎬',
        priceRmb: 300, ancientPrice: '3 元',
        source: '1930 年代上海大光明戏院首轮电影票约 1 元，加霞飞路咖啡西餐合计约 3 元。',
        formula: '3 元 × ¥100 = ¥300/次。',
        note: '老上海摩登白领的周末标配。'
      },
      {
        id: 'gd_house', name: '景云里石库门洋房', spec: '1 套（鲁迅租住同款）', category: '社交大件', icon: '🏰',
        priceRmb: 5000000, ancientPrice: '50,000 元',
        source: '上观新闻考据：“1928 年，鲁迅两口子租住在景云里，全款买下需要 5 万元，不吃不喝要 14 年。”',
        formula: '50,000 元 × ¥100 = ¥5,000,000。',
        note: '民国上海房价最高点曾是同时期北京的数十倍。'
      }
    ]
  },
  {
    id: 'inflation',
    shortName: '民国 · 1948通胀期',
    barLabel: '48通胀',
    period: '1948 年秋 – 1949 年春（上海）',
    title: '1948–1949 金圆券狂潮：“粒米百元”的货币崩盘',
    subtitle: '金圆券以 1:300万 取代法币后仍疯狂滥发，1949 年 5 月上海一石大米飙至 4.4 亿元金圆券，市民发薪立刻扛麻袋钞票抢米。',
    image: inflationImage,
    particleStyle: 'autumn',
    rmbPerUnit: 1,
    unitLabel: '百万金圆券',
    unitNote: '1949年春 100万金圆券 ≈ ¥1（1石米=4.4亿元）',
    basis: {
      source: '中国银行官网档案《“粒米百元”》与维基百科《金圆券》：1949 年 5 月 21 日上海大米每石价格达金圆券 4.4 亿元，买一粒米需 130 多元金圆券。',
      formula: '1 石大米（约 150 斤）在今日约 ¥440，对应 4.4 亿金圆券，即 100 万元金圆券购买力仅合 ¥1 RMB！',
      note: '市场一日涨数价，民众纷纷改以黄金、银元或大米计价。'
    },
    housePriceRmb: 1200000,
    family: {
      wifeMonthlyRmb: 960,
      wifeAncient: '约 9.6 亿金圆券/月',
      dowryRmb: 9000,
      dowryAncient: '乱世简办婚礼折约 5 两黄金/90 亿券',
      wifeBasis: {
        source: '恶性通胀期生活物资全面暴涨，多一人吃饭穿衣看病，每月至少多扛走近十亿金圆券抢购粮布。',
        formula: '三餐 ¥540/月 + 紧缺衣袜 ¥220/月 + 黑市医药 ¥200/月 ≈ ¥960/月（简办婚事约 ¥9,000）。',
        note: '当时年轻人结婚彩礼已不再要纸币，只认金戒指、袁大头或白米。'
      },
      childMonthlyRmb: 680,
      childAncient: '约 6.8 亿金圆券/月/娃',
      childBasis: {
        source: '通胀期奶粉、布匹、小儿退烧西药极度紧缺，养育一个孩子让无数工薪家庭透支崩溃。',
        formula: '饮食 ¥320/月 + 童衣鞋袜 ¥140/月 + 学费与黑市医药 ¥220/月 ≈ ¥680/月/娃。',
        note: '连学校收学费都改按“若干斗大米”折算。'
      }
    },
    roles: [
      {
        id: 'inf_banker', name: '外商洋行 / 银行襄理', tag: '外币/实物计薪',
        incomeYearRmb: 96000, ancientIncome: '折合月薪 80 亿金圆券',
        desc: '靠挂钩美金或大米生活费指数发薪，勉强保住中产生活，但战前银行存款几乎清零。',
        basis: {
          source: '中国银行史料载：乱世中银行高管勉强以折实公债或外币维系生活，而战前 1358 万大洋存款折成金圆券仅剩 700 元。',
          formula: '按当时月真实购买力约 ¥8,000（对应 1949 年春 80 亿金圆券/月）折算，年 ¥96,000。',
          note: '领完薪水必须半小时内换成黄金或大米。'
        },
        monthPlan: [
          { itemId: 'inf_meals', qty: 30, reason: '日常三餐抢购粮菜（30天）' },
          { itemId: 'inf_clothes', qty: 1.5, reason: '抢购棉布衣裳、鞋袜保值穿用' },
          { itemId: 'inf_daily', qty: 2, reason: '囤积火柴肥皂煤炭等紧缺日用' },
          { itemId: 'inf_med', qty: 1, reason: '黑市采购急救西药/看诊储备' },
          { itemId: 'inf_rent', qty: 2, reason: '以黄金/大米折算的房屋月租' },
          { itemId: 'inf_gold', qty: 1, reason: '将余钱换成硬通货黄金避险' }
        ]
      },
      {
        id: 'inf_prof', name: '大学教授 / 机关公务员', tag: '固定薪水惨遭收割',
        incomeYearRmb: 21600, ancientIncome: '折合月薪 18 亿金圆券',
        desc: '名义工资数字天天加零，却永远跑不赢早上买米晚上翻倍的恶性通胀，沦为清贫。',
        basis: {
          source: '据 1948–1949 公教人员生活考据，恶性通胀下教授实际购买力跌至战前不足十分之一，月真实购买力约 ¥1,800。',
          formula: '月真实购买力 ¥1,800（合 18 亿金圆券）× 12 月 = ¥21,600/年。',
          note: '当年许多学者不得不典当藏书与冬衣换米下锅。'
        },
        monthPlan: [
          { itemId: 'inf_meals', qty: 30, reason: '精打细算抢购一日三餐（30天）' },
          { itemId: 'inf_clothes', qty: 0.6, reason: '旧衣缝补与最低鞋袜添置' },
          { itemId: 'inf_daily', qty: 1, reason: '紧缩柴煤火柴肥皂日用' },
          { itemId: 'inf_med', qty: 0.8, reason: '黑市买药看病极度沉重' },
          { itemId: 'inf_rent', qty: 1, reason: '房东要求折米支付的月租' }
        ]
      },
      {
        id: 'inf_worker', name: '工厂工人 / 码头苦力', tag: '发薪即狂奔抢米',
        incomeYearRmb: 9000, ancientIncome: '折合月薪 7.5 亿金圆券',
        desc: '一领到成捆金圆券就狂奔去米铺排队，稍晚半小时钞票就变废纸，温饱难保。',
        basis: {
          source: '据 1949 年春上海工人生活档案，恶性通胀期基层工人月真实购买力暴跌至约 ¥750（7.5 亿金圆券）。',
          formula: '月真实购买力 ¥750 × 12 月 = ¥9,000/年。',
          note: '当时工厂常被迫改为发放大米或棉纱代替钞票。'
        },
        monthPlan: [
          { itemId: 'inf_meals', qty: 30, reason: '糙米咸菜维持一日三餐（30天）' },
          { itemId: 'inf_clothes', qty: 0.4, reason: '最低限度衣裤与破袜补丁换新' },
          { itemId: 'inf_daily', qty: 0.5, reason: '最底线煤球火柴日用' },
          { itemId: 'inf_med', qty: 0.4, reason: '生病买不起黑市西药只能硬扛' },
          { itemId: 'inf_rent', qty: 0.5, reason: '棚户区简居月租' }
        ]
      }
    ],
    items: [
      {
        id: 'inf_meals', name: '抢购一日三餐糙米菜饭', spec: '1 天（早晚稀粥+粗菜）', category: '三餐', icon: '🥣',
        priceRmb: 18, ancientPrice: '1,800 万金圆券',
        source: '按 1949 年 5 月上海米价 4.4 亿金圆券/石折算，单人极简一日三餐需近两千万金圆券。',
        formula: '1,800 万金圆券 ÷ 100 万 × ¥1 = ¥18/天（一月约 ¥540）。',
        note: '去菜场买把青菜都得拎着一整捆十万元面额大钞。'
      },
      {
        id: 'inf_clothes', name: '紧缺棉布衣裤、布鞋与线袜', spec: '1 套（抢购布匹衣鞋袜）', category: '衣袜', icon: '🧦',
        priceRmb: 280, ancientPrice: '2.8 亿金圆券',
        source: '1948 年底上海“抢购风潮”中棉布、绒线、袜子被抢购一空，一身普通衣鞋袜飙升至近三亿金圆券。',
        formula: '2.8 亿金圆券 ÷ 100 万 × ¥1 = ¥280。',
        note: '许多市民把买棉纱、袜子和布匹当作对抗通胀的保值手段。'
      },
      {
        id: 'inf_med', name: '黑市西药与急救看诊', spec: '1 次（诊费+紧缺盘尼西林/磺胺）', category: '医药', icon: '💉',
        priceRmb: 600, ancientPrice: '6 亿金圆券',
        source: '战乱与通胀导致西药极度短缺并转入黑市，一次看诊加消炎西药飙涨至数亿金圆券。',
        formula: '6 亿金圆券 ÷ 100 万 × ¥1 = ¥600/次。',
        note: '一场肺炎足以击垮整个工薪家庭。'
      },
      {
        id: 'inf_daily', name: '紧缺柴煤火柴肥皂日用', spec: '1 个月（限购/黑市日用品）', category: '日用', icon: '🕯️',
        priceRmb: 350, ancientPrice: '3.5 亿金圆券',
        source: '物价管制崩溃后煤炭、煤油、火柴、肥皂囤积居奇，月均日用需三四亿金圆券。',
        formula: '3.5 亿金圆券 ÷ 100 万 × ¥1 = ¥350/月。',
        note: '市民拿到工资立刻屯肥皂、煤球保值。'
      },
      {
        id: 'inf_rent', name: '折米计价民居月租', spec: '1 个月（房东拒收纸币改折米）', category: '住行', icon: '🏚️',
        priceRmb: 500, ancientPrice: '5 亿金圆券（折1石余米）',
        source: '恶性通胀下房东普遍拒绝按金圆券定租，改按大米或银元实时折价结算。',
        formula: '5 亿金圆券 ÷ 100 万 × ¥1 = ¥500/月。',
        note: '纸币信用彻底破产的真实缩影。'
      },
      {
        id: 'inf_rice', name: '上海一石大米（粒米百元）', spec: '1 石（约 150 市斤）', category: '三餐', icon: '🌾',
        priceRmb: 440, ancientPrice: '4.4 亿金圆券',
        source: '中国银行官网史料明确记载：“1949 年 5 月 21 日，上海大米每石价格为金圆券 4.4 亿元，买一粒米就需要金圆券 130 多元。”',
        formula: '4.4 亿金圆券 ÷ 100 万 × ¥1 = ¥440/石。',
        note: '物价比 1937 年战前暴涨 36 万亿倍！'
      },
      {
        id: 'inf_gold', name: '一两黄金（乱世硬通货）', spec: '1 两（避险保值）', category: '社交大件', icon: '🪙',
        priceRmb: 1800, ancientPrice: '约 18 亿金圆券',
        source: '1948 年 8 月政府曾强制以 200 金圆券/两收兑黄金，数月后黑市金价暴涨千万倍。',
        formula: '按乱世等价购买力折合 18 亿金圆券 ≈ ¥1,800。',
        note: '中产阶级唯一能守住血汗钱的方式便是换成黄金或大洋。'
      }
    ]
  }
];
