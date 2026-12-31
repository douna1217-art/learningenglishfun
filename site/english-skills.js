/* English Skills 英语专项练习 (sight words, grammar, vocabulary, reading skills): one place for the English practice beyond the books.
   Pick one of four parts, then a grade card (K–6), then a level. Each part remembers its own grade (localStorage "lef_skills_grades"):
     🔤 Sight Words 高频词 (K–3 only: the sight-word lessons the site already has, opened as before)
     🌱 Vocabulary 词汇   🏭 Grammar 语法   🔍 Reading Skills 阅读理解
   A part is split into units (workshops) and levels, by the California Common Core standards. A level that is ready opens in the
   reader frame like the math games; the others show "Coming soon". The recommended next level gets a yellow ring.
   Stars per level come from the level's page, kept in localStorage "lef_skills_v1" = {lv: {id: {best, plays, last, seen, ...}}}.
   The home page button shows the sight-words count (K–3) or the English Skills stars (4–6).
   EnglishSkills.open(), .home(), .refresh(), .stars(), .levels(), .catalog
   Written for old Android WebViews: no optional chaining, no spread, no Object.assign. */
(function (root) {
  "use strict";
  var doc = root.document;
  var GRADES = ["Kindergarten", "Grade 1", "Grade 2", "Grade 3", "Grade 4", "Grade 5", "Grade 6"];
  var SHORT = { Kindergarten: "K", "Grade 1": "1", "Grade 2": "2", "Grade 3": "3", "Grade 4": "4", "Grade 5": "5", "Grade 6": "6" };
  var PARTS = [
    { id: "sight", e: "🔤", en: "Sight Words", zh: "高频词", c: ["#BBAAFF", "#6C4BD8"], upTo: 3 },
    { id: "vocab", e: "🌱", en: "Vocabulary", zh: "词汇", c: ["#B6EBC8", "#1F8F55"] },
    { id: "grammar", e: "🏭", en: "Grammar", zh: "语法", c: ["#FFD3B0", "#D9621A"] },
    { id: "reading", e: "🔍", en: "Reading Skills", zh: "阅读理解", c: ["#BFE0FF", "#2F6FD6"] },
  ];
  // [unit name, 中文, [[level id, name, 中文, file or null], ...]]
  var CATALOG = {
    // Kindergarten: the whole plan is on the page (tools/english_levels/kindergarten-plan.md); a level opens when it has a file
    "Kindergarten": {
      grammar: [
        ["Naming words", "名词", [["k-nouns-people-animals", "People & animals", "人和动物的名称", "english/k-nouns-people-animals.html"], ["k-nouns-things-places", "Things & places", "东西和地方的名称", "english/k-nouns-things-places.html"]]],
        ["Action words", "动词", [["k-verbs", "Action words", "表示动作的词", "english/k-verbs.html"], ["k-nouns-verbs", "Who can do it?", "谁会做什么（can）", "english/k-nouns-verbs.html"]]],
        ["One & many", "单数和复数", [["k-plural-s", "Add s", "一个和多个：加 s", "english/k-plural-s.html"], ["k-plural-es", "Add es", "一个和多个：加 es", "english/k-plural-es.html"]]],
        ["Question words", "疑问词", [["k-who-what", "Who? What?", "问人、问东西", "english/k-who-what.html"], ["k-where-when", "Where? When?", "问地方、问时间", "english/k-where-when.html"], ["k-why-how", "Why? How?", "问原因、问方法", "english/k-why-how.html"]]],
        ["Prepositions", "介词", [["k-in-out", "in, out", "里面和外面", "english/k-in-out.html"], ["k-on-off-by", "on, off, by", "上面、离开、旁边", "english/k-on-off-by.html"], ["k-to-from", "to, from", "到哪里去、从哪里来", "english/k-to-from.html"], ["k-for-with", "for, with", "给谁、和谁一起", "english/k-for-with.html"]]],
        ["Whole sentences", "完整的句子", [["k-whole-sentence", "A whole sentence", "谁 + 做什么", "english/k-whole-sentence.html"], ["k-longer-sentence", "Make it longer", "把句子变长", "english/k-longer-sentence.html"]]],
        ["Capitals & end marks", "大写和句末标点", [["k-capital-first", "Big letter first", "句首第一个字母大写", "english/k-capital-first.html"], ["k-capital-i", "I is always big", "“我”永远写大写 I", "english/k-capital-i.html"], ["k-end-marks", "The marks . ? !", "认识句号、问号、感叹号", "english/k-end-marks.html"]]],
      ],
    },
    "Grade 1": {
      grammar: [
        ["Nouns", "名词", [["g1-common-nouns", "Common nouns", "普通名词", "english/g1-common-nouns.html"], ["g1-proper-nouns", "Proper nouns: names of people", "专有名词：人名的大写", "english/g1-proper-nouns.html"], ["g1-possessive-nouns", "Possessive nouns: whose is it?", "名词所有格：是谁的？", "english/g1-possessive-nouns.html"]]],
        ["Nouns with verbs", "名词和动词搭配", [["g1-plural-nouns", "Singular & plural nouns", "单数名词和复数名词（s, es）", "english/g1-plural-nouns.html"], ["g1-noun-verb-match", "He hops, we hop", "名词和动词搭配", "english/g1-noun-verb-match.html"]]],
        ["Pronouns", "代词", [["g1-subject-pronouns", "I, you, he, she, it, we, they", "人称代词（主格）", "english/g1-subject-pronouns.html"], ["g1-object-pronouns", "me, him, her, it, us, them", "人称代词（宾格）", "english/g1-object-pronouns.html"], ["g1-possessive-pronouns", "my, your, his, her, its, our, their", "物主代词", "english/g1-possessive-pronouns.html"], ["g1-indefinite-pronouns", "everyone, someone, nothing", "不定代词", "english/g1-indefinite-pronouns.html"]]],
        ["Past & future", "过去和将来", [["g1-past-ed", "Past tense with ed", "过去式：加 ed", "english/g1-past-ed.html"], ["g1-future-will", "Future tense with will", "将来时：will", "english/g1-future-will.html"]]],
        ["Words before nouns", "名词前面的词", [["g1-adjectives", "Adjectives", "形容词", "english/g1-adjectives.html"], ["g1-articles", "a, an, the", "冠词", "english/g1-articles.html"], ["g1-this-that", "this, that, these, those", "指示词", "english/g1-this-that.html"]]],
        ["Prepositions", "介词", [["g1-prepositions-place", "Prepositions: where?", "表示地点和方向的介词", "english/g1-prepositions-place.html"], ["g1-prepositions-time", "Prepositions: when?", "表示时间的介词", "english/g1-prepositions-time.html"]]],
        ["Conjunctions", "连词", [["g1-and-or-but", "Joining words: and, or, but", "用 and, or, but 连接单词", "english/g1-and-or-but.html"], ["g1-because-so", "because and so", "原因和结果", "english/g1-because-so.html"]]],
        ["Kinds of sentences", "句子的种类", [["g1-telling-asking", "Telling & asking sentences", "陈述句和疑问句", "english/g1-telling-asking.html"], ["g1-commands-exclamations", "Commands & exclamations", "祈使句和感叹句", "english/g1-commands-exclamations.html"], ["g1-grow-sentences", "Growing & joining sentences", "扩写和连接句子", "english/g1-grow-sentences.html"]]],
        ["Dates & lists", "日期和列举", [["g1-dates", "Capitals & commas in dates", "日期的大写和逗号", "english/g1-dates.html"], ["g1-list-commas", "Commas in a list", "列举中的逗号", "english/g1-list-commas.html"]]],
      ],
    },
    "Grade 2": {
      grammar: [
        ["Nouns", "名词", [["g2-collective-nouns", "Collective nouns", "集合名词", "english/g2-collective-nouns.html"], ["g2-irregular-plurals", "Irregular plural nouns", "不规则复数名词", "english/g2-irregular-plurals.html"]]],
        ["Reflexive pronouns", "反身代词", [["g2-reflexive-pronouns-1", "Reflexive pronouns: one", "反身代词（单数）", "english/g2-reflexive-pronouns-1.html"], ["g2-reflexive-pronouns-2", "Reflexive pronouns: more than one", "反身代词（复数）", "english/g2-reflexive-pronouns-2.html"]]],
        ["Irregular past tense verbs", "不规则动词的过去式", [["g2-irregular-past-1", "Irregular past tense: a new vowel", "不规则过去式（元音变化）", "english/g2-irregular-past-1.html"], ["g2-irregular-past-2", "Irregular past tense: very different words", "不规则过去式（变化较大的词）", "english/g2-irregular-past-2.html"]]],
        ["Adjectives & adverbs", "形容词和副词", [["g2-adjectives-adverbs", "What adjectives and adverbs describe", "形容词和副词各修饰什么", "english/g2-adjectives-adverbs.html"], ["g2-choose-adjective-adverb", "Adjective or adverb?", "选用形容词还是副词", "english/g2-choose-adjective-adverb.html"]]],
        ["Simple sentences", "简单句", [["g2-complete-sentences", "Complete sentences", "完整的句子", "english/g2-complete-sentences.html"], ["g2-expand-sentences", "Expanding sentences", "扩写句子", "english/g2-expand-sentences.html"]]],
        ["Rearranging & joining sentences", "重组和连接句子", [["g2-rearrange-sentences", "Rearranging sentences", "调整句子的词序", "english/g2-rearrange-sentences.html"], ["g2-compound-sentences", "Compound sentences with and, but", "并列句（and, but）", "english/g2-compound-sentences.html"]]],
        ["Capitals & commas", "大写和逗号", [["g2-capitals-places", "Capital letters: names of places", "地名的大写", "english/g2-capitals-places.html"], ["g2-capitals-holidays-products", "Capital letters: holidays & products", "节日和产品名称的大写", "english/g2-capitals-holidays-products.html"], ["g2-letter-commas", "Commas in letters", "书信中的逗号", "english/g2-letter-commas.html"]]],
        ["Apostrophes", "撇号", [["g2-contractions-1", "Contractions with am, is, are", "缩写形式（am, is, are）", "english/g2-contractions-1.html"], ["g2-contractions-2", "Contractions with not", "缩写形式（not）", "english/g2-contractions-2.html"], ["g2-singular-possessives", "’s for one owner", "名词所有格（单数）", "english/g2-singular-possessives.html"]]],
        ["Spelling & dictionary", "拼写和查字典", [["g2-spelling-ge-dge", "Spelling: ge or dge", "拼写规律：ge 和 dge", "english/g2-spelling-ge-dge.html"], ["g2-spelling-oi-oy", "Spelling: oi or oy", "拼写规律：oi 和 oy", "english/g2-spelling-oi-oy.html"], ["g2-dictionary", "Checking spelling in a dictionary", "查字典检查拼写", "english/g2-dictionary.html"]]],
      ],
    },
    "Grade 3": {
      grammar: [
        ["Parts of Speech", "词性", [["g3-parts-of-speech", "Nouns, verbs, adjectives & more", "名词、代词、动词、形容词、副词", "english/g3-parts-of-speech.html"]]],
        ["Nouns", "名词", [["g3-plurals", "Plurals", "名词的规则复数和不规则复数", "english/g3-plurals.html"], ["g3-abstract-nouns", "Concrete & abstract nouns", "具体名词和抽象名词", "english/g3-abstract-nouns.html"]]],
        ["Verbs", "动词", [["g3-irregular-verbs", "Regular & irregular verbs", "规则和不规则动词", "english/g3-irregular-verbs.html"], ["g3-verb-tenses", "Past, present & future", "一般过去时、一般现在时、一般将来时", "english/g3-verb-tenses.html"]]],
        ["Agreement", "一致关系", [["g3-subject-verb", "Subject–verb agreement", "主谓一致", "english/g3-subject-verb.html"], ["g3-pronoun-agreement", "Pronoun agreement", "代词一致", "english/g3-pronoun-agreement.html"]]],
        ["Comparatives & superlatives", "比较级和最高级", [["g3-comparatives", "Comparing words", "比较级和最高级", "english/g3-comparatives.html"]]],
        ["Sentences", "句子结构", [["g3-conjunctions", "Joining words: and, but, or, so", "并列连词", "english/g3-conjunctions.html"], ["g3-conjunctions-2", "Joining words: because, when, if", "从属连词", "english/g3-conjunctions-2.html"], ["g3-sentence-types", "Simple, compound & complex sentences", "简单句、并列句、复合句", "english/g3-sentence-types.html"]]],
        ["Capitals, punctuation & spelling", "大写、标点和拼写", [["g3-title-capitals", "Capital letters in titles", "标题的大写规则", "english/g3-title-capitals.html"], ["g3-address-commas", "Commas in addresses", "地址中的逗号", "english/g3-address-commas.html"],
          ["g3-dialogue", "Commas & quotation marks in dialogue", "对话中的逗号和引号", "english/g3-dialogue.html"], ["g3-possessives", "Possessives", "名词所有格", "english/g3-possessives.html"], ["g3-suffix-spelling", "Spelling with suffixes", "加后缀的拼写规则", "english/g3-suffix-spelling.html"]]],
      ],
    },
    // Grade 4: the whole plan is on the page (tools/english_levels/grade4-plan.md); a level opens when it has a file
    "Grade 4": {
      grammar: [
        ["Relative words", "关系词", [["g4-relative-pronouns-1", "who, which, that", "关系代词 who, which, that", "english/g4-relative-pronouns-1.html"], ["g4-relative-pronouns-2", "whose, whom", "关系代词 whose, whom", "english/g4-relative-pronouns-2.html"], ["g4-relative-adverbs", "where, when, why", "关系副词 where, when, why", null]]],
        ["Progressive verbs", "进行时", [["g4-present-progressive", "am, is, are + -ing", "现在进行时", null], ["g4-past-progressive", "was, were + -ing", "过去进行时", null], ["g4-future-progressive", "will be + -ing", "将来进行时，三种进行时总复习", null]]],
        ["Modal verbs", "情态动词", [["g4-modals-1", "can, could, may, might", "情态动词：能力、允许、可能", null], ["g4-modals-2", "must, should, will, would", "情态动词：必须、建议、礼貌请求", null]]],
        ["Adjective order", "形容词的顺序", [["g4-adjective-order-1", "Opinion, size, color", "形容词的顺序（看法、大小、颜色）", null], ["g4-adjective-order-2", "Age, shape, material, purpose", "形容词的顺序（新旧、形状、材料、用途）", null]]],
        ["Prepositional phrases", "介词短语", [["g4-prepositional-phrases-1", "Find the phrase", "找出介词短语", null], ["g4-prepositional-phrases-2", "Phrases that describe", "用介词短语说明“哪一个”和“怎么做”", null]]],
        ["Whole sentences", "完整的句子", [["g4-fragments", "Fragments", "半句话（fragment）", null], ["g4-run-ons", "Run-ons", "连写句（run-on）", null], ["g4-compound-commas", "Comma + and, but, or, so, yet", "并列句的逗号", null]]],
        ["Confused words", "易混词", [["g4-to-too-two", "to, too, two", "易混词 to, too, two", null], ["g4-there-their", "there, their, they're", "易混词 there, their, they're", null]]],
        ["Capitals & quotation marks", "大写和引号", [["g4-capitals", "Correct capitals", "大写的规则", null], ["g4-quotation-marks", "Commas and quotation marks in speech", "对话中的逗号和引号", null], ["g4-quoting-text", "Quoting from a text", "引用书上的原话", null]]],
        ["Choosing words", "用词和语气", [["g4-precise-words", "Precise words", "用更准确的词", null], ["g4-punctuation-effect", "Punctuation for effect", "用标点表达效果", null], ["g4-formal-informal", "Formal or informal", "正式和非正式英语", null]]],
      ],
    },
  };
  var st = { grade: null, part: null };
  // one colour pair per unit card (light header, strong edge) and an icon per workshop
  var UCOL = [["#E9E1FF", "#6C4BD8"], ["#DFF5E7", "#1F8F55"], ["#FFE9D6", "#D9621A"], ["#DDEBFF", "#2F6FD6"], ["#FFF1C7", "#B07A00"], ["#FFE0EA", "#C23A6B"], ["#DDF4F6", "#12808A"]];
  var UICON = { "Relative words": "🔗", "Progressive verbs": "🎬", "Modal verbs": "🗝️", "Adjective order": "🚂", "Prepositional phrases": "🧭", "Confused words": "👯", "Capitals & quotation marks": "💬", "Choosing words": "🎯", "Parts of Speech": "🧩", Nouns: "📦", "Nouns with verbs": "🐸", Pronouns: "🎭", "Past & future": "🔮", "Words before nouns": "🖍️", Prepositions: "🔭", Conjunctions: "🧲", "Kinds of sentences": "💬", "Dates & lists": "📅", "Naming words": "🐶", "Action words": "🏃", "One & many": "🐥", "Question words": "❓", "Whole sentences": "🧱", "Capitals & end marks": "🔠", "Reflexive pronouns": "🪞", "Irregular past tense verbs": "⏰", "Adjectives & adverbs": "🎨", "Simple sentences": "🎪", "Rearranging & joining sentences": "🔀", "Capitals & commas": "🔠", Apostrophes: "🏷️", "Spelling & dictionary": "📖", Verbs: "🏃", Agreement: "🤝", "Comparatives & superlatives": "⚖️", Sentences: "🔗", "Capitals, punctuation & spelling": "✏️" };

  /* ---------- the cast: the characters from each unit's lessons, drawn on the unit's header ---------- */
  var CA = {
    bolt: function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="cbob">' +
        '<path d="M0 -150 V-170" stroke="#5B6B86" stroke-width="5"/><circle class="cbulb" cx="0" cy="-174" r="9" fill="#FFD84D"/>' +
        '<ellipse cx="-20" cy="-4" rx="16" ry="8" fill="#3E8E8C"/><ellipse cx="20" cy="-4" rx="16" ry="8" fill="#3E8E8C"/>' +
        '<rect x="-34" y="-74" width="68" height="68" rx="18" fill="#5BC0BE"/><rect x="-18" y="-52" width="36" height="24" rx="6" fill="#E8F8F7"/><circle cx="-6" cy="-40" r="4" fill="#E5533D"/><circle cx="7" cy="-40" r="4" fill="#2FB36B"/>' +
        '<path d="M-14 -78 L0 -70 L-14 -62Z M14 -78 L0 -70 L14 -62Z" fill="#E5533D"/>' +
        '<rect x="-48" y="-66" width="14" height="40" rx="7" fill="#4AA9A7"/><g class="cwave"><g transform="rotate(-35 41 -62)"><rect x="34" y="-100" width="14" height="42" rx="7" fill="#4AA9A7"/><circle cx="41" cy="-102" r="9" fill="#4AA9A7"/></g></g>' +
        '<rect x="-44" y="-154" width="88" height="78" rx="24" fill="#7FD3D1"/>' +
        '<circle cx="-18" cy="-122" r="15" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><circle cx="18" cy="-122" r="15" fill="#fff" stroke="#1E2A4A" stroke-width="4"/><path d="M-3 -124 h6" stroke="#1E2A4A" stroke-width="4"/>' +
        '<g class="cblink"><circle cx="-16" cy="-120" r="5" fill="#1E2A4A"/><circle cx="20" cy="-120" r="5" fill="#1E2A4A"/></g>' +
        '<path d="M-14 -98 q14 12 28 0" stroke="#1E2A4A" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>';
    },
    mo: function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="chop">' +
        '<path d="M22 -14 Q52 -10 46 -40" stroke="#FF8FB1" stroke-width="5" fill="none" stroke-linecap="round"/>' +
        '<ellipse cx="-12" cy="-3" rx="10" ry="5" fill="#FF8FB1"/><ellipse cx="12" cy="-3" rx="10" ry="5" fill="#FF8FB1"/>' +
        '<ellipse cx="0" cy="-26" rx="26" ry="24" fill="#AEB8C8"/><ellipse cx="0" cy="-22" rx="15" ry="14" fill="#E8ECF2"/>' +
        '<circle cx="-26" cy="-84" r="18" fill="#AEB8C8"/><circle cx="26" cy="-84" r="18" fill="#AEB8C8"/><circle cx="-26" cy="-84" r="11" fill="#FFB3C8"/><circle cx="26" cy="-84" r="11" fill="#FFB3C8"/>' +
        '<circle cx="0" cy="-62" r="24" fill="#AEB8C8"/>' +
        '<g class="cblink"><circle cx="-9" cy="-66" r="4.5" fill="#1E2A4A"/><circle cx="9" cy="-66" r="4.5" fill="#1E2A4A"/></g>' +
        '<circle cx="0" cy="-55" r="5" fill="#FF6F9A"/><path d="M-6 -55 l-18 -3 M-6 -53 l-18 3 M6 -55 l18 -3 M6 -53 l18 3" stroke="#5B6B86" stroke-width="1.6"/>' +
        '<path d="M-6 -48 q6 5 12 0" stroke="#5A1530" stroke-width="3" fill="none" stroke-linecap="round"/></g></g>';
    },
    kid: function (x, y, s, o) {
      o = o || {};
      var skin = o.skin || "#F6C9A0", shirt = o.shirt || "#FF7A9A", pants = o.pants || "#3E5C99", hair = o.hair || "#5A3A1E";
      function leg(dx) { return '<g transform="translate(' + dx + ' -34)"><rect x="-5" y="0" width="11" height="32" rx="5" fill="' + (o.girl ? skin : pants) + '"/><ellipse cx="4" cy="32" rx="10" ry="5" fill="#1E2A4A"/></g>'; }
      var body = o.girl ? '<path d="M-14 -74 H14 L24 -30 H-24Z" fill="' + shirt + '"/>' : '<rect x="-15" y="-74" width="30" height="30" rx="8" fill="' + shirt + '"/><rect x="-15" y="-48" width="30" height="16" rx="5" fill="' + pants + '"/>';
      var hd = o.girl ? '<path d="M-19 -92 Q-20 -114 0 -114 Q20 -114 19 -92 Q8 -104 -19 -92Z" fill="' + hair + '"/><circle cx="-21" cy="-100" r="9" fill="' + hair + '"/><path d="M-24 -98 Q-34 -86 -28 -74" stroke="' + hair + '" stroke-width="8" fill="none" stroke-linecap="round"/>'
        : '<path d="M-19 -92 Q-20 -116 2 -114 Q22 -112 19 -94 Q6 -104 -19 -92Z" fill="' + hair + '"/>';
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="' + (o.hop ? "chop" : "cbob") + '">' + leg(-8) + leg(4) +
        '<rect x="-25" y="-72" width="9" height="30" rx="4.5" fill="' + skin + '" transform="rotate(' + (o.wave ? 150 : 14) + ' -20 -72)"/><rect x="16" y="-72" width="9" height="30" rx="4.5" fill="' + skin + '" transform="rotate(' + (o.reach ? -80 : -14) + ' 20 -72)"/>' + body +
        '<circle cx="0" cy="-94" r="19" fill="' + skin + '"/>' + hd + '<g class="cblink"><circle cx="-6" cy="-94" r="2.6" fill="#1E2A4A"/><circle cx="7" cy="-94" r="2.6" fill="#1E2A4A"/></g>' +
        '<path d="M-6 -85 q6 5 12 0" stroke="#1E2A4A" stroke-width="2.4" fill="none" stroke-linecap="round"/>' +
        (o.book ? '<rect x="12" y="-66" width="26" height="20" rx="3" fill="#2F6FD6"/><path d="M25 -66 V-46" stroke="#fff" stroke-width="2"/>' : "") + "</g></g>";
    },
    // the word monsters from the Parts of Speech lesson: n v a p d
    mon: function (k, x, y, s) {
      var P = { n: ["#2F6FD6", "#DCE9FF", "#1E4F9E"], v: ["#E5533D", "#FFE1DB", "#B43A26"], a: ["#F2B705", "#FFF1B8", "#8A6A00"], p: ["#7A4FD8", "#ECE3FF", "#5A35A8"], d: ["#1F9E5A", "#DDF7E8", "#16733F"] }[k], top = "";
      if (k === "n") top = '<circle cx="-34" cy="-118" r="14" fill="' + P[0] + '"/><circle cx="34" cy="-118" r="14" fill="' + P[0] + '"/>';
      if (k === "v") top = '<path d="M-36 -112 L-46 -150 L-20 -122Z M36 -112 L46 -150 L20 -122Z" fill="#FFF3E0"/>';
      if (k === "a") top = '<path d="M-30 -118 L-24 -146 L-10 -124 L0 -152 L10 -124 L24 -146 L30 -118Z" fill="#FFB020"/>';
      if (k === "p") top = '<path d="M0 -124 L0 -150" stroke="' + P[2] + '" stroke-width="5" stroke-linecap="round"/><circle cx="0" cy="-154" r="9" fill="#FF8FB1"/>';
      if (k === "d") top = '<path d="M-44 -100 Q-66 -120 -54 -140 Q-40 -122 -32 -112Z M44 -100 Q66 -120 54 -140 Q40 -122 32 -112Z" fill="' + P[2] + '"/>';
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="cwig">' + top +
        '<ellipse cx="-24" cy="-4" rx="16" ry="9" fill="' + P[2] + '"/><ellipse cx="24" cy="-4" rx="16" ry="9" fill="' + P[2] + '"/>' +
        '<path d="M-56 -10 Q-62 -128 0 -132 Q62 -128 56 -10 Q0 4 -56 -10Z" fill="' + P[0] + '"/><ellipse cx="0" cy="-26" rx="44" ry="16" fill="' + P[1] + '"/>' +
        '<g class="cblink"><circle cx="-20" cy="-98" r="14" fill="#fff"/><circle cx="20" cy="-98" r="14" fill="#fff"/><circle cx="-18" cy="-95" r="6" fill="#1E2A4A"/><circle cx="22" cy="-95" r="6" fill="#1E2A4A"/></g>' +
        '<ellipse cx="0" cy="-62" rx="32" ry="17" fill="#5A1530"/><ellipse cx="0" cy="-54" rx="16" ry="7" fill="#FF7A9A"/></g></g>';
    },
    // the magic treasure box (abstract nouns) with a little face
    box: function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="cbob">' +
        '<rect x="-50" y="-62" width="100" height="62" rx="10" fill="#B8742E" stroke="#7A4A1A" stroke-width="4"/><rect x="-50" y="-62" width="100" height="12" fill="#E0B400"/>' +
        '<path d="M-52 -64 Q-52 -100 0 -100 Q52 -100 52 -64Z" fill="#C9863C" stroke="#7A4A1A" stroke-width="4"/><path d="M-8 -100 V-64 M8 -100 V-64" stroke="#E0B400" stroke-width="5"/>' +
        '<g class="cblink"><circle cx="-20" cy="-30" r="8" fill="#fff"/><circle cx="20" cy="-30" r="8" fill="#fff"/><circle cx="-19" cy="-29" r="4" fill="#1E2A4A"/><circle cx="21" cy="-29" r="4" fill="#1E2A4A"/></g>' +
        '<path d="M-10 -14 q10 9 20 0" stroke="#1E2A4A" stroke-width="3.5" fill="none" stroke-linecap="round"/>' +
        '<g class="ctw"><path d="M44 -112 l4 -10 l4 10 l10 4 l-10 4 l-4 10 l-4 -10 l-10 -4Z" fill="#FFD84D"/></g></g></g>';
    },
    // the time machine (verbs): a clock on a purple body
    clock: function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-38" y="-70" width="76" height="70" rx="14" fill="#7A4FD8" stroke="#4E2FA8" stroke-width="4"/><circle cx="0" cy="-84" r="28" fill="#FFF7D6" stroke="#4E2FA8" stroke-width="5"/>' +
        '<g class="cspin"><path d="M0 -84 V-102" stroke="#1E2A4A" stroke-width="5" stroke-linecap="round"/></g><path d="M0 -84 H12" stroke="#E5533D" stroke-width="4" stroke-linecap="round"/><circle cx="0" cy="-84" r="4" fill="#1E2A4A"/>' +
        '<rect x="-26" y="-56" width="52" height="24" rx="6" fill="#1E2A4A"/><text x="0" y="-38" text-anchor="middle" font-size="14" font-weight="700" fill="#7CF2A8" style="font-family:Fredoka,sans-serif">TIME</text></g>';
    },
    // the copy machine (plurals)
    copy: function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><rect x="-44" y="-74" width="88" height="74" rx="12" fill="#4FA3E8" stroke="#2F6FD6" stroke-width="4"/><rect x="-34" y="-62" width="68" height="26" rx="6" fill="#1E2A4A"/>' +
        '<text x="0" y="-43" text-anchor="middle" font-size="15" font-weight="700" fill="#7CF2A8" style="font-family:Fredoka,sans-serif">x2</text><rect x="-30" y="-26" width="60" height="10" rx="3" fill="#fff"/>' +
        '<g class="ccopy"><rect x="-22" y="-90" width="44" height="26" rx="3" fill="#fff" stroke="#8FA3C0" stroke-width="2.5"/><path d="M-14 -82 h28 M-14 -74 h20" stroke="#8FA3C0" stroke-width="2.5"/></g></g>';
    },
    // Dino, from the stories
    dino: function (x, y, s) {
      return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><g class="chop"><path d="M20 -12 Q58 -4 62 -34 Q44 -20 24 -34Z" fill="#2E8B57"/><ellipse cx="-13" cy="-4" rx="13" ry="7" fill="#2E8B57"/><ellipse cx="13" cy="-4" rx="13" ry="7" fill="#2E8B57"/>' +
        '<path d="M-20 -108 L-12 -128 L-3 -110 L4 -130 L12 -110 L22 -124 L24 -104Z" fill="#FFB020"/><ellipse cx="0" cy="-34" rx="29" ry="31" fill="#3FAE6A"/><ellipse cx="0" cy="-28" rx="18" ry="21" fill="#D9F2C4"/>' +
        '<path d="M-26 -46 L-40 -34 M26 -46 L40 -56" stroke="#3FAE6A" stroke-width="10" stroke-linecap="round"/><rect x="-32" y="-112" width="64" height="54" rx="25" fill="#3FAE6A"/>' +
        '<g class="cblink"><circle cx="-13" cy="-92" r="9" fill="#fff"/><circle cx="13" cy="-92" r="9" fill="#fff"/><circle cx="-11" cy="-91" r="4.5" fill="#1E2A4A"/><circle cx="15" cy="-91" r="4.5" fill="#1E2A4A"/></g>' +
        '<path d="M-14 -73 q14 11 28 0" stroke="#1E2A4A" stroke-width="4" fill="none" stroke-linecap="round"/></g></g>';
    },
    // two cards joined by a chain (relative words)
    chain: function (x, y) {
      return '<g transform="translate(' + x + ' ' + y + ')"><g class="cbob"><rect x="-36" y="-88" width="30" height="24" rx="6" fill="#fff" stroke="#2F6FD6" stroke-width="4"/><rect x="6" y="-88" width="30" height="24" rx="6" fill="#fff" stroke="#D9621A" stroke-width="4"/>' +
        '<rect x="-16" y="-81" width="18" height="10" rx="5" fill="none" stroke="#6C4BD8" stroke-width="4"/><rect x="-2" y="-81" width="18" height="10" rx="5" fill="none" stroke="#6C4BD8" stroke-width="4"/></g></g>';
    },
    // a film camera (progressive verbs: we watch it happen)
    cam: function (x, y) {
      return '<g transform="translate(' + x + ' ' + y + ')"><path d="M0 -44 L-22 0 M0 -44 L22 0 M0 -44 V0" stroke="#5B6B86" stroke-width="5" stroke-linecap="round"/><rect x="-26" y="-74" width="46" height="32" rx="6" fill="#1E2A4A"/><path d="M20 -64 L36 -72 V-44 L20 -52Z" fill="#5B6B86"/><g class="cspin" style="transform-origin:-14px -84px"><circle cx="-14" cy="-84" r="11" fill="#E5533D"/><circle cx="-14" cy="-90" r="3" fill="#fff"/><circle cx="-14" cy="-78" r="3" fill="#fff"/></g><circle cx="10" cy="-83" r="9" fill="#FFB020"/><circle cx="-16" cy="-64" r="4" fill="#FF6B6B"/></g>';
    },
    // a door with a key (modal verbs: may I? can I?)
    door: function (x, y) {
      return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-30 0 V-76 Q-30 -104 0 -104 Q30 -104 30 -76 V0Z" fill="#7A4A1A"/><path d="M-23 0 V-74 Q-23 -97 0 -97 Q23 -97 23 -74 V0Z" fill="#E5533D"/><circle cx="14" cy="-46" r="4.5" fill="#FFD84D"/><text x="-2" y="-62" text-anchor="middle" font-size="26" font-weight="700" fill="#fff" style="font-family:Fredoka,sans-serif">?</text></g>';
    },
    // a little train: big red square cars in the right order (adjective order)
    train: function (x, y) {
      function w(dx) { return '<circle cx="' + dx + '" cy="-6" r="6.5" fill="#1E2A4A"/><circle cx="' + dx + '" cy="-6" r="2.4" fill="#fff"/>'; }
      return '<g transform="translate(' + x + ' ' + y + ')"><g class="cbob"><path d="M-56 -16 H58" stroke="#1E2A4A" stroke-width="4"/><rect x="-66" y="-44" width="28" height="34" rx="5" fill="#FFB020"/><rect x="-32" y="-40" width="28" height="30" rx="5" fill="#E5533D"/><rect x="2" y="-40" width="28" height="30" rx="5" fill="#2F6FD6"/>' +
        '<path d="M36 -10 V-54 H56 V-34 H74 V-10Z" fill="#1F8F55"/><rect x="41" y="-48" width="10" height="11" rx="2" fill="#DDF4F6"/><rect x="62" y="-48" width="8" height="15" fill="#1E2A4A"/>' + w(-59) + w(-45) + w(-25) + w(-11) + w(9) + w(23) + w(44) + w(65) + "</g></g>";
    },
    // a signpost (prepositional phrases: where?)
    post: function (x, y) {
      return '<g transform="translate(' + x + ' ' + y + ')"><rect x="-4" y="-104" width="8" height="104" rx="3" fill="#8A5A2B"/><path d="M-30 -98 H22 L34 -87 L22 -76 H-30Z" fill="#FFD84D" stroke="#1E2A4A" stroke-width="3"/><path d="M30 -70 H-22 L-34 -59 L-22 -48 H30Z" fill="#6DC1F5" stroke="#1E2A4A" stroke-width="3"/><g style="font-family:Fredoka,sans-serif" font-size="14" font-weight="700" fill="#1E2A4A" text-anchor="middle"><text x="-1" y="-82">under</text><text x="2" y="-54">near</text></g></g>';
    },
    // a word on a card (confused words)
    card: function (x, y, t, c) {
      return '<g transform="translate(' + x + ' ' + y + ')"><g class="cbob"><rect x="-19" y="-14" width="38" height="25" rx="7" fill="#fff" stroke="' + c + '" stroke-width="3.5"/><text y="4.5" text-anchor="middle" font-size="17" font-weight="700" fill="#1E2A4A" style="font-family:Fredoka,sans-serif">' + t + "</text></g></g>";
    },
    // a speech bubble with quotation marks
    quote: function (x, y) {
      return '<g transform="translate(' + x + ' ' + y + ')"><g class="cbob"><path d="M-26 -34 H26 Q34 -34 34 -26 V-6 Q34 2 26 2 H-8 L-22 14 L-20 2 H-26 Q-34 2 -34 -6 V-26 Q-34 -34 -26 -34Z" fill="#fff" stroke="#1E2A4A" stroke-width="3.5"/><path d="M-18 -14 q0 -9 7 -11 M-6 -14 q0 -9 7 -11" stroke="#C23A6B" stroke-width="5" fill="none" stroke-linecap="round"/><path d="M9 -10 q7 -2 7 -11 M20 -10 q7 -2 7 -11" stroke="#C23A6B" stroke-width="5" fill="none" stroke-linecap="round"/></g></g>';
    },
    // a target with an arrow in the middle (choosing the right word)
    aim: function (x, y) {
      return '<g transform="translate(' + x + ' ' + y + ')"><path d="M-14 -40 L-24 0 M14 -40 L24 0" stroke="#8A5A2B" stroke-width="6" stroke-linecap="round"/><circle cy="-62" r="33" fill="#E5533D"/><circle cy="-62" r="23" fill="#fff"/><circle cy="-62" r="13" fill="#E5533D"/><path d="M0 -62 L32 -86" stroke="#1E2A4A" stroke-width="4" stroke-linecap="round"/><path d="M26 -90 L42 -98 L38 -82Z" fill="#FFD84D" stroke="#1E2A4A" stroke-width="2"/></g>';
    },
    star: function (x, y, s, c) { return '<g class="ctw" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M0 -12 l3.5 8 8.5 1 -6.5 6 2 8.5 -7.5 -4.5 -7.5 4.5 2 -8.5 -6.5 -6 8.5 -1Z" fill="' + (c || "#FFD84D") + '"/></g>'; }
  };
  var KIM = { girl: 1, shirt: "#FF7A9A", hair: "#5A3A1E" };
  // who stands on each unit's header (drawn in a 230 x 120 box, feet on y = 116)
  var UCAST = {
    "Parts of Speech": function () { return CA.bolt(46, 116, 0.6) + CA.mon("n", 118, 116, 0.5) + CA.mon("v", 178, 116, 0.42) + CA.star(210, 30, 1) ; },
    Nouns: function () { return CA.copy(60, 116, 0.95) + CA.mo(122, 116, 0.8) + CA.box(186, 116, 0.68); },
    "Reflexive pronouns": function () { return CA.kid(52, 116, 0.82, { girl: 1, shirt: KIM.shirt, wave: 1 }) + CA.bolt(118, 116, 0.6) + CA.mo(184, 116, 0.8); },
    "Irregular past tense verbs": function () { return CA.clock(52, 116, 0.82) + CA.mon("v", 118, 116, 0.46) + CA.mo(184, 116, 0.8); },
    "Adjectives & adverbs": function () { return CA.mon("a", 56, 116, 0.5) + CA.kid(120, 116, 0.82, { shirt: "#2FB36B", wave: 1 }) + CA.mon("d", 182, 116, 0.5); },
    "Simple sentences": function () { return CA.mon("n", 54, 116, 0.5) + CA.kid(118, 116, 0.82, { girl: 1, shirt: KIM.shirt, wave: 1 }) + CA.mon("v", 178, 116, 0.5); },
    "Rearranging & joining sentences": function () { return CA.mo(48, 116, 0.8) + CA.mon("p", 116, 116, 0.46) + CA.bolt(184, 116, 0.6); },
    "Capitals & commas": function () { return CA.bolt(46, 116, 0.6) + CA.kid(118, 116, 0.82, { girl: 1, shirt: "#8C5BC9", hair: "#1E1E1E", book: 1 }) + CA.mo(186, 116, 0.8); },
    Apostrophes: function () { return CA.kid(50, 116, 0.82, { shirt: "#2F6FD6", hair: "#1E1E1E", wave: 1 }) + CA.box(120, 116, 0.68) + CA.mo(186, 116, 0.8); },
    "Spelling & dictionary": function () { return CA.mo(48, 116, 0.8) + CA.bolt(114, 116, 0.6) + CA.kid(182, 116, 0.82, { girl: 1, shirt: KIM.shirt, book: 1 }); },
    "Nouns with verbs": function () { return CA.mo(48, 116, 0.8) + CA.kid(116, 116, 0.82, { shirt: "#2FB36B", hop: 1, wave: 1 }) + CA.kid(180, 116, 0.82, { girl: 1, shirt: KIM.shirt, hop: 1 }); },
    Pronouns: function () { return CA.kid(48, 116, 0.82, { girl: 1, shirt: KIM.shirt, wave: 1 }) + CA.mon("p", 118, 116, 0.5) + CA.kid(186, 116, 0.82, { shirt: "#2F6FD6", hair: "#1E1E1E" }); },
    "Past & future": function () { return CA.clock(52, 116, 0.82) + CA.kid(118, 116, 0.82, { shirt: "#2FB36B", hop: 1 }) + CA.bolt(184, 116, 0.6); },
    "Words before nouns": function () { return CA.mon("a", 56, 116, 0.5) + CA.mo(120, 116, 0.8) + CA.mon("n", 182, 116, 0.5); },
    Prepositions: function () { return CA.box(56, 116, 0.68) + CA.mo(118, 116, 0.8) + CA.kid(184, 116, 0.82, { girl: 1, shirt: "#8C5BC9", hair: "#1E1E1E", reach: 1 }); },
    Conjunctions: function () { return CA.mon("v", 54, 116, 0.46) + CA.bolt(118, 116, 0.6) + CA.mon("a", 184, 116, 0.46); },
    "Kinds of sentences": function () { return CA.kid(50, 116, 0.82, { girl: 1, shirt: KIM.shirt, wave: 1 }) + CA.bolt(116, 116, 0.6) + CA.mo(184, 116, 0.8); },
    "Dates & lists": function () { return CA.clock(50, 116, 0.82) + CA.mo(116, 116, 0.8) + CA.kid(182, 116, 0.82, { shirt: "#2F6FD6", hair: "#1E1E1E", book: 1 }); },
    "Naming words": function () { return CA.mo(50, 116, 0.8) + CA.mon("n", 118, 116, 0.5) + CA.kid(184, 116, 0.82, { girl: 1, shirt: "#8C5BC9", hair: "#1E1E1E", wave: 1 }); },
    "Action words": function () { return CA.kid(50, 116, 0.82, { shirt: "#2FB36B", hop: 1, wave: 1 }) + CA.mon("v", 118, 116, 0.46) + CA.mo(184, 116, 0.8); },
    "One & many": function () { return CA.bolt(46, 116, 0.6) + CA.mo(108, 116, 0.6) + CA.mo(152, 116, 0.6) + CA.mo(196, 116, 0.6); },
    "Question words": function () { return CA.kid(50, 116, 0.82, { girl: 1, shirt: KIM.shirt, wave: 1 }) + CA.box(118, 116, 0.68) + CA.bolt(186, 116, 0.6); },
    "Whole sentences": function () { return CA.mon("n", 52, 116, 0.46) + CA.mon("v", 116, 116, 0.46) + CA.kid(184, 116, 0.82, { shirt: "#2F6FD6", hair: "#1E1E1E", wave: 1 }); },
    "Capitals & end marks": function () { return CA.mo(48, 116, 0.8) + CA.kid(116, 116, 0.82, { shirt: "#FF9F43", book: 1 }) + CA.bolt(184, 116, 0.6); },
    "Relative words": function () { return CA.kid(38, 116, 0.82, { girl: 1, shirt: KIM.shirt, wave: 1 }) + CA.chain(110, 116) + CA.mo(110, 116, 0.5) + CA.bolt(186, 116, 0.6); },
    "Progressive verbs": function () { return CA.cam(44, 116) + CA.kid(118, 116, 0.82, { shirt: "#2FB36B", hop: 1, wave: 1 }) + CA.dino(184, 116, 0.78); },
    "Modal verbs": function () { return CA.kid(46, 116, 0.82, { girl: 1, shirt: "#8C5BC9", hair: "#1E1E1E", wave: 1 }) + CA.door(118, 116) + CA.bolt(188, 116, 0.6); },
    "Adjective order": function () { return CA.train(73, 116) + CA.mo(39, 72, 0.42) + CA.dino(192, 116, 0.74); },
    "Prepositional phrases": function () { return CA.mo(44, 116, 0.8) + CA.post(116, 116) + CA.kid(188, 116, 0.82, { shirt: "#FF9F43", wave: 1 }); },
    "Confused words": function () { return CA.mo(42, 116, 0.68) + CA.mo(114, 116, 0.68) + CA.mo(186, 116, 0.68) + CA.card(42, 24, "to", "#2F6FD6") + CA.card(114, 24, "too", "#1F8F55") + CA.card(186, 24, "two", "#D9621A"); },
    "Capitals & quotation marks": function () { return CA.kid(48, 116, 0.82, { shirt: "#2F6FD6", hair: "#1E1E1E", book: 1 }) + CA.quote(116, 40) + CA.mo(120, 116, 0.56) + CA.bolt(188, 116, 0.6); },
    "Choosing words": function () { return CA.dino(44, 116, 0.78) + CA.aim(116, 116) + CA.kid(188, 116, 0.82, { girl: 1, shirt: KIM.shirt, book: 1 }); },
    Verbs: function () { return CA.bolt(46, 116, 0.6) + CA.clock(120, 116, 0.82) + CA.kid(186, 116, 0.82, { girl: 1, shirt: KIM.shirt, wave: 1, hop: 1 }); },
    Agreement: function () { return CA.kid(70, 116, 0.82, { girl: 1, shirt: KIM.shirt, reach: 1 }) + CA.kid(128, 116, 0.82, { shirt: "#2FB36B", wave: 1 }) + CA.mo(190, 116, 0.66); },
    "Comparatives & superlatives": function () { return CA.mon("a", 52, 116, 0.32) + CA.mon("a", 108, 116, 0.46) + CA.mon("a", 180, 116, 0.64); },
    Sentences: function () { return CA.mon("p", 50, 116, 0.44) + CA.bolt(118, 116, 0.6) + CA.mon("d", 186, 116, 0.44); },
    "Capitals, punctuation & spelling": function () { return CA.kid(60, 116, 0.82, { girl: 1, shirt: KIM.shirt, book: 1 }) + CA.mo(124, 116, 0.66) + CA.bolt(186, 116, 0.6); }
  };
  function castSvg(name) { var f = UCAST[name]; return f ? '<svg class="cast" viewBox="0 0 230 120" aria-hidden="true">' + f() + "</svg>" : ""; }
  /* ---------- the grade covers: one street, seven buildings. Every cover has the same sky, hill, grass, outline and size; the building, the colour and the friends change ---------- */
  // [card colour, edge colour, sky]
  var GCOL = [["#FFE9A8", "#B07A00", "#FFF6D9"], ["#C9EDC0", "#2E8B3D", "#E9F8E3"], ["#FFCFE0", "#C23A6B", "#FFEAF1"], ["#FFD3B0", "#D9621A", "#FFEEDF"], ["#BDEBE6", "#12808A", "#E3F7F5"], ["#BFE0FF", "#2F6FD6", "#E5F2FF"], ["#D9CCFF", "#6C4BD8", "#F0EBFF"]];
  var OL = ' stroke="#1E2A4A" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"';
  function box(x, y, w, h, c, rx) { return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="' + (rx || 0) + '" fill="' + c + '"' + OL + "/>"; }
  function pth(d, c) { return '<path d="' + d + '" fill="' + (c || "none") + '"' + OL + "/>"; }
  function dot(x, y, z, c) { return '<circle cx="' + x + '" cy="' + y + '" r="' + z + '" fill="' + c + '"' + OL + "/>"; }
  function abc(t, x, y, z) { return '<text x="' + x + '" y="' + y + '" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="' + (z || 22) + '" fill="#fff">' + t + "</text>"; }
  var GART = [
    // Kindergarten: a house of toy blocks
    function () { return box(84, 72, 36, 36, "#E5533D", 5) + box(122, 72, 36, 36, "#2F6FD6", 5) + box(103, 35, 36, 36, "#2FA36B", 5) + abc("A", 102, 98) + abc("B", 140, 98) + abc("C", 121, 61) + pth("M98 34 L121 12 L144 34Z", "#FFC93C") + CA.mo(196, 109, 0.62) + dot(46, 97, 11, "#F27BB0") + pth("M36 93 Q46 100 56 93"); },
    // Grade 1: a tree house
    function () { return pth("M108 109 Q114 80 110 54 H134 Q130 80 136 109Z", "#B07A45") + dot(88, 44, 22, "#5CC46F") + dot(156, 44, 22, "#5CC46F") + dot(122, 30, 25, "#6FD583") + box(96, 44, 52, 36, "#FFD79A", 3) + pth("M88 46 L122 20 L156 46Z", "#E5533D") + box(114, 58, 16, 22, "#8A5A20", 3) + pth("M150 80 V108 M164 80 V108 M150 88 H164 M150 98 H164") + CA.kid(52, 109, 0.72, { girl: 1, shirt: KIM.shirt }) + CA.mo(200, 109, 0.52); },
    // Grade 2: the photo studio
    function () { return box(78, 46, 84, 62, "#FFF3F8", 4) + pth("M70 48 H170 L160 28 H80Z", "#F27BB0") + pth("M87 48 L92 28 M104 48 L107 28 M136 48 L133 28 M153 48 L148 28") + box(88, 62, 26, 24, "#BFE7FF", 3) + box(124, 66, 24, 42, "#C23A6B", 3) + pth("M108 20 V10 H132 V20", "#5B6B86") + box(98, 14, 44, 20, "#33437F", 5) + dot(120, 24, 7, "#6DC1F5") + pth("M198 80 L186 108 M198 80 L210 108 M198 80 V108") + box(182, 58, 32, 24, "#33437F", 5) + dot(198, 70, 7, "#6DC1F5") + CA.bolt(44, 109, 0.5); },
    // Grade 3: the word factory
    function () { return pth("M70 108 V62 L94 44 V62 L118 44 V62 L142 44 V62 H168 V108Z", "#F2B56B") + box(76, 20, 11, 34, "#E5533D", 2) + box(100, 20, 11, 28, "#E5533D", 2) + pth("M76 30 H87 M100 30 H111") + '<g fill="#fff" stroke="#1E2A4A" stroke-width="2.500"><circle cx="86" cy="12" r="6"/><circle cx="112" cy="10" r="7"/></g>' + box(80, 74, 16, 14, "#BFE7FF", 2) + box(103, 74, 16, 14, "#BFE7FF", 2) + box(132, 76, 26, 32, "#2F6FD6", 3) + CA.bolt(44, 109, 0.5) + CA.mo(200, 109, 0.56); },
    // Grade 4: the rocket
    function () { return pth("M100 108 L92 84 L106 74 M140 108 L148 84 L134 74", "#E5533D") + pth("M104 96 Q96 44 120 10 Q144 44 136 96Z", "#fff") + pth("M110 28 Q115 17 120 10 Q125 17 130 28Z", "#E5533D") + dot(120, 52, 11, "#6DC1F5") + pth("M112 96 H128 L125 108 H115Z", "#5B6B86") + box(168, 34, 8, 74, "#8FA0BA", 2) + pth("M168 50 H138 M168 76 H142 M176 40 L188 108") + CA.kid(48, 109, 0.72, { shirt: "#2F6FD6" }) + dot(206, 28, 10, "#FFD84D") + pth("M192 32 Q206 40 221 24"); },
    // Grade 5: the castle of books
    function () { return box(78, 48, 84, 60, "#DCE9F8", 2) + pth("M78 48 V38 H92 V48 H106 V38 H120 V48 H134 V38 H148 V48 H162 V38", "#DCE9F8") + box(62, 34, 26, 74, "#C3D8F2", 2) + box(152, 34, 26, 74, "#C3D8F2", 2) + pth("M57 36 L75 10 L93 36Z", "#2F6FD6") + pth("M147 36 L165 10 L183 36Z", "#2F6FD6") + pth("M106 108 V84 Q120 66 134 84 V108Z", "#8A5A20") + pth("M120 62 Q110 54 100 58 V44 Q110 40 120 48 Q130 40 140 44 V58 Q130 54 120 62Z M120 48 V62", "#fff") + CA.mo(34, 109, 0.52) + CA.bolt(207, 109, 0.46); },
    // Grade 6: the star tower
    function () { return pth("M88 108 L94 62 H146 L152 108Z", "#EDE6FF") + pth("M84 62 A36 36 0 0 1 156 62Z", "#6C4BD8") + pth("M116 40 L160 8 L172 22 L128 54Z", "#8FA0BA") + pth("M156 5 L176 26", "#FFD84D") + box(110, 78, 20, 30, "#33437F", 3) + pth("M88 12 l4 9 9 1 -7 6 2 9 -8 -5 -8 5 2 -9 -7 -6 9 -1Z", "#FFD84D") + pth("M206 18 l3 7 7 1 -5 5 1 7 -6 -4 -6 4 1 -7 -5 -5 7 -1Z", "#FFD84D") + CA.kid(48, 109, 0.72, { girl: 1, shirt: "#8C5BD9", hair: "#241A16" }) + CA.mo(198, 109, 0.56); }
  ];
  function coverSvg(g) {
    var i = gradeNum(g), c = GCOL[i];
    return '<svg class="cast cover" viewBox="0 0 240 122" aria-hidden="true"><rect width="240" height="122" fill="' + c[2] + '"/><path d="M0 92 Q60 58 122 84 T240 76 V122 H0Z" fill="' + c[0] + '"/><rect y="104" width="240" height="18" fill="#9AD884"/><path d="M0 104 H240" stroke="#1E2A4A" stroke-width="3"/>' + GART[i]() + "</svg>";
  }
  function $(id) { return doc.getElementById(id); }
  function readJ(k, d) { try { var v = JSON.parse(root.localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function writeJ(k, v) { try { root.localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(v) { return String(v == null ? "" : v).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function gradeNum(g) { return g === "Kindergarten" ? 0 : parseInt(String(g).replace(/\D/g, ""), 10) || 0; }
  // the child's grade: the one picked on the old page, else the reading-level test's grade, else null
  function knownGrade() {
    var g = readJ("lef_skills_grade", null);
    if (GRADES.indexOf(g) >= 0) return g;
    var P = readJ("les_placement_v1", null);
    if (P && GRADES.indexOf(P.primaryGrade) >= 0) return P.primaryGrade;
    return null;
  }
  // the grade for the home page button: the child's grade, else the highest one picked in a part, else Grade 3
  function myGrade() {
    var S = readJ("lef_skills_grades", {}) || {}, top = knownGrade();
    if (top) return top;
    PARTS.forEach(function (p) { var x = S[p.id]; if (GRADES.indexOf(x) >= 0 && (!top || gradeNum(x) > gradeNum(top))) top = x; });
    return top || "Grade 3";
  }
  function hasLevels(g, part) { return levels(g, part).some(function (l) { return l.file; }); }
  function pickedGrade(part) { var S = readJ("lef_skills_grades", {}), g = S && S[part]; return GRADES.indexOf(g) >= 0 ? g : null; }
  function pickGrade(part, g) { var S = readJ("lef_skills_grades", {}) || {}; S[part] = g; writeJ("lef_skills_grades", S); }
  function levelData(id) { var S = readJ("lef_skills_v1", {}); return (S && S.lv && S.lv[id]) || null; }
  // every level of a grade's part, in order, with its unit
  function levels(grade, part) {
    var out = [], units = (CATALOG[grade] && CATALOG[grade][part]) || [];
    units.forEach(function (u, ui) {
      u[2].forEach(function (l) { out.push({ id: l[0], en: l[1], zh: l[2], file: l[3], unit: ui, n: out.length + 1 }); });
    });
    return out;
  }
  function bestOf(id) { var d = levelData(id); return d && d.best ? d.best : 0; }
  function stars() {
    var S = readJ("lef_skills_v1", {}), n = 0;
    if (S && S.lv) Object.keys(S.lv).forEach(function (k) { n += +(S.lv[k] && S.lv[k].best) || 0; });
    return n;
  }
  // the level to suggest: the first ready one never finished, else the first ready one without 3 stars
  function nextLevel(list) {
    var ready = list.filter(function (l) { return l.file; }), i;
    for (i = 0; i < ready.length; i++) if (!bestOf(ready[i].id)) return ready[i].id;
    for (i = 0; i < ready.length; i++) if (bestOf(ready[i].id) < 3) return ready[i].id;
    return null;
  }
  function starRow(n, size) {
    var h = "";
    for (var i = 0; i < 3; i++) h += '<span style="color:' + (i < n ? "#FFB300" : "#D5DEEA") + ";font-size:" + (size || 18) + 'px">★</span>';
    return '<span aria-label="' + n + ' of 3 stars" style="letter-spacing:1px">' + h + "</span>";
  }

  /* ---- the page ---- */
  function css() {
    if ($("skStyle")) return;
    var s = doc.createElement("style");
    s.id = "skStyle";
    s.textContent =
      "#viewSkills{background:#F4FAFF;min-height:100vh;color:#1E2A4A}" +
      "#viewSkills .skw{max-width:1100px;margin:0 auto;padding:16px max(16px,env(safe-area-inset-left,0px)) 60px}" +
      "#viewSkills .skt{display:flex;align-items:center;gap:12px;padding:4px 0 14px;flex-wrap:wrap}" +
      "#viewSkills .skt h2{margin:0;flex:1;min-width:0;font-family:Fredoka,ui-rounded,'Trebuchet MS',Arial,sans-serif;font-size:30px;line-height:1.1}" +
      "#viewSkills .skt h2 small{display:block;font-family:Nunito,sans-serif;font-size:15px;color:#4A5878;font-weight:800;margin-top:2px}" +
      "#viewSkills .skpet{width:56px;height:56px;flex:none;display:flex;align-items:center;justify-content:center}#viewSkills .skpet:empty{display:none}" +
      "#viewSkills .skp.gr{padding:0 0 16px;overflow:hidden;gap:2px}#viewSkills .skp .cover{width:100%;height:auto;display:block;border-bottom:3px solid #1E2A4A;margin-bottom:8px}#viewSkills .skp .g{font-family:Fredoka,ui-rounded,sans-serif;font-weight:700;font-size:28px;line-height:1.15;padding:0 18px}#viewSkills .skp.gr b{font-size:18px;padding:0 18px}#viewSkills .skp.gr .z{font-family:Nunito,sans-serif;font-size:16px;font-weight:900}#viewSkills .skp.gr .s{font-size:15px;margin-top:4px;padding:0 18px}" +
      "#viewSkills .skp .tip{display:inline-block;margin-left:4px;white-space:nowrap;background:#FFC928;color:#1E2A4A;border-radius:999px;padding:3px 10px;font-weight:900;font-size:13px}@media(max-width:1000px){#viewSkills .skparts{grid-template-columns:1fr 1fr!important}}@media(max-width:640px){#viewSkills .skp.gr{padding:0 0 12px}#viewSkills .skp .g{font-size:22px;padding:0 12px}#viewSkills .skp.gr b{font-size:16px;padding:0 12px}#viewSkills .skp.gr .z{font-size:14px}#viewSkills .skp.gr .s{font-size:13px;padding:0 12px}#viewSkills .skp .tip{margin:4px 0 0;font-size:12px;padding:2px 8px}#viewSkills .skp .soon{font-size:11px;padding:3px 7px;white-space:nowrap}}" +
      "#viewSkills .skparts{display:grid;grid-template-columns:repeat(auto-fill,minmax(240px,1fr));gap:18px}" +
      "#viewSkills .skp{position:relative;text-align:left;border:0;border-radius:26px;padding:20px 20px 18px;font:inherit;color:#1E2A4A;cursor:pointer;min-height:170px;display:flex;flex-direction:column;gap:6px}" +
      "#viewSkills .skp .e{font-size:44px;line-height:1}#viewSkills .skp b{font-family:Fredoka,ui-rounded,sans-serif;font-size:26px;line-height:1.1}" +
      "#viewSkills .skp .z{font-weight:800;font-size:16px}#viewSkills .skp .s{font-weight:800;font-size:14px;color:#33415F;margin-top:auto}" +
      "#viewSkills .skp .soon,#viewSkills .lvt .soon{display:inline-block;background:#fff;color:#4A5878;border-radius:999px;padding:3px 10px;font-weight:900;font-size:13px}" +
      "#viewSkills .skp.off{cursor:default}" +
      "#viewSkills .skhead{border-radius:30px;padding:22px 26px;color:#fff;margin-bottom:22px}" +
      "#viewSkills .skhead b{display:block;font-family:Fredoka,ui-rounded,sans-serif;font-size:30px;line-height:1.1}#viewSkills .skhead span{font-weight:800;font-size:16px}" +
      "#viewSkills .skus{display:grid;grid-template-columns:repeat(auto-fill,minmax(440px,1fr));gap:22px;align-items:stretch}" +
      "#viewSkills .sku{margin:0;background:#fff;border:3px solid;border-radius:24px;overflow:hidden}" +
      "#viewSkills .sku h3{margin:0;display:flex;align-items:center;gap:12px;padding:12px 16px;font-family:Fredoka,ui-rounded,sans-serif;font-size:21px;line-height:1.15}" +
      "#viewSkills .sku .ui{width:44px;height:44px;flex:none;border-radius:14px;display:flex;align-items:center;justify-content:center;font-size:24px}" +
      "#viewSkills .sku .ut{display:flex;flex-direction:column;min-width:0}#viewSkills .sku .un{font-family:Nunito,sans-serif;font-size:13px;font-weight:900;letter-spacing:.5px;text-transform:uppercase}" +
      "#viewSkills .sku h3{position:relative;min-height:104px;padding-right:200px}" +
      "#viewSkills .sku .cast{position:absolute;right:8px;bottom:0;height:100px;width:192px;pointer-events:none}" +
      "#viewSkills .cast .cbob{animation:cbob 2.6s ease-in-out infinite alternate}#viewSkills .cast .chop{animation:chop 1.4s ease-in-out infinite alternate}" +
      "#viewSkills .cast .cwig{animation:cwig 1.8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}" +
      "#viewSkills .cast .cblink{animation:cblink 4s infinite;transform-box:fill-box;transform-origin:50% 50%}#viewSkills .cast .ctw{animation:ctw 1.6s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 50%}" +
      "#viewSkills .cast .cspin{animation:cspin 3s linear infinite;transform-box:view-box;transform-origin:0 -84px}#viewSkills .cast .ccopy{animation:ccopy 2s ease-in-out infinite}" +
      "@keyframes cbob{to{transform:translateY(-4px)}}@keyframes chop{0%,60%{transform:translateY(0)}100%{transform:translateY(-10px)}}@keyframes cwig{0%{transform:rotate(-4deg)}100%{transform:rotate(4deg)}}" +
      "@keyframes cblink{0%,92%,100%{transform:scaleY(1)}95%{transform:scaleY(.1)}}@keyframes ctw{0%{transform:scale(.7)}100%{transform:scale(1.15)}}@keyframes cspin{to{transform:rotate(360deg)}}@keyframes ccopy{0%,30%{transform:translateY(0)}70%,100%{transform:translateY(-14px)}}" +
      "@media(prefers-reduced-motion:reduce){#viewSkills .cast *{animation:none!important}}" +
      "@media(max-width:640px){#viewSkills .sku h3{min-height:84px;padding-right:150px}#viewSkills .sku .cast{height:78px;width:150px;right:4px}}" +
      "#viewSkills .sku h3 small{font-family:Nunito,sans-serif;font-size:14px;color:#4A5878;font-weight:800}" +
      "#viewSkills .lvs{display:flex;flex-direction:column;gap:10px;padding:14px}" +
      "#viewSkills .sku.wide{grid-column:1/-1}#viewSkills .sku.wide .lvs{display:grid;grid-template-columns:repeat(auto-fill,minmax(400px,1fr))}" +
      "#viewSkills .lvt{position:relative;text-align:left;border:3px solid #C9D7E8;background:#fff;border-radius:18px;padding:12px 14px;font:inherit;color:#1E2A4A;cursor:pointer;display:flex;align-items:center;gap:12px;box-shadow:0 4px 0 #C9D7E8;min-height:72px}" +
      "#viewSkills .lvt .n{width:38px;height:38px;flex:none;border-radius:50%;background:#DCE4EF;color:#6B7A96;display:flex;align-items:center;justify-content:center;font-family:Fredoka,ui-rounded,sans-serif;font-weight:700;font-size:18px}" +
      "#viewSkills .lvt .lt{flex:1;min-width:0;display:flex;flex-direction:column;gap:2px}#viewSkills .lvt b{font-size:17px;line-height:1.2}#viewSkills .lvt .z{font-weight:800;font-size:13px;color:#4A5878}" +
      "#viewSkills .lvt .lr{flex:none;display:flex;flex-direction:column;align-items:flex-end;gap:4px}" +
      "#viewSkills .lvt.off{background:#F3F6FA;border-color:#E3E9F2;box-shadow:none;cursor:default}#viewSkills .lvt.off b{color:#6B7A96}#viewSkills .lvt .soon{background:#E3E9F2}" +
      "#viewSkills .lvt.next{border-color:#FFC928;background:#FFFBEA;box-shadow:0 4px 0 #E0B400,0 0 0 4px #FFE58A}" +
      "#viewSkills .lvt .tip{background:#FFC928;color:#1E2A4A;border-radius:999px;padding:2px 10px;font-weight:900;font-size:12px;white-space:nowrap}" +
      "#viewSkills .skmsg{background:#fff;border-radius:20px;padding:18px 20px;font-weight:800;color:#4A5878;box-shadow:0 4px 0 #C9D7E8}" +
      "@media(max-width:640px){#viewSkills .skt h2{font-size:24px}#viewSkills .skparts{grid-template-columns:1fr 1fr;gap:12px}#viewSkills .skp{min-height:150px;padding:16px 14px;border-radius:22px}" +
      "#viewSkills .skp .e{font-size:34px}#viewSkills .skp b{font-size:20px}#viewSkills .skp .z{font-size:14px}#viewSkills .skp .s{font-size:12px}#viewSkills .skhead b{font-size:21px}#viewSkills .skhead{padding:16px 18px;border-radius:24px}#viewSkills .skus{grid-template-columns:1fr;gap:16px}#viewSkills .sku.wide .lvs{display:flex}#viewSkills .lvt{flex-wrap:wrap}#viewSkills .lvt .lt{flex:1 1 calc(100% - 44px)}#viewSkills .lvt .lr{width:100%;flex-direction:row;align-items:center;padding-left:42px}#viewSkills .lvs{padding:10px;gap:8px}#viewSkills .lvt{padding:10px;gap:10px;border-radius:16px;min-height:64px}#viewSkills .lvt .n{width:32px;height:32px;font-size:16px}#viewSkills .lvt b{font-size:15px}#viewSkills .lvt .z{font-size:12px}#viewSkills .lvt .soon{font-size:11px;padding:2px 8px}#viewSkills .sku h3{font-size:18px;padding:10px 150px 10px 12px}#viewSkills .sku .ui{width:38px;height:38px;font-size:20px}}";
    doc.head.appendChild(s);
  }
  function view() {
    var v = $("viewSkills");
    if (!v) {
      v = doc.createElement("div");
      v.id = "viewSkills";
      v.style.display = "none";
      var after = $("viewPets") || $("viewShelf");
      if (after && after.parentNode) after.parentNode.insertBefore(v, after.nextSibling);
      else doc.body.appendChild(v);
      v.addEventListener("click", onClick);
    }
    return v;
  }
  function petHtml() {
    try {
      var b = root.__petBridge && root.__petBridge.pet(), p = b;
      if (p && typeof root.petSvg === "function") return root.petSvg(p.type, "happy", p.eq || {}, "icon", "width:56px;height:56px;display:block");
    } catch (e) {}
    return "";
  }
  function sightLine() {
    var c = readJ("lef_sw_badge", null);
    return c && c.t ? "Words learned 已学会 " + esc(c.t) : "Learn the words you see most 学最常见的词";
  }
  // a grade opens as soon as its plan is on the page, also when no level is made yet
  function hasPlan(g, part) { return levels(g, part).length > 0; }
  function partReady(id) { return GRADES.some(function (g) { return hasLevels(g, id); }); }
  function gradeLine(g, id) {
    var ready = levels(g, id).filter(function (l) { return l.file; }), got = 0;
    ready.forEach(function (l) { got += bestOf(l.id); });
    if (!ready.length) return levels(g, id).length + ' levels 关 <span class="soon">Coming soon 即将开放</span>';
    return ready.length + (ready.length === 1 ? " level" : " levels") + " 关 · " + got + " ★";
  }
  function render() {
    css();
    var v = view(), h;
    h = '<div class="skw"><div class="skt"><span class="skpet">' + petHtml() + '</span>' +
      '<button class="rules-btn" data-sk="back">&larr; Back <span style="font-weight:700">返回</span></button></div><div class="skt">';
    if (!st.part) {
      h += "<h2>English Skills 英语专项练习<small>Sight Words · Grammar · Vocabulary · Reading</small></h2></div>";
      h += '<div class="skparts">';
      PARTS.forEach(function (p) {
        var line = p.id === "sight" ? sightLine() : "", off = p.id !== "sight" && !partReady(p.id);
        h += '<button class="skp' + (off ? " off" : "") + '" data-sk="part" data-p="' + p.id + '" style="background:' + p.c[0] + ";box-shadow:0 7px 0 " + p.c[1] + '">' +
          '<span class="e">' + p.e + "</span><b>" + p.en + '</b><span class="z" style="color:' + p.c[1] + '">' + p.zh + (p.sub ? " · " + p.sub.split(" ").pop() : "") + "</span>" +
          '<span class="s">' + (off ? '<span class="soon">Coming soon 即将开放</span>' : line) + "</span></button>";
      });
      h += "</div>";
    } else if (!st.grade) {
      // the grades of a part, one card each; the grade the child had last time (or has in the reading-level test) wears a yellow ring
      var Q = PARTS.filter(function (p) { return p.id === st.part; })[0], mine = pickedGrade(st.part) || knownGrade();
      h += "<h2>" + Q.en + " " + Q.zh + '<small>Pick a grade 选一个年级</small></h2></div><div class="skparts">' + GRADES.map(function (g) {
        var off = !hasPlan(g, st.part), my = g === mine && !off;
        var c = GCOL[gradeNum(g)];
        return '<button class="skp gr' + (off ? " off" : "") + (my ? " my" : "") + '" data-sk="grade" data-g="' + g + '" style="background:' + c[0] + ";box-shadow:0 7px 0 " + c[1] + (my ? ",0 0 0 5px #FFC928" : "") + '">' + coverSvg(g) +
          '<span class="g">' + g + "</span><b>" + Q.en + ' <span class="z" style="color:' + c[1] + '">' + Q.zh + '</span></b><span class="s">' + (off ? '<span class="soon">Coming soon 即将开放</span>' : gradeLine(g, st.part) + (my ? ' <span class="tip">My grade 我的年级</span>' : "")) + "</span></button>";
      }).join("") + "</div>";
    } else {
      var P = PARTS.filter(function (p) { return p.id === st.part; })[0], units = CATALOG[st.grade][st.part], list = levels(st.grade, st.part), nx = nextLevel(list), n = 0;
      h += "<h2>" + P.en + " " + P.zh + "<small>" + st.grade + "</small></h2></div>";
      h += '<div class="skhead" style="background:' + P.c[1] + '"><b>' + P.e + " " + st.grade + " " + P.en + " · " + P.zh + "</b><span>" + (hasLevels(st.grade, st.part) ? "Pick a level. Each one starts with a short lesson, then four games. 选一关：先看小动画，再玩四个小游戏。" : "These levels are on the way! 这些关卡正在制作中，很快就来！") + "</span></div>";
      h += '<div class="skus">';
      units.forEach(function (u, ui) {
        var c = UCOL[ui % UCOL.length], icon = UICON[u[0]] || "⭐";
        h += '<section class="sku' + (units.length % 2 && ui === units.length - 1 ? " wide" : "") + '" style="border-color:' + c[1] + ";box-shadow:0 6px 0 " + c[1] + '"><h3 style="background:' + c[0] + '">' +
          '<span class="ui" style="background:' + c[1] + '">' + icon + '</span><span class="ut"><span class="un" style="color:' + c[1] + '">Unit ' + (ui + 1) + "</span>" + u[0] + "<small>" + u[1] + '</small></span>' + castSvg(u[0]) + '</h3><div class="lvs">';
        u[2].forEach(function (l) {
          n++;
          var ready = !!l[3], best = bestOf(l[0]), isNext = l[0] === nx;
          h += '<button class="lvt' + (ready ? "" : " off") + (isNext ? " next" : "") + '" data-sk="level" data-id="' + l[0] + '">' +
            '<span class="n" style="' + (ready ? "background:" + c[1] + ";color:#fff" : "") + '">' + n + '</span><span class="lt"><b>' + esc(l[1]) + '</b><span class="z">' + esc(l[2]) + "</span></span>" +
            '<span class="lr">' + (isNext ? '<span class="tip">Next 下一关</span>' : "") + (ready ? starRow(best, 20) : '<span class="soon">Coming soon 即将开放</span>') + "</span></button>";
        });
        h += "</div></section>";
      });
      h += "</div>";
    }
    h += "</div>";
    v.innerHTML = h;
  }
  function onClick(e) {
    var b = e.target.closest ? e.target.closest("[data-sk]") : null;
    if (!b) return;
    var k = b.getAttribute("data-sk");
    if (k === "back") { if (st.part) { if (st.grade) st.grade = null; else st.part = null; render(); root.scrollTo(0, 0); } else home(); return; }
    if (k === "grade") { 
      if (b.classList.contains("off")) { say("Coming soon! 即将开放！"); return; }
      st.grade = b.getAttribute("data-g"); pickGrade(st.part, st.grade); render(); root.scrollTo(0, 0); return;
    }
    if (k === "part") {
      var p = b.getAttribute("data-p");
      if (p === "sight") { if (root.SightWords) root.SightWords.open(); return; }
      if (b.classList.contains("off")) { say("Coming soon! 即将开放！"); return; }
      st.part = p; st.grade = null; render(); root.scrollTo(0, 0); return;
    }
    if (k === "level") {
      var id = b.getAttribute("data-id"), l = levels(st.grade, st.part).filter(function (x) { return x.id === id; })[0];
      if (!l || !l.file) { say("Coming soon! 即将开放！"); return; }
      if (typeof root.openGame === "function") root.openGame({ id: "en-" + l.id, name: l.en + " · " + l.zh, file: l.file });
      else root.location.href = l.file;
    }
  }
  function say(t) {
    var el = $("toast");
    if (!el) return;
    el.innerHTML = '<div class="tt">' + esc(t) + "</div>";
    el.classList.add("on");
    clearTimeout(el._h);
    el._h = setTimeout(function () { el.classList.remove("on"); }, 1800);
  }
  var VIEWS = ["viewHome", "viewShelf", "viewPets"];
  function open(part) {
    try { if (root.PetLife) root.PetLife.stop(); } catch (e) {}
    VIEWS.forEach(function (id) { var x = $(id); if (x) x.style.display = "none"; });
    st.grade = null;
    st.part = part && partReady(part) ? part : null;
    render();
    view().style.display = "block";
    root.scrollTo(0, 0);
    if (root.__trackEvent) root.__trackEvent("skills_open", { grade: myGrade() });
  }
  function home() {
    if (typeof root.openHome === "function") root.openHome();
    else { view().style.display = "none"; var hm = $("viewHome"); if (hm) hm.style.display = "block"; }
    refreshButton();
  }
  // the home page button: the sight-words count for K–3 (sightwords.js keeps #swBadge up to date), the English Skills stars for 4–6
  function refreshButton() {
    var sw = $("swBadge"), sk = $("skBadge"), big = gradeNum(myGrade()) >= 4;
    if (sw) sw.style.display = big ? "none" : "";
    if (sk) { var n = stars(); sk.style.display = big ? "" : "none"; sk.textContent = "★ " + n; }
  }
  function refresh() {
    refreshButton();
    var v = $("viewSkills");
    if (v && v.style.display === "block") render();
  }
  // the parent report: each level played, its best stars, and what went wrong in the last run
  var TAGS = {
    "t-g4aa": "who, which, that: who for a person, which for a thing or an animal 关系代词：人用 who，东西和动物用 which",
    "t-g4ab": "who, which, that: say enough, so that only one fits 关系代词：说清楚，只剩一个符合",
    "t-g4ac": "who, which, that: the clause goes right after its noun 关系代词：从句紧跟它说明的名词",
    "t-g4ad": "who, which, that: read every word of the clause 关系代词：读懂从句里的每个词",
    "t-g4ba": "whose, whom: whose + noun, who + verb 关系代词：whose 后面是名词，who 后面是动词",
    "t-g4bb": "whose, whom: whom after to, for, with 关系代词：to, for, with 后面用 whom",
    "t-g4bc": "whose, whom: the verb agrees with its own noun 关系代词：动词和它自己的名词保持一致",
    "t-g4bd": "whose, whom: read every word of the clause 关系代词：读懂从句里的每个词",
    "t-k1a": "naming words: find the person or the animal 名词：听名称，找到人或动物",
    "t-k1b": "naming words: who gets the bath 名词：听名称，找到要洗澡的人或动物",
    "t-k1c": "naming words: who gets on the train 名词：听名称，找到要上车的人或动物",
    "t-k1d": "naming words: who comes into the picture 名词：听名称，找到来拍照的人或动物",
    "t-k2a": "naming words: toys 名词：听名称，找到玩具",
    "t-k2b": "naming words: places 名词：听名称，找到地方",
    "t-k2c": "naming words: places seen from the air 名词：听名称，从空中找到地方",
    "t-k2d": "naming words: the thing that is missing 名词：听名称，找到缺的东西",
    "t-k3a": "action words: the right picture 动词：听动词，找到图片",
    "t-k3b": "action words: the toy that does it 动词：听动词，找到做动作的玩具",
    "t-k3c": "action words: find who does it 动词：听动词，找到谁在做",
    "t-k3d": "action words: show the action 动词：听动词，选出动作",
    "t-k4a": "who can do it 名词 + can + 动词：谁会做这个动作",
    "t-k4b": "what it can do 名词 + can + 动词：它会做什么",
    "t-k4c": "naming words for the friends 名词：听名称，找到动物朋友",
    "t-k4d": "who and what together 名词 + can + 动词：谁会做什么",
    "t-k5a": "one or more than one: animals 单数和复数：一个还是多个动物",
    "t-k5b": "one or more than one: things 单数和复数：一个还是多个东西",
    "t-k5c": "hear the s at the end 单数和复数：听词尾的 s",
    "t-k5d": "one frog, more than one: cows 单数和复数：混合练习",
    "t-k6a": "one dish, more than one: dishes 单数和复数：一个还是多个东西（es）",
    "t-k6b": "hear one more beat: dish, dishes 单数和复数：听 es 多出来的一拍",
    "t-k6c": "listen to the end of the word 单数和复数：听词尾的 es",
    "t-k6d": "one bus, more than one: buses 单数和复数：混合练习（es）",
    "t-k7a": "who asks about a person, what about a thing: under the blanket 疑问词：who 问人，what 问东西（毯子下面）",
    "t-k7b": "who or what: at the door 疑问词：who 问人，what 问东西（门口和窗口）",
    "t-k7c": "which question do we ask: who or what 疑问词：该问 who 还是 what",
    "t-k7d": "who and what in one picture 疑问词：who 和 what 混合练习",
    "t-k8a": "where asks about a place, when about a time: the pop-up book 疑问词：where 问地方，when 问时间（立体书）",
    "t-k8b": "where or when: the puppet play 疑问词：where 问地方，when 问时间（木偶戏）",
    "t-k8c": "which question fits the answer: where or when 疑问词：该问 where 还是 when",
    "t-k8d": "where and when with the voice in the tree 疑问词：where 和 when 混合练习",
    "t-k9a": "why asks for a reason, how about the way: the cold house 疑问词：why 问原因，how 问方法（冷冰冰的家）",
    "t-k9b": "why or how: on the sledge 疑问词：why 问原因，how 问方法（羊毛雪橇）",
    "t-k9c": "why and how in three little stories 疑问词：why 问原因，how 问方法（三个小故事）",
    "t-k9d": "why and how with Giraffe 疑问词：why 和 how 混合练习",
    "t-kaa": "in or out of (the crane) 介词：in 还是 out of（吊车开箱）",
    "t-kab": "in or out of (the shop elevator) 介词：in 还是 out of（商店电梯）",
    "t-kac": "in or out of (the photos) 介词：in 还是 out of（拍照片）",
    "t-kad": "in or out of (the walking boxes) 介词：in 还是 out of（会走路的纸箱）",
    "t-kba": "on, off or by (catch!) 介词：on、off 还是 by（快接住）",
    "t-kbb": "on, off or by (where are the toys) 介词：on、off 还是 by（玩具去哪儿了）",
    "t-kbc": "on, off or by (the toy train) 介词：on、off 还是 by（小火车）",
    "t-kbd": "on, off or by (the shaking machine) 介词：on、off 还是 by（发抖机器）",
    "t-kca": "to or from (the woolly meadow) 介词：to 还是 from（毛茸茸的草地）",
    "t-kcb": "from and to (the runaway yarn) 介词：from 和 to（会跑的毛线球）",
    "t-kcc": "from or to (boats in the fog) 介词：from 还是 to（雾里的小船）",
    "t-kcd": "from and to (the parrots) 介词：from 和 to（鹦鹉说了算）",
    "t-kda": "for (umbrella post) 介词：for（小伞快递）",
    "t-kdb": "for or with (cable cars in the rain) 介词：for 还是 with（雨中的缆车）",
    "t-kdc": "for or with (little cooks) 介词：for 还是 with（小厨房）",
    "t-kdd": "for or with (the get-well show) 介词：for 还是 with（康复晚会）",
    "t-kea": "who + does what (kite post) 完整的句子：谁 + 做什么（风筝快递）",
    "t-keb": "what is missing (the two wires) 完整的句子：缺了哪一部分（两根电话线）",
    "t-kec": "who + does what (the spyglass) 完整的句子：谁 + 做什么（望远镜）",
    "t-ked": "who + does what (the basket lift) 完整的句子：谁 + 做什么（吊篮上树屋）",
    "t-kfa": "which one (call the right one) 完整的句子：哪一个（叫对那一只）",
    "t-kfb": "where (tell the pilot) 完整的句子：去哪儿（告诉飞行员）",
    "t-kfc": "which one and where (rabbit run) 完整的句子：哪一个、去哪儿（兔子送货）",
    "t-kfd": "as much as is needed (owl's light) 完整的句子：说得刚刚好（猫头鹰的灯）",
    "t-kga": "the first word leads (the marching band) 大写字母：谁走在最前面（小小鼓队）",
    "t-kgb": "small and capital letters (hide and seek) 大写字母：小写和大写字母（捉迷藏）",
    "t-kgc": "a small letter in the middle (the music box) 大写字母：句子中间用小写（八音盒）",
    "t-kgd": "the next sentence starts (two little trains) 大写字母：下一句从哪里开始（两列小火车）",
    "t-kha": "who says I 大写字母：谁在说 I",
    "t-khb": "the word I and a small i inside a word (the tent pole) 大写字母：单词 I 和单词里的小写 i（帐篷杆）",
    "t-khc": "capital or small (turtle stones) 大写字母：大写还是小写（乌龟石头）",
    "t-khd": "two capital letters (the trampoline) 大写字母：两个大写字母（蹦床）",
    "t-kia": "find the track with one mark 句末标点：跟着一种标点走",
    "t-kib": "make a mark (hook, line and dot) 句末标点：拼出标点（钩、竖线和圆点）",
    "t-kic": "the end mark stands after the last word 句末标点：句末标点在最后一个单词后面",
    "t-kid": "the names of the end marks 句末标点：句末标点的名称",
    er: "Two things: -er + than 两者比较：-er + than",
    est: "Three or more: the + -est 三者以上：the + -est",
    spell: "Spelling changes (bigger, happier) 拼写变化（双写、y 变 i）",
    more: "Long words: more / most 长单词用 more / most",
    irr: "good–better–best, bad–worse–worst 特殊变化",
    check: "Seeing that a sentence is already right 判断句子没有错",
    noun: "Nouns: people, places, things 名词：人、地方、东西",
    verb: "Verbs: action words 动词：表示动作",
    adj: "Adjectives: describe a noun 形容词：描述名词",
    pron: "Pronouns: I, you, he, she, it, we, they 代词",
    adv: "Adverbs: how, when, where 副词：怎样、何时、何地",
    two: "One word, two jobs (I jump / a jump) 一词两用",
    s: "Plurals: just add s (cat → cats) 复数：直接加 s",
    es: "Plurals: add es after s, x, ch, sh (box → boxes) 复数：加 es",
    y: "Plurals: words ending in y (baby → babies, toy → toys) 复数：以 y 结尾的词",
    f: "Plurals: f / fe → ves (leaf → leaves) 复数：f / fe 变 ves",
    sp: "Special plurals (mouse → mice, sheep → sheep) 特殊复数",
    "pt-ed": "Past tense: just add ed (walk → walked) 过去式：直接加 ed",
    "pt-d": "Past tense: ends in e, add d (bake → baked) 过去式：以 e 结尾加 d",
    "pt-y": "Past tense: words ending in y (cry → cried, play → played) 过去式：以 y 结尾的词",
    "pt-new": "Irregular: a new word (go → went) 不规则：变成新词",
    "pt-a": "Irregular: vowel → a (sit → sat) 不规则：元音变 a",
    "pt-ew": "Irregular: -ew (fly → flew) 不规则：变成 -ew",
    "pt-ought": "Irregular: -ought / -aught (think → thought) 不规则：-ought / -aught",
    "pt-same": "Irregular: no change (cut → cut) 不规则：不变",
    "t-y": "Past: yesterday, Kim walked 一般过去时",
    "t-t": "Present: every day, Kim walks (he / she / it + s) 一般现在时",
    "t-f": "Future: tomorrow, Kim will walk 一般将来时",
    "t-nc": "Concrete nouns: you can see or touch them (dog, park, cake) 具体名词：看得见、摸得着",
    "t-na": "Abstract nouns: feelings and ideas (joy, kindness) 抽象名词：感觉和想法",
    "t-ns": "ness, ship, hood (kindness, friendship, childhood) 用 ness、ship、hood 变出抽象名词",
    "t-vs": "Only one: the verb gets an s (The dog runs.) 只有一个：动词加 s",
    "t-vn": "More than one: no s (The dogs run.) 不止一个：动词不加 s",
    "t-vb": "am, is, are (I am, you are, it is) am、is、are 的用法",
    "t-vh": "has and have (Kim has, we have) has 和 have 的用法",
    "t-vw": "was and were (it was, they were) was 和 were 的用法",
    "t-jc": "and, but, or, so and、but、or、so 的用法",
    "t-js": "because, when, if because、when、if 的用法",
    "t-jh": "which part can stand alone 哪一句能单独成句",
    "t-ts": "simple sentences 简单句 (一个火车头)",
    "t-tc": "compound sentences 并列句 (两个火车头)",
    "t-tx": "complex sentences 复合句 (火车头 + 小车厢)",
    "t-mf": "the first word of a title is big 标题第一个词要大写 (The Little Frog)",
    "t-ms": "star words are big 标题里重要的词要大写 (Ben Loves Pizza, This Is My Dog)",
    "t-ml": "little words in the middle are small 标题中间的小词要小写 (a, the, and, in, of)",
    "t-me": "the last word of a title is big 标题最后一个词要大写 (Let the Cat In)",
    "t-ap": "the parts of an address 地址的四个部分：街道、城市、州、邮编",
    "t-ac": "a comma between city and state 城市和州之间加逗号 (Miami, Florida)",
    "t-as": "a comma after the street and after the city 街道后和城市后加逗号",
    "t-an": "where no comma goes in an address 地址里不加逗号的地方（门牌号后、邮编前）",
    "t-dq": "quotation marks hold the speech 引号抱住说出来的话 (“I am hungry,” said Mo.)",
    "t-dc": "the comma in dialogue 对话里的逗号 (Mo said, “I am hungry.”)",
    "t-dp": "? and ! in dialogue 对话里的问号和感叹号 (“Can I play?” asked Kim.)",
    "t-dl": "big and small letters in dialogue 对话里的大小写 (“We can sing,” said Mia.)",
    "t-om": "what a possessive means 所有格表示“谁的” (Mia’s hat)",
    "t-oo": "a singular noun: add ’s 单数名词加 ’s (the dog’s bone)",
    "t-os": "a plural noun that ends in s: only an apostrophe 以 s 结尾的复数名词只加撇号 (the dogs’ bowls)",
    "t-oi": "a plural noun that does not end in s: add ’s 不以 s 结尾的复数名词加 ’s (the children’s toys)",
    "t-on": "just a plural, no apostrophe 只是复数，不加撇号 (two cats)",
    "t-xa": "just add the suffix 直接加后缀 (help, helped)",
    "t-xe": "drop the silent e 去掉不发音的 e 再加后缀 (smile, smiled)",
    "t-xd": "double the last consonant 双写最后一个辅音字母 (sit, sitting)",
    "t-xy": "change y to i 把 y 变成 i 再加后缀 (cry, cries)",
    "t-xh": "hopping or hoping 双写不双写，意思不同 (hop, hope)",
    "t-gm": "one word for a whole group 一个词表示一整群 (one herd)",
    "t-gp": "groups of people 表示人的集合名词 (team, class, family, crowd)",
    "t-ga": "groups of animals 表示动物的集合名词 (herd, flock, school)",
    "t-gt": "groups of things 表示东西的集合名词 (a bunch of grapes)",
    "t-uw": "who or what the sentence is about 句子缺了“谁或什么” (The bear)",
    "t-ud": "what they do 句子缺了“做什么、怎么样” (plays the drum)",
    "t-uc": "a complete sentence or not 句子完整不完整 (The bear plays the drum.)",
    "t-qk": "a detail that tells what kind 细节：什么样的 (the green frog)",
    "t-qp": "the adjective goes before the noun 形容词放在名词前面 (a red hat)",
    "t-qw": "a detail that tells where or when 细节：在哪里、什么时候 (in the pond)",
    "t-qd": "two details in one sentence 一个句子加上两个细节",
    "t-wo": "words in the right order 把词排好顺序 (Ben kicks the ball.)",
    "t-wm": "who comes first changes the meaning 谁在前面，意思不一样 (The dog chases the cat. The cat chases the dog.)",
    "t-wg": "move the whole group to the front 整组词搬到句首 (In the rain the ducks swim.)",
    "t-ws": "a new order with the same meaning 词序变了，意思一样 (Today we sail. We sail today.)",
    "t-zn": "every day (now) or last night (past)? 句子说的是每天还是昨晚 (Kim sits. / Kim sat.)",
    "t-zp": "the past tense form 认出动词的过去式 (find → found)",
    "t-zv": "the new vowel in the past tense 过去式换成哪个元音 (sit → sat)",
    "t-zw": "the right verb in the past tense 选对动词，用对过去式 (Dad wrote a letter.)",
    "t-ma": "match the verb and its past tense 认出动词的过去式 (go → went)",
    "t-mb": "what the past tense verb means 看懂过去式的意思 (The bear ate the pie.)",
    "t-mc": "the right verb in the past tense 选对动词，用对过去式 (Kim made a hat.)",
    "t-md": "find and fix the verb 找出动词，改成过去式 (Last night, Ben went to the park.)",
    "t-pna": "the irregular plural noun 拼写不规则复数名词 (one mouse, two mice)",
    "t-pnb": "one, or more than one 分清单数名词和复数名词 (a tooth / five teeth)",
    "t-pnc": "nouns that do not change 单复数相同的名词 (one fish, two fish; one sheep, two sheep)",
    "t-pnd": "the right plural noun in a sentence 在句子里选对复数名词 (Three geese sing.)",
    "t-aaa": "adjectives: what kind? 形容词说的是什么样的 (a red hat)",
    "t-aab": "adverbs: how? 副词说的是怎样做 (walks slowly)",
    "t-aac": "which word it describes 找出被描述的词 (形容词描述名词，副词描述动词)",
    "t-aad": "read the adjective and the adverb 读懂句子里的形容词和副词",
    "t-ipa": "describe a noun or an action 描述名词还是动作 (a slow turtle / walks slowly)",
    "t-ipb": "add the suffix -ly, or not 要不要加后缀 -ly (quiet / quietly)",
    "t-ipc": "after am, is, are: an adjective am, is, are 后面用形容词 (The turtle is slow.)",
    "t-ipd": "good or well good 还是 well (a good song / sings well)",
    "t-cpa": "common noun or proper noun 普通名词还是专有名词 (a lake / Lake Erie)",
    "t-cpb": "capital letter or small letter 首字母大写还是小写 (Texas / a river)",
    "t-cpc": "two words in a name: two capital letters 名字有两个词，两个词都要大写 (Nile River)",
    "t-cpd": "names of places on signs 路牌上的地名大写 (York Street)",
    "t-cha": "a holiday or an ordinary day 节日名称要大写，普通日子不用 (New Year / a snowy day)",
    "t-chb": "names of holidays: a capital letter for every word 节日名称里每个词的首字母都大写 (Labor Day)",
    "t-chc": "names of products: capital letters 产品名称的大写 (Crunchy Cloud crackers)",
    "t-chd": "names in an ad 广告里的名称大写 (Try Dragon Loops!)",
    "t-lea": "commas after the greeting and the closing 称呼和结尾敬语后面的逗号 (Dear Mo, / Your friend,)",
    "t-leb": "the parts of a letter in order 书信各部分的顺序 (greeting, body, closing, name)",
    "t-lec": "where to stop when you read a letter 读信时在逗号处停顿",
    "t-led": "commas in your own letter 自己写信时的逗号 (Dear Friend,)",
    "t-coa": "which letter leaves in a contraction 缩写形式里去掉哪个字母 (I am → I'm)",
    "t-cob": "where the apostrophe goes 撇号的位置 (he's, they're)",
    "t-coc": "the contraction that fits the picture 选对缩写形式 (She's my mom.)",
    "t-cod": "contractions in sentences 句子里的缩写形式 (They're on the horns!)",
    "t-nta": "contractions with not: which letter goes out not 的缩写：去掉哪个字母 (is not → isn't)",
    "t-ntb": "is or isn't, are or aren't 用 is 还是 isn't，are 还是 aren't",
    "t-ntc": "choosing can't, don't, doesn't or won't 选对 can't, don't, doesn't, won't",
    "t-ntd": "contractions with not in sentences 在句子里用 not 的缩写",
    "t-owa": "the owner gets ’s ’s 加在主人后面 (the dog's bone)",
    "t-owb": "dogs or dog's 用 dogs 还是 dog's",
    "t-owc": "whose is it? choosing the owner 是谁的？选对主人",
    "t-owd": "a name with or without ’s 名字后面要不要加 ’s",
    "t-gda": "short vowel: dge 短元音后面用 dge (badge)",
    "t-gdb": "long vowel: ge 长元音后面用 ge (cage)",
    "t-gdc": "short or long vowel: which one do you hear? 听一听，是短元音还是长元音",
    "t-oya": "the word ends: oy 在词尾用 oy (boy)",
    "t-oyb": "more letters follow: oi 后面还有字母用 oi (coin)",
    "t-oyc": "which letters do you hear? 听一听，用哪两个字母",
    "t-dica": "look at the first letter 先看第一个字母",
    "t-dicb": "same first letter: look at the second letter 第一个字母一样，看第二个字母",
    "t-dicc": "look it up, then write it right 先查字典，再写对",
    "t-1ca": "words that name places 地方的名称 (farm, shop)",
    "t-1cb": "a noun is a name, not an action 名词是名称，不是动作",
    "t-1cc": "person, place, animal, or thing 人、地方、动物、东西，选对哪一类",
    "t-1pa": "the name of one special person 一个人自己的名字 (Mia, Ben)",
    "t-1pb": "a name begins with a capital letter 名字的第一个字母要大写",
    "t-1pc": "words for any person or animal 可以指任何一个的词 (boy, girl)",
    "t-1oa": "the word with ’s is the owner ’s 前面的词是主人 (the cow’s hat)",
    "t-1ob": "first the owner, then the thing 先说主人，再说东西",
    "t-1oc": "owner or not? 是主人才加 ’s",
    "t-1sa": "hear the s: one or more than one 听词尾的 s：一个还是一个以上",
    "t-1sb": "plural nouns name more than one 复数名词表示一个以上",
    "t-1sc": "add s or es 加 s 还是 es (hats, foxes)",
    "t-1sd": "one cake, two cakes: one 后面用单数，two 后面用复数",
    "t-1va": "one: the verb takes s 一个：动词加 s (He hops); more than one: no s (We hop)",
    "t-1vb": "listen to the verb: one or more than one 听动词：一个还是一个以上",
    "t-1vc": "he slides, we slide: slides 和 slide 配谁",
    "t-1vd": "where does the s go? s 放在名词后面还是动词后面 (The dogs run. The dog runs.)",
    "t-1ua": "he, she, it, they: who is it? 听代词，找对象",
    "t-1ub": "a pronoun takes the place of the noun 用代词代替名词",
    "t-1uc": "I, you, we: who speaks? 看谁在说话",
    "t-1ud": "look at the picture and pick the pronoun 看图选代词",
    "t-1ba": "him, her, it, them: who or what is it? 听代词，找对象",
    "t-1bb": "the pronoun after the verb 动词后面用什么代词 (The dog follows him.)",
    "t-1bc": "me, you, us: who speaks? 看谁在说话，用 me, you 还是 us",
    "t-1bd": "who gets the action? 谁接受动作",
    "t-1ha": "his, her, its, their: who is the owner? 听词，找主人",
    "t-1hb": "look at the owner and pick the word 看主人，选 his, her, its, their",
    "t-1hc": "my, your, our: who speaks? 看谁在说话，用 my, your 还是 our",
    "t-1hd": "the owner, not the wearer 看主人，不看谁穿着",
    "t-1ia": "everyone, someone, no one: how many people? 有多少人？",
    "t-1ib": "everything, something, nothing: how many things? 有多少东西？",
    "t-1ic": "a person or a thing? 是人还是东西？用 -one 还是 -thing",
    "t-1id": "all or one, a person or a thing 全部还是一个，人还是东西",
    "t-1ja": "is the action over? 动作结束了吗？washed 还是 wash",
    "t-1jb": "yesterday or now? 昨天还是现在？played 还是 plays",
    "t-1jc": "verbs with ed 加 ed 的动词 (planted, pulled, kicked, painted)",
    "t-1jd": "with ed the action is over 有 ed，动作就结束了",
    "t-1ka": "now or later? 现在还是以后？rains 还是 will rain",
    "t-1kb": "yesterday, now, tomorrow 昨天、现在、明天：painted, paint, will paint",
    "t-1kc": "will fall or falls? 还没掉还是正在掉？",
    "t-1kd": "before, now, after 之前、正在、之后：will open, opens, opened",
    "t-1la": "colour and size 颜色和大小 (the small brown dog)",
    "t-1lb": "what kind? 什么样的？选对形容词 (red, happy, small, soft)",
    "t-1lc": "find the adjective in the sentence 在句子里找出形容词",
    "t-1ld": "two opposites 一对反义词：long 还是 short，big 还是 small",
    "t-1ma": "hear the first sound 听开头的音：an apple, a kite",
    "t-1mb": "a or an? 用 a 还是 an？",
    "t-1mc": "a box: any box; the box: we know which one 随便哪一个用 a，知道是哪一个用 the",
    "t-1md": "new: a dog; again: the dog 第一次说用 a，再说一次用 the",
    "t-1na": "One: this is for near, that is for far 一个：近的用 this，远的用 that",
    "t-1nb": "More than one: these for near, those for far 不止一个：近的用 these，远的用 those",
    "t-1fa": "under: below it 在……下面",
    "t-1fb": "behind: at the back of it 在……后面",
    "t-1fc": "between: one on each side 在两个中间",
    "t-1fd": "beyond: far past it, on the other side 在……的那一边，远处",
    "t-1fe": "toward: on the way, not there yet 朝着……去，还没到",
    "t-1ga": "before: earlier than the show 在……之前",
    "t-1gb": "during: while the show is on 在……期间：开始以后、结束以前",
    "t-1gc": "after: when it is over 在……之后",
    "t-1qa": "and: both 和，两个都要",
    "t-1qb": "or: only one 或者，只选一个",
    "t-1qc": "but: a surprise 但是，后面是意外",
    "t-1da": "because: the reason 因为，后面是原因",
    "t-1db": "so: what happens then 所以，后面是结果",
    "t-1ea": "statement: tells something 陈述句：告诉别人一件事，句末用句号",
    "t-1eb": "question: asks something 疑问句：提问，想得到回答，句末用问号",
    "t-1ya": "command: verb first 祈使句：让别人做一件事，用动词开头",
    "t-1yb": "exclamation: What a big cake! 感叹句：表达强烈的感情，句末用感叹号",
    "t-1yc": "question: asks something 疑问句：提问，句末用问号",
    "t-1yd": "statement: tells something 陈述句：告诉别人一件事，句末用句号",
    "t-1za": "what kind: before the noun 什么样的：形容词放在名词前面",
    "t-1zb": "where: at the end 在哪里：介词短语放在句子最后",
    "t-1zc": "when: at the end 什么时候：时间短语放在句子最后",
    "t-1zd": "two sentences: comma + and 两个句子连成一句：逗号 + and",
    "t-1wa": "days and months: capital letter 星期和月份的名称，首字母大写",
    "t-1wb": "the comma: between day and year 逗号放在日和年之间",
    "t-1wc": "month, day, year 日期的三个部分：月、日、年",
    "t-1xa": "a comma between two things 列举的东西之间加逗号",
    "t-1xb": "read the commas: two or three things 看逗号，数一数有几样东西",
    "t-1xc": "commas between actions 几个动作之间加逗号",
    "t-1xd": "three things: a comma before and; two things: no comma 三样东西：and 前面也加逗号；两样东西：不加",
    "t-bw": "both halves are complete sentences 并列句的两半都是完整的句子 (Kim draws, and Mia reads.)",
    "t-ba": "and adds one more thing 用 and 再加一件事",
    "t-bb": "but tells something different 用 but 说不一样的事 (The dog is tired, but it dances.)",
    "t-bt": "one sentence or two 一个句子还是两个句子 (Kim and Mia dance.)",
    "t-bf": "read both halves 两半都要读懂 (The dog dances, but the cat sleeps.)",
    "t-rm": "myself and yourself: myself 和 yourself (I see myself.)",
    "t-rh": "himself, herself, itself: himself、herself 和 itself (Dad dries himself.)",
    "t-rp": "ourselves, yourselves, themselves: ourselves、yourselves 和 themselves (We dry ourselves.)",
    "t-ry": "yourself or yourselves: 对一个人说 yourself，对两个或更多人说 yourselves",
    "t-rs": "spelling reflexive pronouns: self or selves 反身代词的拼写：单数 self，复数 selves",
    "t-rv": "a reflexive pronoun or him, her, them: 反身代词还是 him、her、them (He washes himself. He washes him.)",
    "t-p1": "she, he, it: only one she、he、it：只有一个",
    "t-pm": "they and we: more than one they、we：不止一个",
    "t-po": "her, his, its, their: who the owner is her、his、its、their：东西是谁的",
    "t-ny": "Words ending in y: y → i + ness (happy → happiness) 以 y 结尾：y 变 i 再加 ness",
  };
  function nameOf(id) {
    var out = null;
    Object.keys(CATALOG).forEach(function (g) { Object.keys(CATALOG[g]).forEach(function (p) { levels(g, p).forEach(function (l) { if (l.id === id) out = l; }); }); });
    return out;
  }
  function report(data) {
    var lv = data && data.lv ? data.lv : null, ids = lv ? Object.keys(lv).filter(function (k) { return lv[k] && lv[k].plays; }) : [];
    if (!ids.length) return "";
    var h = '<span class="ac-lab">English Skills 英语专项练习</span>';
    ids.forEach(function (id) {
      var L = lv[id], n = nameOf(id), weak = Object.keys(L.lastMiss || {}).filter(function (t) { return L.lastMiss[t] > 0 && TAGS[t]; });
      h += '<div style="padding:6px 0;border-bottom:1px solid #EEF2F7"><div style="display:flex;justify-content:space-between;gap:10px;font-size:13px"><b>' + esc(n ? n.en + " " + n.zh : id) + "</b><span>" + starRow(L.best || 0, 15) + "</span></div>" +
        '<small style="font-size:12px;color:#4A5878;font-weight:700">Played ' + L.plays + " time" + (L.plays > 1 ? "s" : "") + " · 玩了 " + L.plays + " 次" + (L.lastStars ? " · last time 上次 " + L.lastStars + " ★" : "") + "</small>" +
        (weak.length ? '<div style="margin-top:4px">' + weak.map(function (t) { return '<span style="display:inline-block;margin:2px 4px 2px 0;padding:2px 9px;border-radius:99px;background:#FFE3DE;font-weight:800;font-size:12px">' + esc(TAGS[t]) + "</span>"; }).join("") + "</div>" : "") + "</div>";
    });
    return h + '<small style="display:block;margin-top:4px;font-size:12px;color:#4A5878;font-weight:700">Pink tags: what was missed last time. 粉色标签：上次答错的知识点。</small>';
  }
  root.EnglishSkills = { report: report, open: open, home: home, refresh: refresh, stars: stars, levels: levels, catalog: CATALOG, myGrade: myGrade };
  if (doc.readyState === "loading") doc.addEventListener("DOMContentLoaded", refreshButton); else refreshButton();
})(window);
