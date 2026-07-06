import { TarotCard, ArcanaType, SuitType, ElementType, CardRank } from './types';

// 22 Major Arcana Cards
const majorArcanaData: Omit<TarotCard, 'arcana' | 'imageUrl'>[] = [
  {
    id: 'major_00_fool',
    number: 0,
    titleZh: '愚者',
    titleEn: 'The Fool',
    keywordsUpright: ['開始', '自由', '純真', '冒險', '自發性'],
    keywordsReversed: ['魯莽', '逃避', '準備不足', '迷失方向', '愚蠢'],
    meaningUpright: '代表新的起點、無限的潛能、勇往直前的精神，以及對未來的信任。此時適合展開新旅程，保持開放與純真的心態。',
    meaningReversed: '提醒你可能過於魯莽、缺乏計劃或逃避責任。此時的冒險可能帶來不必要的風險，需要停下腳步重新評估。',
    symbolism: ['愚者站在懸崖邊', '身旁的白狗提醒危險', '手上的白玫瑰代表純潔', '背後的太陽代表光明'],
    astrology: '天王星',
  },
  {
    id: 'major_01_magician',
    number: 1,
    titleZh: '魔術師',
    titleEn: 'The Magician',
    keywordsUpright: ['創造力', '專注', '意志力', '資源豐富', '實踐力'],
    keywordsReversed: ['操縱', '幻覺', '懷才不遇', '溝通不良', '計畫延遲'],
    meaningUpright: '代表你擁有將想法轉化為現實的所有資源與能力。專注你的意志，善用身邊的工具與才華，你就能創造想要的結果。',
    meaningReversed: '提醒你可能有人在進行隱形操縱，或者你正處於能量耗損、才華無法發揮的狀態。需注意欺騙與虛幻的承諾。',
    symbolism: ['桌上擺放四元素聖器', '手指天、手指向地代表「如其在上，如其在下」', '頭頂的無限大符號代表無限可能'],
    astrology: '水星',
  },
  {
    id: 'major_02_high_priestess',
    number: 2,
    titleZh: '女祭司',
    titleEn: 'The High Priestess',
    keywordsUpright: ['直覺', '潛意識', '智慧', '靜止', '神祕'],
    keywordsReversed: ['秘密洩漏', '膚淺', '忽視直覺', '流言蜚語', '內心焦慮'],
    meaningUpright: '代表內在智慧、直覺與潛意識的力量。此時不宜急於行動，而應退回內心，傾聽直覺的指引，尋求靈魂深處的答案。',
    meaningReversed: '代表你可能忽視了內在聲音，或者過度理性分析而忽視了情感面。也可能代表有些隱藏的秘密即將被揭開。',
    symbolism: ['身後有石榴圖案的帷幕', '腳踩月亮代表直覺與情感', '胸前的十字架', '手捧妥拉經卷代表神聖知識'],
    astrology: '月亮',
  },
  {
    id: 'major_03_empress',
    number: 3,
    titleZh: '皇后',
    titleEn: 'The Empress',
    keywordsUpright: ['豐盛', '孕育', '母愛', '自然', '感官享受'],
    keywordsReversed: ['依賴', '停滯', '創造力受阻', '過度保護', '匱乏感'],
    meaningUpright: '代表大自然的豐盛、母愛與創造力的孕育。此時生活充滿滋養與美感，適合享受物質財富與情感的交流。',
    meaningReversed: '提醒你可能對他人過度保護、溺愛，或者陷入創造力枯竭、情感匱乏的瓶頸。需要學會自我滋養。',
    symbolism: ['身穿石榴花紋孕婦裝', '盾牌上的金星符號代表愛與美', '身後的森林與麥田代表豐饒'],
    astrology: '金星',
  },
  {
    id: 'major_04_emperor',
    number: 4,
    titleZh: '皇帝',
    titleEn: 'The Emperor',
    keywordsUpright: ['權力', '結構', '穩定', '保護', '紀律'],
    keywordsReversed: ['專制', '控制狂', '混亂', '軟弱', '缺乏自律'],
    meaningUpright: '代表父親形象、權威、結構與紀律。你有能力建立秩序、保護所愛，並以理智與經驗掌控局面。',
    meaningReversed: '暗示權力濫用、專制或過度控制。也可能代表缺乏結構、效率低下或缺乏擔當。',
    symbolism: ['寶座上的牧羊頭代表牡羊座', '右手握安卡十字架代表生命權力', '背景的荒山代表堅硬的原則'],
    astrology: '牡羊座',
  },
  {
    id: 'major_05_hierophant',
    number: 5,
    titleZh: '教皇',
    titleEn: 'The Hierophant',
    keywordsUpright: ['傳統', '體制', '信仰', '導師', '精神指引'],
    keywordsReversed: ['叛逆', '打破常規', '教條主義', '思想僵化', '不信邪'],
    meaningUpright: '代表社會體制、傳統價值與心靈導師。尋求體制內的認同或依循傳統智慧，能為你帶來安定與學習機會。',
    meaningReversed: '代表想要打破常規、挑戰權威或擺脫教條束縛。你也許在尋求非傳統的解決路徑。',
    symbolism: ['三重冕代表天界、塵世與地界', '雙指指向天代表祝福與教導', '前方的兩位信徒'],
    astrology: '金牛座',
  },
  {
    id: 'major_06_lovers',
    number: 6,
    titleZh: '戀人',
    titleEn: 'The Lovers',
    keywordsUpright: ['愛', '和諧', '關係', '選擇', '價值觀一致'],
    keywordsReversed: ['不和諧', '關係失衡', '錯誤決定', '逃避選擇', '對立'],
    meaningUpright: '代表美滿的伴侶關係、內在的和諧，以及面臨重要選擇時，要依循內心真正價值觀的指引。',
    meaningReversed: '代表關係中出現隔閡、不和諧或價值觀分歧。也可能暗示你正處於選擇的兩難中，難以做決定。',
    symbolism: ['大天使拉斐爾代表療癒與愛', '亞當與夏娃代表陰陽和諧', '生命之樹與知善惡樹'],
    astrology: '雙子座',
  },
  {
    id: 'major_07_chariot',
    number: 7,
    titleZh: '戰車',
    titleEn: 'The Chariot',
    keywordsUpright: ['意志力', '勝利', '控制力', '決心', '克服障礙'],
    keywordsReversed: ['失控', '方向錯誤', '侵略性', '挫折', '前功盡棄'],
    meaningUpright: '代表以強大的意志力與自律克服內外衝突。保持專注、掌控情緒的韁繩，你將直奔目標取得勝利。',
    meaningReversed: '警告你可能正往錯誤方向狂奔，或者內部力量失衡導致事情失控。需要重新檢視目標與手段。',
    symbolism: ['黑白人面獅身獸代表對立的力量', '戰車上的星空蓬代表神聖保護', '手持權杖代表掌控'],
    astrology: '巨蟹座',
  },
  {
    id: 'major_08_strength',
    number: 8,
    titleZh: '力量',
    titleEn: 'Strength',
    keywordsUpright: ['勇氣', '內在力量', '溫柔掌控', '耐心', '同理心'],
    keywordsReversed: ['軟弱', '焦躁', '自我懷疑', '暴力傾向', '情緒失控'],
    meaningUpright: '代表溫柔克剛的力量。以耐心、同理心與內在的慈悲撫平野性（欲望或恐懼），遠比使用暴力或強硬手段更有效。',
    meaningReversed: '代表感到自我懷疑、軟弱無力，或是情緒失控、以粗暴方式應對問題。需要重新找回內在平靜。',
    symbolism: ['女子溫柔地安撫獅子', '頭頂的無限大符號代表無盡的勇氣', '白衣與花環代表純潔與連結'],
    astrology: '獅子座',
  },
  {
    id: 'major_09_hermit',
    number: 9,
    titleZh: '隱士',
    titleEn: 'The Hermit',
    keywordsUpright: ['內省', '尋求真理', '孤獨', '引導', '自我反省'],
    keywordsReversed: ['孤立', '偏執', '拒絕引導', '社交退縮', '重回紅塵'],
    meaningUpright: '這是一段適合獨處與內省的時期。暫時遠離外界的喧囂，點亮你內心的明燈，尋找只屬於你的真實答案。',
    meaningReversed: '警告你可能將自己過度孤立，陷入偏執或不健康的逃避社交狀態。此時可能需要適度與外界接觸。',
    symbolism: ['手提六角星燈籠代表智慧之光', '手持長杖代表支撐與經驗', '灰衣代表低調與冷靜'],
    astrology: '處女座',
  },
  {
    id: 'major_10_wheel_of_fortune',
    number: 10,
    titleZh: '命運之輪',
    titleEn: 'The Wheel of Fortune',
    keywordsUpright: ['轉機', '運氣', '命運', '循環', '重大改變'],
    keywordsReversed: ['壞運', '抗拒改變', '打破循環', '失控的混亂', '時機未到'],
    meaningUpright: '代表命運的齒輪開始轉動，帶來意想不到的轉機與好運。請順應自然的改變，隨遇而安，並在順境中保持謙遜。',
    meaningReversed: '可能代表你正處於運勢的低谷，或者抗拒無法避免的環境變革。記住，輪子會繼續轉動，低潮終將過去。',
    symbolism: ['輪盤中央的煉金術符號', '角落的四隻神獸代表永恆與四元素', '斯芬克斯代表命運的謎題'],
    astrology: '木星',
  },
  {
    id: 'major_11_justice',
    number: 11,
    titleZh: '正義',
    titleEn: 'Justice',
    keywordsUpright: ['公平', '真理', '因果關係', '法律責任', '冷靜決策'],
    keywordsReversed: ['不公正', '偏見', '逃避責任', '不公平的對待', '認知失調'],
    meaningUpright: '代表公平、正義與因果律。在此牌下，所有事情都會得到應有的回報。請秉持客觀、理性的態度，並為自己的選擇承擔責任。',
    meaningReversed: '暗示可能面臨不公平待遇、偏見或司法糾紛。也提醒你是否在逃避某個自己造成的後果。',
    symbolism: ['右手持正義之劍代表決斷力', '左手持天平代表公平與平衡', '身後的紫色帷幕'],
    astrology: '天秤座',
  },
  {
    id: 'major_12_hanged_man',
    number: 12,
    titleZh: '吊人',
    titleEn: 'The Hanged Man',
    keywordsUpright: ['犧牲', '等待', '換個角度', '臣服', '釋放'],
    keywordsReversed: ['徒勞無功', '掙扎', '拖延', '思想停滯', '抗拒妥協'],
    meaningUpright: '代表雖然目前動彈不得，但這是一次自願的等待與犧牲。換個角度看世界，你會發現全新的觀點，並學會向生命臣服。',
    meaningReversed: '提醒你可能在做無意義的掙扎與拖延，或是被迫做出犧牲卻毫無收穫。是時候做出改變，不再委曲求全。',
    symbolism: ['倒吊的姿勢卻面帶安詳', '頭部的光圈代表開悟', '十字交叉的雙腳代表限制與考驗'],
    astrology: '海王星',
  },
  {
    id: 'major_13_death',
    number: 13,
    titleZh: '死神',
    titleEn: 'Death',
    keywordsUpright: ['結束', '轉化', '蛻變', '新開始', '告別過去'],
    keywordsReversed: ['抗拒改變', '停滯不前', '無法放下', '延遲結束', '重蹈覆轍'],
    meaningUpright: '這不是字面上的死亡，而是代表一個重要階段的自然終結與新生。唯有勇敢向舊事物告別，生命才能迎來新的蛻變。',
    meaningReversed: '代表你正在痛苦地抗拒改變，抱著已經失去生命力的舊事物不放。放手很難，但它是重生的唯一途徑。',
    symbolism: ['黑甲騎士代表不可抗拒的力量', '落下的太陽代表結束，但也代表新的一天', '地上的國王與教皇代表在死亡前人人平等'],
    astrology: '天蠍座',
  },
  {
    id: 'major_14_temperance',
    number: 14,
    titleZh: '節制',
    titleEn: 'Temperance',
    keywordsUpright: ['平衡', '調和', '自律', '融合', '療癒'],
    keywordsReversed: ['失衡', '缺乏協調', '過度放縱', '溝通不良', '內心衝突'],
    meaningUpright: '代表融合對立元素、尋求折衷與平衡的智慧。這是一張帶來療癒、健康與和諧溝通的吉牌。',
    meaningReversed: '暗示生活出現失衡，例如工作與生活失調、情緒過度放縱或溝通產生極端。需要重新調整生活的重心。',
    symbolism: ['天使在兩個水杯間倒水代表流動與融合', '一隻腳踩在水裡，一隻腳在陸地代表靈性與現實的平衡', '通往遠山的小路代表旅程'],
    astrology: '射手座',
  },
  {
    id: 'major_15_devil',
    number: 15,
    titleZh: '惡魔',
    titleEn: 'The Devil',
    keywordsUpright: ['束縛', '物質欲望', '成癮', '執著', '陰影面'],
    keywordsReversed: ['解脫', '覺醒', '打破束縛', '重獲自由', '面對陰影'],
    meaningUpright: '代表你可能被自身的物質欲望、恐懼或不健康的人際關係所束縛。認清鎖鏈其實很鬆，只要你想，隨時可以離開。',
    meaningReversed: '這是一張覺醒的牌，代表你開始意識到不健康的束縛，並正下定決心打破成癮或有害的關係，重獲自由。',
    symbolism: ['惡魔坐在石座上', '被鎖鏈套住的男女鏈子其實非常寬鬆', '惡魔的逆五角星代表物質支配靈魂'],
    astrology: '摩羯座',
  },
  {
    id: 'major_16_tower',
    number: 16,
    titleZh: '塔',
    titleEn: 'The Tower',
    keywordsUpright: ['突變', '崩解', '啟示', '幻覺破滅', '震驚'],
    keywordsReversed: ['躲過一劫', '局部的震盪', '抗拒破壞', '餘波盪漾', '重建'],
    meaningUpright: '代表突然發生的劇烈變革，原有的虛假結構被徹底摧毀。雖然過程痛苦且令人震驚，但它也為你清除了障礙，帶來真相。',
    meaningReversed: '暗示你正處於混亂的邊緣，或者在努力推遲不可避免的改變。有時逃避崩解只會延長混亂的時間。',
    symbolism: ['高塔被雷電擊中', '皇冠被擊落代表權威幻滅', '人們墜落代表幻覺破滅'],
    astrology: '火星',
  },
  {
    id: 'major_17_star',
    number: 17,
    titleZh: '星',
    titleEn: 'The Star',
    keywordsUpright: ['希望', '信心', '靈感', '寧靜', '靈性療癒'],
    keywordsReversed: ['失去希望', '失望', '缺乏信心', '靈感枯竭', '悲觀主義'],
    meaningUpright: '在經歷風暴後，星光照亮了黑夜。這是一張代表希望、信心與靈魂深處療癒的牌。相信宇宙的指引，你的願望將在未來實現。',
    meaningReversed: '暗示你目前感到悲觀、失去前進的信心。需要重新點燃希望，相信短期的黑暗只是暫時的。',
    symbolism: ['女子將水倒入池塘與大地代表滋養', '天空中的八角巨星代表神聖指引', '朱鷺在樹梢代表智慧'],
    astrology: '寶瓶座',
  },
  {
    id: 'major_18_moon',
    number: 18,
    titleZh: '月亮',
    titleEn: 'The Moon',
    keywordsUpright: ['不安', '恐懼', '幻覺', '直覺', '潛意識'],
    keywordsReversed: ['恐懼消除', '真相大白', '直覺覺醒', '不安減輕', '穿透幻象'],
    meaningUpright: '代表未知、不安與內在恐懼引起的幻覺。在月光下，陰影顯得巨大。請保持冷靜，信任直覺，不要在迷霧中草率決定。',
    meaningReversed: '代表迷霧即將散去，隱藏的秘密或真相浮出水面，你對未來的焦慮與恐懼正逐漸減輕。',
    symbolism: ['一隻狗和一隻狼代表馴化與野性', '龍蝦從池塘爬出代表潛意識的恐懼', '月亮的光芒灑在大地'],
    astrology: '雙魚座',
  },
  {
    id: 'major_19_sun',
    number: 19,
    titleZh: '太陽',
    titleEn: 'The Sun',
    keywordsUpright: ['成功', '喜悅', '活力', '光明', '真理'],
    keywordsReversed: ['短暫的陰霾', '活力不足', '過度自信', '延遲成功', '光芒受阻'],
    meaningUpright: '代表無比的光明、成功、活力與純粹的喜悅。不論你問的是什麼，此牌都預示著積極、正向且引人注目的好結果。',
    meaningReversed: '雖然有些許陰霾遮擋，但太陽依然存在。可能成功的時機會稍微延遲，或是你最近感到有些疲憊。',
    symbolism: ['光芒四射的太陽', '裸體幼童騎著白馬代表純真與力量', '身後的向日葵代表生命力'],
    astrology: '太陽',
  },
  {
    id: 'major_20_judgement',
    number: 20,
    titleZh: '審判',
    titleEn: 'Judgement',
    keywordsUpright: ['覺醒', '召喚', '重大決策', '釋放過去', '重生'],
    keywordsReversed: ['遲疑不決', '抗拒召喚', '悔恨過去', '缺乏自我反省', '錯失良機'],
    meaningUpright: '代表靈魂的覺醒與內在的呼喚。此時你需要做出一個決定性的選擇，釋放過去的包袱，開啟人生的全新篇章。',
    meaningReversed: '代表你正處於猶豫不決中，抗拒做出改變人生的決定，或是沉溺於過去的悔恨。需要傾聽真實的呼喚。',
    symbolism: ['大天使加百列吹響號角', '人們從棺木中站起代表重生', '背景的雪山代表絕對真理'],
    astrology: '冥王星',
  },
  {
    id: 'major_21_world',
    number: 21,
    titleZh: '世界',
    titleEn: 'The World',
    keywordsUpright: ['圓滿', '達成', '旅程結束', '整合', '自由'],
    keywordsReversed: ['未竟之業', '缺乏完成度', '遇到瓶頸', '抗拒結束', '缺乏整合'],
    meaningUpright: '代表一個大循環的完美結束與圓滿。你已經達成了階段性目標，體會到與宇宙和諧一致的自由與成就感。',
    meaningReversed: '暗示有些事情尚未完全拼湊完整，或是你正處於即將完成的最後關頭卻停滯不前。需要耐心完成最後一步。',
    symbolism: ['舞者手持雙權杖代表陰陽平衡與完美', '花環代表保護與圓滿', '四角落的頭像代表四元素的最終整合'],
    astrology: '土星',
  },
];

