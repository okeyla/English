// 文章清單：新文章加一筆在最上面（依文章日期由新到舊），
// 再建立 articles/<slug>/index.html（範本在專案的 tools/article_template.html）。
// 原始檔（PDF、圖片）放在專案的 文章來源/<slug>/，不會上傳到網站。
window.ARTICLES = [
 {
  "slug": "2026-12-01-jensen-hearing",
  "date": "2026-12-01",
  "kind": "國會證詞",
  "who": "NVIDIA 執行長 黃仁勳",
  "title": "Statement of Jensen Huang",
  "zh": "黃仁勳國會聽證會聲明",
  "sum": "移民故事、AI 晶片政策的三個原則，以及對外界疑慮的謹慎回應和個人道歉。"
 },
 {
  "slug": "2026-11-08-jensen-letter",
  "date": "2026-11-08",
  "kind": "道歉信",
  "who": "NVIDIA 執行長 黃仁勳",
  "title": "A Message to Our Company",
  "zh": "黃仁勳致員工信",
  "sum": "一封負責任的道歉信：直接認錯、不找藉口、分對象說話。"
 },
 {
  "slug": "2026-05-futurum-ai-cake",
  "date": "2026-05",
  "kind": "產業報告",
  "who": "Futurum 研究機構（NVIDIA 委託）",
  "title": "Five Layers of the AI Cake",
  "zh": "AI 五層蛋糕",
  "sum": "能源、晶片、基礎設施、模型、應用：用一個比喻撐起整篇論說文。"
 },
 {
  "slug": "2025-11-10-buffett-thanksgiving",
  "date": "2025-11-10",
  "kind": "致股東信",
  "who": "波克夏董事長 巴菲特",
  "title": "To My Fellow Shareholders",
  "zh": "巴菲特 95 歲的感恩節信",
  "sum": "童年回憶、運氣不公平、交棒與捐款，最後是幾句簡短有力的人生建議。"
 },
 {
  "slug": "2025-nvidia-gb300-power",
  "date": "2025",
  "kind": "技術報告",
  "who": "NVIDIA 開發者部落格",
  "title": "How New GB300 NVL72 Features Provide Steady Power for AI",
  "zh": "學寫架構分明的報告",
  "sum": "問題、解法、結果、意義、結論：五段式報告和每段的關鍵句型。"
 },
 {
  "slug": "2022-05-31-musk-wfh",
  "date": "2022-05-31",
  "kind": "內部信",
  "who": "Tesla 執行長 馬斯克",
  "title": "Remote work is no longer acceptable",
  "zh": "馬斯克要求 Tesla 員工回辦公室",
  "sum": "兩封強硬的短信：規則、理由、反問句，附遠距上班正反論點。"
 },
 {
  "slug": "2018-04-17-musk-productivity",
  "date": "2018-04-17",
  "kind": "內部信",
  "who": "Tesla 執行長 馬斯克",
  "title": "Productivity recommendations",
  "zh": "馬斯克給 Tesla 員工的七條效率建議",
  "sum": "少開會、不用術語、直接溝通：「祈使句＋理由」的建議信寫法。"
 }
];