// Helper details for Minor Arcana generation
const suitDetails: Record<SuitType, { zh: string; element: ElementType; domain: string }> = {
  wands: { zh: '權杖', element: 'fire', domain: '熱情、行動、靈感、事業' },
  cups: { zh: '聖杯', element: 'water', domain: '情感、關係、直覺、創造力' },
  swords: { zh: '寶劍', element: 'air', domain: '思想、溝通、挑戰、決策' },
  pentacles: { zh: '錢幣', element: 'earth', domain: '物質、工作、健康、財務' },
};

const rankDetails: Record<CardRank, { zh: string; number: number }> = {
  ace: { zh: '首牌', number: 1 },
  two: { zh: '二', number: 2 },
  three: { zh: '三', number: 3 },
  four: { zh: '四', number: 4 },
  five: { zh: '五', number: 5 },
  six: { zh: '六', number: 6 },
  seven: { zh: '七', number: 7 },
  eight: { zh: '八', number: 8 },
  nine: { zh: '九', number: 9 },
  ten: { zh: '十', number: 10 },
  page: { zh: '侍從', number: 11 },
  knight: { zh: '騎士', number: 12 },
  queen: { zh: '王后', number: 13 },
  king: { zh: '國王', number: 14 },
};

// Generates correct keywords and meanings for 56 Minor Arcana
function generateMinorArcana(): TarotCard[] {
  const cards: TarotCard[] = [];
  const suits: SuitType[] = ['wands', 'cups', 'swords', 'pentacles'];
  const ranks: CardRank[] = [
    'ace', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten',
    'page', 'knight', 'queen', 'king'
  ];

  const rankMeanings: Record<CardRank, Record<SuitType, {
    uprightKeywords: string[];
    reversedKeywords: string[];
    uprightMeaning: string;
    reversedMeaning: string;
  }>> = {
    ace: {
      wands: {
        uprightKeywords: ['靈感', '新計畫', '熱情', '創造力', '行動力'],
        reversedKeywords: ['缺乏動力', '延遲', '創意受阻', '熱情消退', '錯失良機'],
        uprightMeaning: '象徵全新行動的種子。此時充滿了滿腔熱血與創意，是開啟事業或新計劃的極佳時機。',
        reversedMeaning: '暗示你的新點子缺乏實踐能量，或者由於準備不足而導致行動受阻。',
      },
      cups: {
        uprightKeywords: ['愛意萌生', '情感滿溢', '直覺', '新關係', '創造力'],
        reversedKeywords: ['情感壓抑', '人際阻礙', '直覺被忽略', '失望', '感情落空'],
        uprightMeaning: '代表情感、愛與直覺的全新開啟。此時內心豐盈，可能迎來一段深厚的新感情或創作靈感。',
        reversedMeaning: '表示情感的流動受到阻礙，可能此時你關閉了心扉，或是有一段單相思令你感到受挫。',
      },
      swords: {
        uprightKeywords: ['清晰思維', '突破', '真理', '正義', '心智力量'],
        reversedKeywords: ['思想混亂', '誤解', '偏見', '破壞性思考', '溝通障礙'],
        uprightMeaning: '象徵思維的重大突破或真相大白。你擁有清晰的理性來斬斷糾葛，做出明智的決策。',
        reversedMeaning: '提醒你此時思緒可能被憤怒或偏見遮蔽，容易做出偏激的判斷或產生嚴重的口舌誤會。',
      },
      pentacles: {
        uprightKeywords: ['新財務機會', '豐盛', '繁榮', '健康', '實質基礎'],
        reversedKeywords: ['財務延遲', '貪婪', '投資失誤', '健康警訊', '基礎不穩'],
        uprightMeaning: '代表物質或財富方面的全新起點。這是一個開展事業、買房或踏實奠定物質基礎的吉兆。',
        reversedMeaning: '暗示可能面臨財務上的小挫折、投資機會流失，或是因為過於看重金錢而忽略了靈性追求。',
      },
    },
    two: {
      wands: {
        uprightKeywords: ['規劃', '展望未來', '抉擇', '探索', '跨出舒適圈'],
        reversedKeywords: ['缺乏規劃', '猶豫不決', '安全感匱乏', '出師不利', '受限'],
        uprightMeaning: '你已經取得初步成果，正站在起點眺望遠方，規劃下一步的擴張。現在是做長遠打算的時刻。',
        reversedMeaning: '表示因為恐懼未知或規劃不周而裹足不前。此時需要多做調研，避免盲目行事。',
      },
      cups: {
        uprightKeywords: ['合作', '愛情', '和諧', '友誼', '平等連結'],
        reversedKeywords: ['關係破裂', '不平等', '溝通隔閡', '分開', '信任危機'],
        uprightMeaning: '象徵兩個人之間和諧、平等的連結。不論是愛情還是合作，雙方都擁有極佳的默契與好感。',
        reversedMeaning: '提醒你關係中可能出現失衡、爭吵或冷戰。需要注意雙方期望是否不一致。',
      },
      swords: {
        uprightKeywords: ['逃避決定', '僵局', '情感與理智衝突', '眼罩', '妥協'],
        reversedKeywords: ['打破僵局', '做出選擇', '認清真相', '資訊超載', '焦慮'],
        uprightMeaning: '代表你面臨一個棘手的兩難選擇，為了保護自己而選擇戴上眼罩逃避，導致局面陷入僵持。',
        reversedMeaning: '代表你終於決定取下眼罩，面對現實並做出決定。僵局即將被打破。',
      },
      pentacles: {
        uprightKeywords: ['平衡', '適應力', '多工處理', '財務管理', '波動'],
        reversedKeywords: ['財務超支', '失去平衡', '壓力過大', '混亂', '拆東牆補西牆'],
        uprightMeaning: '代表在變動的環境中靈活調整，例如同時處理多項事務或進行收支平衡。',
        reversedMeaning: '警示你生活或財務失去了平衡，多工處理已經讓你精疲力竭，需精簡生活。',
      },
    },
    three: {
      wands: {
        uprightKeywords: ['展望', '擴張', '船隻入港', '合作成功', '領導力'],
        reversedKeywords: ['期望落空', '合作延遲', '目光短淺', '遭遇阻礙', '退縮'],
        uprightMeaning: '代表你的計劃已經付諸實行，此時正站在高處看著船隻返航，準備收穫初步的成功。',
        reversedMeaning: '暗示出海的船隻遭遇延遲，或者你因為眼前的挫折而動搖了長遠的信念。',
      },
      cups: {
        uprightKeywords: ['慶祝', '友誼', '社群連結', '歡樂', '豐收'],
        reversedKeywords: ['過度享樂', '小團體排外', '友誼破裂', '八卦', '精力耗損'],
        uprightMeaning: '代表好友相聚、慶祝好消息的歡樂時光。社群的支持與分享會帶給你極大的情感滿足。',
        reversedMeaning: '警告你可能過度沉溺於派對享樂中，或者要注意虛假的情誼與八卦流言。',
      },
      swords: {
        uprightKeywords: ['心碎', '悲傷', '失落', '拒絕接受', '痛苦'],
        reversedKeywords: ['走出悲痛', '釋放情緒', '自我療癒', '壓抑痛苦', '傷口痊癒'],
        uprightMeaning: '象徵感情上的挫折、悲痛或深刻的失落。這是一個必須面對內心傷口、允許自己哭泣的療癒過程。',
        reversedMeaning: '代表你開始放下悲傷，尋求心靈重建。雖然傷口仍在，但痛苦已經開始減輕。',
      },
      pentacles: {
        uprightKeywords: ['團隊合作', '專業技能', '協同效應', '學習成果', '建造'],
        reversedKeywords: ['缺乏溝通', '合作不順', '技術不足', '態度傲慢', '效率低下'],
        uprightMeaning: '代表多人合作、各司其職的正面狀態。尊重彼此的專業技能，能順利建構穩固的成果。',
        reversedMeaning: '暗示團隊內部分工混亂、溝通不良，或者有人不願意遵循共同的標準。',
      },
    },
    four: {
      wands: {
        uprightKeywords: ['慶祝', '和諧家庭', '穩定基礎', '避風港', '歸屬感'],
        reversedKeywords: ['家庭矛盾', '基礎不穩', '缺乏安全感', '搬遷不順', '表面和諧'],
        uprightMeaning: '代表穩固的家庭基礎、溫馨的聚會與階段性成就的慶祝。你感到安全與幸福。',
        reversedMeaning: '暗示表面雖然祥和，但內部存在著小矛盾或缺乏歸屬感。需要好好溝通。',
      },
      cups: {
        uprightKeywords: ['冷淡', '退縮', '錯失機會', '倦怠', '沉思'],
        reversedKeywords: ['重新投入', '接受機會', '打破倦怠', '重新出發', '振作'],
        uprightMeaning: '你可能對眼前的機會感到倦怠與不屑一顧，沉溺在自己的思緒中，忽略了身邊的新可能。',
        reversedMeaning: '代表你決定打破消極的狀態，伸出雙手接受眼前的禮物，重新投入生活。',
      },
      swords: {
        uprightKeywords: ['休息', '修復', '退隱', '平靜思緒', '暫停行動'],
        reversedKeywords: ['重新振作', '失眠焦慮', '被迫行動', '重回戰場', '精疲力竭'],
        uprightMeaning: '此時是給大腦與身體放假的時間。暫時放下繁重的事務，通過睡眠與冥想來修復受損的能量。',
        reversedMeaning: '代表休整結束，你準備重新投入繁忙的工作中。也可能是警告你仍未充分休息就急於前進。',
      },
      pentacles: {
        uprightKeywords: ['守財', '安全感', '控制欲', '保守', '拒絕改變'],
        reversedKeywords: ['財務流失', '願意分享', '過度揮霍', '防線崩潰', '大方'],
        uprightMeaning: '代表你牢牢守住現有的資源與地位，但過度的防備與保守可能讓你失去了成長的機會。',
        reversedMeaning: '代表你開始放開緊握的手，願意與人分享資源，但也要注意是否出現了財務超支的狀況。',
      },
    },
    five: {
      wands: {
        uprightKeywords: ['競爭', '衝突', '混亂', '腦力激盪', '意見分歧'],
        reversedKeywords: ['達成共識', '逃避衝突', '內部分裂', '惡性競爭', '和解'],
        uprightMeaning: '代表多方勢力相互競爭、意見紛紜的混亂局面。此時需要冷靜，並將衝突轉化為建設性的腦力激盪。',
        reversedMeaning: '暗示大家妥協以維持表面和平，或是惡性競爭的加劇。有時也代表混亂即將結束。',
      },
      cups: {
        uprightKeywords: ['悲傷', '專注失落', '失望', '忽略正面力量', '遺憾'],
        reversedKeywords: ['接受現實', '看到希望', '尋求支持', '走出陰霾', '破繭重生'],
        uprightMeaning: '你把目光過度鎖定在地上打翻的三杯水，因而陷入深深的懊悔，卻忽略了身後依然站立的兩杯水。',
        reversedMeaning: '代表你終於轉過身來，看見還擁有的美好，並跨過悲傷的河流，迎向未來。',
      },
      swords: {
        uprightKeywords: ['贏了戰役輸了戰爭', '背叛', '自私自利', '敵意', '損人利己'],
        reversedKeywords: ['兩敗俱傷', '揭發陰謀', '和解', '懊悔', '放下恩怨'],
        uprightMeaning: '你可能用強硬或不光彩的手段贏得了爭端，但卻給人際關係帶來了長遠的破壞，代價高昂。',
        reversedMeaning: '暗示一場無意義的衝突帶來兩敗俱傷的結局，或者是背叛行徑曝光。你需要從中汲取教訓。',
      },
      pentacles: {
        uprightKeywords: ['財務危機', '孤立無援', '健康問題', '貧困', '匱乏'],
        reversedKeywords: ['財務好轉', '獲得救援', '重拾信心', '健康恢復', '走出困境'],
        uprightMeaning: '代表面臨物質匱乏或情感寒冬。此時你可能感到被排斥在溫暖的教堂之外，承受著孤單與壓力。',
        reversedMeaning: '預示最艱難的時刻已經過去，你將獲得實質的援助，或者財務與健康狀況正逐步改善。',
      },
    },
    six: {
      wands: {
        uprightKeywords: ['凱旋', '榮譽', '眾人矚目', '成就感', '自信'],
        reversedKeywords: ['名譽受損', '延遲成功', '表面光鮮', '自負', '缺乏支持'],
        uprightMeaning: '代表你的努力得到了公眾的認可，獲得了期待已久的榮耀與勝利，受到眾人的讚許。',
        reversedMeaning: '可能遭遇名譽上的小挫折，或是勝利的果實被他人奪走。注意不要過於驕傲自負。',
      },
      cups: {
        uprightKeywords: ['童年回憶', '溫馨照顧', '純真情誼', '懷舊', '無私餽贈'],
        reversedKeywords: ['沉溺過去', '面對現實', '告別童年', '思想成熟', '懷舊成疾'],
        uprightMeaning: '充滿了溫馨與安全感。這張牌代表無私的關懷、舊友重逢、或是童年美好記憶帶來的力量。',
        reversedMeaning: '提醒你不要過度活在對過去的幻想中，是時候抬頭面對真實的成人世界與挑戰了。',
      },
      swords: {
        uprightKeywords: ['渡過難關', '低調前行', '尋求庇護', '悲傷的旅行', '轉變期'],
        reversedKeywords: ['進退維谷', '困境依舊', '拒絕改變', '旅途受阻', '風波再起'],
        uprightMeaning: '雖然心情依然沉重，但你正乘著小船駛向平靜的彼岸。這是一段低調療傷、逐漸遠離風暴的過渡期。',
        reversedMeaning: '暗示你企圖逃離困境卻被絆住，或是企圖解決問題的方案不夠徹底，風波隨時可能復發。',
      },
      pentacles: {
        uprightKeywords: ['慷慨施予', '慈善', '資源分配', '贊助', '感恩'],
        reversedKeywords: ['不公的施捨', '權力交易', '債務糾紛', '自私', '表面慷慨'],
        uprightMeaning: '代表資源的平衡分配。有能力者慷慨給予，需要幫助者心懷感恩地接受，形成良好的互動循環。',
        reversedMeaning: '警示有目的的施捨，或是關係中帶有控制性質的經濟資助。也要注意債務與合約糾紛。',
      },
    },
    seven: {
      wands: {
        uprightKeywords: ['捍衛立場', '堅守防線', '勇氣', '面對挑戰', '不妥協'],
        reversedKeywords: ['防線崩潰', '退縮', '精疲力竭', '妥協', '力不從心'],
        uprightMeaning: '你正站在高處，面對來自下方的多重挑戰。此時唯有堅定信念，毫不退縮地捍衛自己的立場，才能取得勝利。',
        reversedMeaning: '代表你被重重壓迫打擊得無力招架，萌生退意。可能需要重新評估堅守的價值是否值得。',
      },
      cups: {
        uprightKeywords: ['選擇過多', '白日夢', '幻象', '誘惑', '缺乏焦點'],
        reversedKeywords: ['認清現實', '做出明智選擇', '消除幻覺', '腳踏實地', '明確目標'],
        uprightMeaning: '擺在你面前的選擇看似繁多且誘人，但大多只是空中樓閣或藏有危機。請收起不切實際的幻想，尋找真實的目標。',
        reversedMeaning: '你已經看穿了那些虛幻的泡泡，決定回歸現實，腳踏實地地做出一個實質的決策。',
      },
      swords: {
        uprightKeywords: ['獨自行動', '逃避正面衝突', '策略', '隱瞞', '小聰明'],
        reversedKeywords: ['詭計穿幫', '認清事實', '正面應對', '良心譴責', '尋求協助'],
        uprightMeaning: '你試圖避開人群與正面衝突，依靠個人策略或小聰明帶走成果。這需要承擔一定的道德風險與孤立。',
        reversedMeaning: '暗示秘密行動曝光，或是依靠小聰明投機取巧的方法失效，必須站出來正面承擔責任。',
      },
      pentacles: {
        uprightKeywords: ['評估成果', '耐心等待', '長遠投資', '思考下一步', '收穫前夕'],
        reversedKeywords: ['缺乏耐心', '投資無效', '努力付諸流水', '停滯不前', '焦慮'],
        uprightMeaning: '你已經付出了辛勤的勞動，此時正扶著鋤頭，耐心地看著發芽的果實，評估下一個階段的調整。',
        reversedMeaning: '暗示你對目前的進度感到沮喪與不耐煩，或是因為先前的規劃有誤而導致努力收效甚微。',
      },
    },
    eight: {
      wands: {
        uprightKeywords: ['快速發展', '訊息傳遞', '旅行', '行動一致', '順水推舟'],
        reversedKeywords: ['混亂延遲', '阻礙不前', '衝動壞事', '溝通中斷', '失控'],
        uprightMeaning: '代表事情進展神速，障礙已經清除。訊息像飛行的箭一樣傳播，是採取迅速行動的黃金時機。',
        reversedMeaning: '暗示計劃因突發干擾而陷入混亂或延誤，也可能是警告你行事過於衝動，欲速則不達。',
      },
      cups: {
        uprightKeywords: ['追尋新路徑', '捨棄舊好', '探索靈性', '失望轉移', '前行'],
        reversedKeywords: ['拒絕放棄', '重回舊關係', '害怕未知', '隨波逐流', '原地踏步'],
        uprightMeaning: '你主動轉身離開已經建構好的成果（即使它看似豐盈），因為你意識到物質和現狀已無法填補靈魂的空虛。',
        reversedMeaning: '代表你雖然感到不滿足，但仍害怕踏入未知的黑暗旅程，選擇留在原地勉強維持現狀。',
      },
      swords: {
        uprightKeywords: ['自我束縛', '受困幻覺', '無能為力', '自我懷疑', '限制'],
        reversedKeywords: ['掙脫束縛', '重獲自由', '看清盲點', '克服恐懼', '振作'],
        uprightMeaning: '你被布條蒙眼、被長劍包圍，感覺動彈不得。但實際上繩索很鬆，只要你願意張開眼睛，就能輕易走出來。',
        reversedMeaning: '這是一張解放的牌。你開始掙脫自我設限的思維枷鎖，認清事實，採取主動重獲掌控權。',
      },
      pentacles: {
        uprightKeywords: ['專注工作', '精益求精', '工匠精神', '技能養成', '踏實積累'],
        reversedKeywords: ['工作怠惰', '缺乏品質', '投機取巧', '缺乏耐心', '職業倦怠'],
        uprightMeaning: '你正心無旁騖地雕刻著每一枚錢幣，代表專注於工作細節、不斷磨練技能的踏實成長階段。',
        reversedMeaning: '提醒你可能對日常工作產生了強烈的倦怠感，或是行事流於敷衍、投機取巧而影響了成果品質。',
      },
    },
    nine: {
      wands: {
        uprightKeywords: ['堅韌', '最後的考驗', '防備心', '持久戰', '受傷的戰士'],
        reversedKeywords: ['筋疲力竭', '防守崩潰', '拒絕堅持', '逃避責任', '投降'],
        uprightMeaning: '即使身上帶著傷，你依然手握木棍，堅定地守候在防線前。勝利就在最後一步，請再堅持一下。',
        reversedMeaning: '你已經感到筋疲力竭，無法再承受任何防禦的壓力。此時也許需要退下休息，而非硬撐。',
      },
      cups: {
        uprightKeywords: ['願望成真', '物質滿足', '得意洋洋', '享樂', '自我陶醉'],
        reversedKeywords: ['貪婪無厭', '物質空虛', '自滿引來反感', '享樂過度', '期望落空'],
        uprightMeaning: '這是一張心想事成的「願望牌」。不論在物質還是感官上，你都獲得了極大的滿足與安全感。',
        reversedMeaning: '雖然外表光鮮，但內心感到一絲空虛。可能你沉溺於短暫的感官刺激，卻忽略了長遠的內在快樂。',
      },
      swords: {
        uprightKeywords: ['焦慮', '噩夢', '失眠', '過度擔憂', '精神折磨'],
        reversedKeywords: ['走出陰霾', '噩夢結束', '尋求協助', '認清擔憂多餘', '釋放壓力'],
        uprightMeaning: '半夜從噩夢中驚醒，雙手掩面。代表你正承受著巨大的思想壓力、焦慮與失眠，大多是自己嚇自己。',
        reversedMeaning: '最深沈的黑夜即將過去，你開始意識到許多擔憂是多餘的，焦慮的情緒正逐漸得到緩解。',
      },
      pentacles: {
        uprightKeywords: ['獨立自主', '物質豐盈', '優雅自得', '享受成果', '自給自足'],
        reversedKeywords: ['財務依賴', '虛榮心', '安全感匱乏', '失去自由', '外強中乾'],
        uprightMeaning: '你憑藉著智慧與獨立，在美麗的莊園中享受豐盛的物質生活，氣質優雅，内心平靜自得。',
        reversedMeaning: '暗示你可能過於追求虛榮與外在包裝，或是為了物質利益而犧牲了個人自由與獨立。',
      },
    },
    ten: {
      wands: {
        uprightKeywords: ['負擔沉重', '壓力大', '責任', '精疲力竭', '咬牙堅持'],
        reversedKeywords: ['釋放壓力', '過勞倒下', '拒絕承擔', '尋求分擔', '崩潰'],
        uprightMeaning: '你獨自抱著十根沉重的木棍艱難前行。代表你承擔了超出負荷的責任與壓力，需要尋求分擔。',
        reversedMeaning: '可能你終於選擇放下一些包袱、尋求他人分擔；或者是壓力已經累積到臨界點，面臨身體垮掉的危機。',
      },
      cups: {
        uprightKeywords: ['家庭美滿', '情感圓滿', '和平喜悅', '歸屬感', '天倫之樂'],
        reversedKeywords: ['家庭衝突', '表面和平', '情感破裂', '格格不入', '期望落空'],
        uprightMeaning: '彩虹高掛，一家人歡慶共舞。代表情感關係的最高境界——和諧、美滿、充滿愛與歸屬感。',
        reversedMeaning: '代表家庭或親密關係中出現了裂痕，或是你感到與身邊的人格格不入，缺乏真實的認同感。',
      },
      swords: {
        uprightKeywords: ['谷底', '慘痛結束', '背水一戰', '釋放', '背叛'],
        reversedKeywords: ['置之死地而後生', '緩慢復原', '避免滅頂', '拒絕接受結局', '痛苦延續'],
        uprightMeaning: '十隻劍插在背上。代表事情已經慘烈到了極點，不會再更糟了。這是一個痛苦的終結，但也意味著你可以從谷底重新出發。',
        reversedMeaning: '最致命的打擊已經過去，曙光初現。你正處於極度虛弱但開始緩慢康復、置之死地而後生的階段。',
      },
      pentacles: {
        uprightKeywords: ['家族傳承', '財務巔峰', '穩固根基', '長遠繁榮', '社會認同'],
        reversedKeywords: ['家族矛盾', '遺產糾紛', '財務崩潰', '短期短視', '失去傳承'],
        uprightMeaning: '代表物質生活的最高巔峰，不僅個人富足，更能惠及家人與後代，建立長遠穩固的傳承與安全感。',
        reversedMeaning: '暗示可能面臨家族遺產糾紛、觀念代溝，或是因為追求短期投機而動搖了長遠的經濟基石。',
      },
    },
    page: {
      wands: {
        uprightKeywords: ['新訊息', '熱情探索', '大膽嘗試', '信使', '探險精神'],
        reversedKeywords: ['缺乏熱情', '八卦流言', '行動遲緩', '三分鐘熱度', '幼稚'],
        uprightMeaning: '一個充滿熱情與好奇心的年輕靈魂。此時適合抱著學習的態度，勇敢嘗試新事物，展開冒險。',
        reversedMeaning: '警告你可能做事只有三分鐘熱度，缺乏持久的決心，或者收到令人沮喪的延遲消息。',
      },
      cups: {
        uprightKeywords: ['直覺靈感', '情感表達', '藝術天分', '好消息', '溫柔體貼'],
        reversedKeywords: ['情緒化', '逃避現實', '直覺受阻', '虛假好意', '幼稚病'],
        uprightMeaning: '代表一個情感細膩、充滿藝術細胞與好奇心的角色。這是一張帶來溫馨聚會或情感好消息的牌。',
        reversedMeaning: '提醒你可能陷入過度情緒化、玻璃心或不切實際的幻想中。需要腳踏實地。',
      },
      swords: {
        uprightKeywords: ['警惕', '好奇心', '蒐集資訊', '心智敏銳', '實習生'],
        reversedKeywords: ['口舌是非', '打探隱私', '防備心過重', '言行輕率', '資訊混亂'],
        uprightMeaning: '代表你正保持高度警惕，像實習生一樣積極蒐集資訊、學習分析。準備好迎接心智上的挑戰。',
        reversedMeaning: '注意可能捲入口舌是非、八卦流言或網路爭端中。言多必失，需謹慎發言。',
      },
      pentacles: {
        uprightKeywords: ['好學', '腳踏實地', '實習機會', '儲蓄計劃', '踏實起步'],
        reversedKeywords: ['缺乏自律', '學習怠惰', '財務浪費', '短視近利', '計畫流產'],
        uprightMeaning: '代表一個好學、踏實、願意從小事做起的年輕人。這是一個規劃長遠儲蓄或學業新起點的好時機。',
        reversedMeaning: '暗示缺乏專注力與自律精神，容易被眼前的享樂誘惑而荒廢了學業或事業基礎。',
      },
    },
    knight: {
      wands: {
        uprightKeywords: ['衝勁十足', '勇敢前行', '旅行', '熱情洋溢', '急躁'],
        reversedKeywords: ['魯莽行事', '受挫停滯', '脾氣暴躁', '方向迷失', '欲速則不達'],
        uprightMeaning: '代表狂熱、充滿行動力的能量。像衝鋒的戰士，你迫不及待想要征服目標。保持動力但注意腳下。',
        reversedMeaning: '警告你行事過於魯莽、缺乏耐心，容易因為一時衝動而招致不必要的失敗。',
      },
      cups: {
        uprightKeywords: ['浪漫追求', '白馬王子', '情感邀約', '藝術追求', '直覺引導'],
        reversedKeywords: ['情感操縱', '虛情假意', '情緒化退縮', '多愁善感', '不切實際'],
        uprightMeaning: '一位優雅的騎士手持聖杯緩步前來。代表溫柔的情感表白、浪漫的邀請，或是跟隨直覺與藝術靈感前進。',
        reversedMeaning: '小心遇到情感騙子或過度善變的情緒操縱者。也要注意自己是否陷入多愁善感的泥淖中。',
      },
      swords: {
        uprightKeywords: ['迅速行動', '銳不可擋', '心智挑戰', '直言不諱', '勇往直前'],
        reversedKeywords: ['橫衝直撞', '言詞傷人', '缺乏策略', '精疲力竭', '衝突加劇'],
        uprightMeaning: '代表狂風暴雨般的迅速行動與智力碰撞。你無所畏懼地衝向目標，用理智剖析一切。',
        reversedMeaning: '警示你此時可能行事過於毛躁、不顧後果，或是言詞尖酸刻薄，給他人帶來傷害。',
      },
      pentacles: {
        uprightKeywords: ['踏實穩重', '勤奮負責', '守信', '按部就班', '保本'],
        reversedKeywords: ['思想保守', '停滯不前', '職業倦怠', '缺乏遠見', '固執'],
        uprightMeaning: '代表所有騎士中最穩健的一位。他緩步前進，按部就班，承擔責任，是值得信賴的合作夥伴。',
        reversedMeaning: '提醒你可能陷入了日復一日的單調規律中，思想變得僵化、缺乏創新與活力。',
      },
    },
    queen: {
      wands: {
        uprightKeywords: ['自信有魅力', '熱情大方', '生命力', '社交焦點', '勇敢'],
        reversedKeywords: ['虛榮嫉妒', '情緒暴躁', '過度干涉', '失去自信', '樹敵'],
        uprightMeaning: '代表一位熱情、自信、充滿個人魅力且樂於助人的女性形象。她的存在就像向日葵一樣溫暖人心。',
        reversedMeaning: '暗示可能產生嫉妒、虛榮或過度干涉他人生活的傾向。需要注意情緒管理。',
      },
      cups: {
        uprightKeywords: ['同理心', '溫柔滋養', '直覺敏銳', '情感支持', '藝術天分'],
        reversedKeywords: ['過度情緒化', '依賴性強', '玻璃心', '情感勒索', '沉溺幻想'],
        uprightMeaning: '代表溫柔、慈悲、同理心極強的母親形象。她能敏銳感知你的痛苦，提供無條件的情感支持。',
        reversedMeaning: '警告你可能過於敏感、情緒起伏不定，或者有用情感綁架他人、自我過度委屈的傾向。',
      },
      swords: {
        uprightKeywords: ['理智冷靜', '敏銳觀察', '獨立自主', '清晰溝通', '實事求是'],
        reversedKeywords: ['冷酷無情', '尖酸刻薄', '偏執孤立', '悲觀主義', '防備心過重'],
        uprightMeaning: '代表一位冷靜、理智、高智商且說話一針見血的獨立女性。她能穿透迷霧看清事實。',
        reversedMeaning: '警告你此時可能顯得過於冷酷無情、說話帶刺，或是用厚厚的防備心將自己與他人隔絕。',
      },
      pentacles: {
        uprightKeywords: ['慷慨滋養', '家庭打理', '物質安全', '優雅踏實', '繁榮'],
        reversedKeywords: ['財務焦慮', '過度控制', '疏於照顧', '虛榮浪費', '基礎動搖'],
        uprightMeaning: '代表一位踏實、慷慨、善於理財且將生活與家庭打理得井井有條的溫暖女性。',
        reversedMeaning: '暗示你目前可能深陷財務焦慮，或是為了維持表面的安逸而承受著巨大壓力。',
      },
    },
    king: {
      wands: {
        uprightKeywords: ['領導力', '遠見卓識', '熱情決策', '企業家精神', '大膽'],
        reversedKeywords: ['專制獨裁', '脾氣暴躁', '衝動壞事', '缺乏耐性', '剛愎自用'],
        uprightMeaning: '代表一位成熟、有遠見、充滿行動力且具備強大領導魅力的決策者。他的熱情能感召眾人。',
        reversedMeaning: '警示可能出現專制獨裁、剛愎自用、聽不進他人意見的負面狀態，容易衝動做錯決定。',
      },
      cups: {
        uprightKeywords: ['情感成熟', '沉穩內斂', '包容力', '外交手腕', '慷慨'],
        reversedKeywords: ['情感操縱', '雙重人格', '情緒失控', '冷漠無情', '缺乏信用'],
        uprightMeaning: '代表一位情感極為成熟、沉穩、富有包容力且擅長調和矛盾的導師或長輩。',
        reversedMeaning: '小心遇到表面溫和但私下進行情感勒索與操縱的人，或者要注意自己內在的情緒風暴。',
      },
      swords: {
        uprightKeywords: ['權威理智', '正義法律', '真理化身', '高超心智', '冷靜剖析'],
        reversedKeywords: ['專制殘酷', '強權壓迫', '思維偏執', '言詞帶刺', '冷酷無情'],
        uprightMeaning: '代表冷靜、公正、掌握絕對理智與法律知識的權威人物。他以真理與邏輯為判斷依據。',
        reversedMeaning: '警告你可能遭遇了專制、不講情理的壓迫，或是你的理智變成了冷酷無情的暴力。',
      },
      pentacles: {
        uprightKeywords: ['富足成功', '商業帝國', '穩健繁榮', '值得信賴', '大師級成果'],
        reversedKeywords: ['貪婪頑固', '財務危機', '守財奴', '缺乏誠信', '物質至上'],
        uprightMeaning: '代表物質成功的頂峰。一位穩健、務實、值得信賴的商業領袖，象徵著安全感與長遠繁榮。',
        reversedMeaning: '警示過度看重金錢物質、吝嗇固執，或是因為商業決策失誤而面臨重大的財務風險。',
      },
    },
  };

  suits.forEach((suit) => {
    const suitInfo = suitDetails[suit];
    ranks.forEach((rank) => {
      const rankInfo = rankDetails[rank];
      const meanings = rankMeanings[rank][suit];
      const id = `minor_${suit}_${rank}`;
      const titleZh = `${suitInfo.zh}${rankInfo.zh}`;
      const titleEn = `${rank.charAt(0).toUpperCase() + rank.slice(1)} of ${suit.charAt(0).toUpperCase() + suit.slice(1)}`;

      cards.push({
        id,
        number: rankInfo.number,
        arcana: 'minor',
        suit,
        rank,
        titleZh,
        titleEn,
        keywordsUpright: meanings.uprightKeywords,
        keywordsReversed: meanings.reversedKeywords,
        meaningUpright: meanings.uprightMeaning,
        meaningReversed: meanings.reversedMeaning,
        symbolism: [`代表${suitInfo.zh}的${suitInfo.element}元素能量`, `${suitInfo.domain}的象徵`],
        element: suitInfo.element,
        imageUrl: `/images/cards/${id}.png`,
      });
    });
  });

  return cards;
}

const allCards: TarotCard[] = [
  ...majorArcanaData.map(c => ({
    ...c,
    arcana: 'major' as ArcanaType,
    imageUrl: `/images/cards/${c.id}.png`,
  })),
  ...generateMinorArcana(),
];

export const tarotCards: TarotCard[] = allCards;
