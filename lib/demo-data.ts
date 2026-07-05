// デモデータ（プロトタイプ用。Supabase接続後はDBのシードデータに置き換え）
// 問題・解説はすべて独自作成（CISTEC過去問の転載・類似再現はしない方針）
import { Member, Contract, Plan, PlanCourse, Course, Section, Lesson, Question, Progress, QuizResult, Favorite } from "./types";

export const demoPlans: Plan[] = [
  { id: "p-assoc", name: "STC Associate合格プラン", description: "基礎＋Associate対策コース", sortOrder: 1 },
  { id: "p-adv", name: "STC Advanced合格プラン", description: "基礎＋Associate＋Advanced対策コース", sortOrder: 2 },
  { id: "p-exp", name: "STC Expert合格プラン", description: "基礎から Expert 対策までの全対策コース", sortOrder: 3 },
  { id: "p-legal", name: "STC Legal Expert合格プラン", description: "基礎＋法令特化（Legal Expert対策）コース", sortOrder: 4 },
  { id: "p-all", name: "全レベル見放題プラン", description: "安貿ナビの全コースが見放題", sortOrder: 5 },
];

export const demoCourses: Course[] = [
  { id: "c-basic", title: "安全保障貿易管理 基礎コース", description: "外為法・輸出管理の全体像を最短で理解する（全レベル共通の土台）", sortOrder: 1, isPublished: true },
  { id: "c-assoc", title: "STC Associate 対策コース", description: "新任担当者向け。頻出テーマを独自問題で固める", sortOrder: 2, isPublished: true },
  { id: "c-adv", title: "STC Advanced 対策コース", description: "該非判定・取引審査の実務力を鍛える中級対策", sortOrder: 3, isPublished: true },
  { id: "c-exp", title: "STC Expert 対策コース", description: "上級者向け。制度横断の応用力と実務判断を仕上げる", sortOrder: 4, isPublished: true },
  { id: "c-legal", title: "STC Legal Expert 対策コース", description: "外為法令の条文体系に特化した法令上級対策", sortOrder: 5, isPublished: true },
];

export const demoPlanCourses: PlanCourse[] = [
  // Associate合格プラン
  { planId: "p-assoc", courseId: "c-basic" },
  { planId: "p-assoc", courseId: "c-assoc" },
  // Advanced合格プラン
  { planId: "p-adv", courseId: "c-basic" },
  { planId: "p-adv", courseId: "c-assoc" },
  { planId: "p-adv", courseId: "c-adv" },
  // Expert合格プラン
  { planId: "p-exp", courseId: "c-basic" },
  { planId: "p-exp", courseId: "c-assoc" },
  { planId: "p-exp", courseId: "c-adv" },
  { planId: "p-exp", courseId: "c-exp" },
  // Legal Expert合格プラン
  { planId: "p-legal", courseId: "c-basic" },
  { planId: "p-legal", courseId: "c-legal" },
  // 全レベル見放題
  { planId: "p-all", courseId: "c-basic" },
  { planId: "p-all", courseId: "c-assoc" },
  { planId: "p-all", courseId: "c-adv" },
  { planId: "p-all", courseId: "c-exp" },
  { planId: "p-all", courseId: "c-legal" },
];

export const demoMembers: Member[] = [
  { id: "u-admin", name: "宮本 悠樹", email: "info@life-m-c.com", role: "admin", status: "active", theme: "standard", lastLoginAt: "2026-07-04T09:00:00", createdAt: "2026-07-01" },
  { id: "u-hanako", name: "デモ会員 花子", email: "member@demo.jp", role: "member", status: "active", theme: "rose", lastLoginAt: "2026-07-02T21:14:00", createdAt: "2026-09-15" },
  { id: "u-sato", name: "佐藤 美咲", email: "sato@demo.jp", role: "member", status: "active", theme: "rose", lastLoginAt: "2026-06-28T09:40:00", createdAt: "2026-09-20" },
  { id: "u-tanaka", name: "田中 由紀", email: "tanaka@demo.jp", role: "member", status: "active", theme: "standard", lastLoginAt: "2026-05-12T18:03:00", createdAt: "2025-06-01" },
  { id: "u-suzuki", name: "鈴木 恵", email: "suzuki@demo.jp", role: "member", status: "suspended", theme: "rose", lastLoginAt: "2026-04-02T11:20:00", createdAt: "2026-10-01" },
];

// 契約（会員×プラン）: 有効期限・無効化は契約単位
export const demoContracts: Contract[] = [
  { userId: "u-hanako", planId: "p-all", expiresAt: "2027-09-14", status: "active", createdAt: "2026-09-15" },
  { userId: "u-sato", planId: "p-assoc", expiresAt: "2026-07-25", status: "active", createdAt: "2026-09-20" },
  { userId: "u-tanaka", planId: "p-assoc", expiresAt: "2026-06-01", status: "active", createdAt: "2025-06-01" }, // 全契約が期限切れ→ログイン不可
  { userId: "u-suzuki", planId: "p-adv", expiresAt: "2027-09-30", status: "active", createdAt: "2026-10-01" },
];

export const demoSections: Section[] = [
  { id: "s1", courseId: "c-basic", title: "0章 講座を始める前に", sortOrder: 1 },
  { id: "s2", courseId: "c-basic", title: "1章 安全保障貿易管理の全体像", sortOrder: 2 },
  { id: "s3", courseId: "c-basic", title: "2章 リスト規制とキャッチオール規制", sortOrder: 3 },
  { id: "s4", courseId: "c-assoc", title: "1章 Associate 頻出テーマ演習", sortOrder: 1 },
  { id: "s5", courseId: "c-adv", title: "1章 該非判定の実務", sortOrder: 1 },
  { id: "s6", courseId: "c-exp", title: "1章 制度横断の応用演習", sortOrder: 1 },
  { id: "s7", courseId: "c-legal", title: "1章 外為法令の体系", sortOrder: 1 },
];

export const demoLessons: Lesson[] = [
  { id: "l1", sectionId: "s1", title: "この講座で学べること", description: "安貿ナビの学習ゴール（CISTEC試験合格）と進め方を説明します。", videoId: "dQw4w9WgXcQ", pdfUrl: "", sortOrder: 1, isPublished: true },
  { id: "l2", sectionId: "s1", title: "学習の進め方と達成率の見方", description: "視聴→確認テストの流れと達成率の見方を説明します。", videoId: "dQw4w9WgXcQ", pdfUrl: "", sortOrder: 2, isPublished: true },
  { id: "l3", sectionId: "s2", title: "なぜ輸出管理が必要か（外為法の目的）", description: "大量破壊兵器の拡散防止と外為法に基づく輸出管理の全体像。", videoId: "dQw4w9WgXcQ", pdfUrl: "", sortOrder: 1, isPublished: true },
  { id: "l4", sectionId: "s2", title: "規制対象：貨物の輸出と技術の提供", description: "「モノ」だけでなく「技術（役務取引）」も規制対象になることを学びます。", videoId: "dQw4w9WgXcQ", pdfUrl: "", sortOrder: 2, isPublished: true },
  { id: "l5", sectionId: "s3", title: "リスト規制の仕組み", description: "輸出貿易管理令 別表第1・外為令別表による品目規制の考え方。", videoId: "dQw4w9WgXcQ", pdfUrl: "", sortOrder: 1, isPublished: true },
  { id: "l6", sectionId: "s3", title: "キャッチオール規制（おそれ・インフォーム）", description: "リスト規制品以外を補完するキャッチオール規制の要件。", videoId: "dQw4w9WgXcQ", pdfUrl: "", sortOrder: 2, isPublished: true },
  { id: "l7", sectionId: "s4", title: "演習① 該非判定の基本フロー", description: "独自問題で該非判定の流れを確認します。", videoId: "dQw4w9WgXcQ", pdfUrl: "", sortOrder: 1, isPublished: true },
  { id: "l8", sectionId: "s5", title: "パラメータシートの読み方", description: "該非判定書類の構成と実務チェックポイント。", videoId: "dQw4w9WgXcQ", pdfUrl: "", sortOrder: 1, isPublished: true },
  { id: "l9", sectionId: "s7", title: "外為法の条文構造と政省令の関係", description: "法律→政令→省令→通達のピラミッドを俯瞰します。", videoId: "dQw4w9WgXcQ", pdfUrl: "", sortOrder: 1, isPublished: true },
  { id: "l10", sectionId: "s6", title: "応用演習① 取引審査の総合判断", description: "顧客・用途・品目を横断して判断する総合演習。", videoId: "dQw4w9WgXcQ", pdfUrl: "", sortOrder: 1, isPublished: false },
];

export const demoQuestions: Question[] = [
  // l1: 講座の使い方（システム理解）
  { id: "q1", lessonId: "l1", questionText: "この講座の最終ゴールとして正しいものはどれ？", choices: ["動画をすべて視聴すること", "CISTEC試験に合格し実務で活かすこと", "問題を暗記すること", "教材をダウンロードすること"], correctIndex: 1, explanation: "合格と、その先の輸出管理実務で使える知識の定着がゴールです。" },
  { id: "q2", lessonId: "l1", questionText: "レッスンが「完了」になる条件は？", choices: ["動画を開くこと", "視聴完了＋確認テスト合格", "テストを1回受けること", "資料をダウンロードすること"], correctIndex: 1, explanation: "最後まで視聴し、テストに合格すると完了になります。" },
  { id: "q3", lessonId: "l1", questionText: "確認テストの合格ラインは？", choices: ["3問正解", "4問正解", "5問正解", "合格基準はない"], correctIndex: 1, explanation: "5問中4問（80%）の正解で合格です。" },
  { id: "q4", lessonId: "l1", questionText: "テストに不合格だった場合は？", choices: ["再挑戦できない", "翌日まで待つ", "何度でも再挑戦できる", "管理者に申請する"], correctIndex: 2, explanation: "回数無制限で再挑戦できます。" },
  { id: "q5", lessonId: "l1", questionText: "達成率はどこで確認できる？", choices: ["ダッシュボード", "ログイン画面", "メール", "確認できない"], correctIndex: 0, explanation: "ダッシュボードに全体達成率が表示されます。" },
  { id: "q6", lessonId: "l1", questionText: "自分の契約プランで閲覧できるのは？", choices: ["全コース", "プランに割り当てられたコースのみ", "基礎コースのみ", "管理者が毎回指定する"], correctIndex: 1, explanation: "契約プランに紐づくコースだけが表示されます。" },
  // l3: 外為法の目的（独自問題）
  { id: "q7", lessonId: "l3", questionText: "日本の安全保障輸出管理の根拠となる法律はどれ？", choices: ["関税法", "外国為替及び外国貿易法（外為法）", "不正競争防止法", "独占禁止法"], correctIndex: 1, explanation: "安全保障輸出管理は外為法とその政省令に基づいて行われます。" },
  { id: "q8", lessonId: "l3", questionText: "安全保障輸出管理の主な目的として最も適切なものは？", choices: ["国内産業の保護", "関税収入の確保", "大量破壊兵器等の拡散防止と国際的な平和・安全の維持", "為替レートの安定"], correctIndex: 2, explanation: "大量破壊兵器や通常兵器の拡散を防ぎ、国際的な平和と安全を維持することが目的です。" },
  { id: "q9", lessonId: "l3", questionText: "輸出管理の体制構築が実質的に必要になる組織として適切でないものは？", choices: ["輸出を行う製造業", "海外と共同研究を行う大学", "技術者を海外へ出張させる商社", "国内販売のみで海外との取引・技術のやり取りが一切ない小売店"], correctIndex: 3, explanation: "貨物の輸出や技術の海外提供がある組織はすべて対象になり得ます。" },
  { id: "q10", lessonId: "l3", questionText: "外為法違反のリスクとして正しくないものは？", choices: ["刑事罰", "行政制裁（輸出禁止等）", "社会的信用の失墜", "違反しても罰則は一切ない"], correctIndex: 3, explanation: "外為法違反には刑事罰・行政制裁があり、企業の信用にも重大な影響があります。" },
  { id: "q11", lessonId: "l3", questionText: "国際的な輸出管理の枠組み（レジーム）に含まれないものは？", choices: ["ワッセナー・アレンジメント", "原子力供給国グループ（NSG）", "ミサイル技術管理レジーム（MTCR）", "世界貿易機関（WTO）"], correctIndex: 3, explanation: "WTOは自由貿易の枠組みで、輸出管理レジームではありません。" },
  // l5: リスト規制（独自問題）
  { id: "q12", lessonId: "l5", questionText: "リスト規制品目が定められているのはどれ？", choices: ["輸出貿易管理令 別表第1", "会社法施行規則", "関税定率法 別表", "民法 別表"], correctIndex: 0, explanation: "貨物は輸出貿易管理令別表第1、技術は外為令別表に規定されています。" },
  { id: "q13", lessonId: "l5", questionText: "リスト規制に該当する貨物を輸出する場合に必要なものは？", choices: ["税関への事後報告のみ", "経済産業大臣の許可", "都道府県知事の届出", "特に手続は不要"], correctIndex: 1, explanation: "リスト規制該当品の輸出には経済産業大臣の許可が必要です。" },
  { id: "q14", lessonId: "l5", questionText: "「該非判定」とは何を判定すること？", choices: ["輸出先の国が安全かどうか", "自社の貨物・技術がリスト規制に該当するかどうか", "取引価格が適正かどうか", "納期が守れるかどうか"], correctIndex: 1, explanation: "扱う貨物・技術が規制リストに該当するか否かを判定する手続です。" },
  { id: "q15", lessonId: "l5", questionText: "該非判定を行う主体として最も適切なのは？", choices: ["税関", "輸出者自身", "輸送業者", "銀行"], correctIndex: 1, explanation: "該非判定は輸出者自身の責任で行います（メーカーの判定書等を参考にできます）。" },
  { id: "q16", lessonId: "l5", questionText: "工作機械を海外へ輸出する際の正しい初動は？", choices: ["まず出荷し後から確認する", "スペックを確認しリスト規制への該非判定を行う", "輸出先に判断を任せる", "金額が小さければ確認不要"], correctIndex: 1, explanation: "まず自社品目の該非判定を行うことが輸出管理の第一歩です。" },
];

export const demoProgress: Progress[] = [
  { userId: "u-hanako", lessonId: "l1", viewCount: 3, watchedAt: "2026-07-01T10:00:00", completedAt: "2026-07-02T21:20:00" },
  { userId: "u-hanako", lessonId: "l3", viewCount: 1, watchedAt: "2026-07-02T22:00:00", completedAt: null },
  { userId: "u-sato", lessonId: "l1", viewCount: 2, watchedAt: "2026-06-20T10:00:00", completedAt: "2026-06-20T10:30:00" },
];

export const demoQuizResults: QuizResult[] = [
  { id: "r1", userId: "u-hanako", lessonId: "l1", score: 3, passed: false, takenAt: "2026-07-01T21:00:00" },
  { id: "r2", userId: "u-hanako", lessonId: "l1", score: 5, passed: true, takenAt: "2026-07-02T21:20:00" },
  { id: "r3", userId: "u-sato", lessonId: "l1", score: 4, passed: true, takenAt: "2026-06-20T10:30:00" },
];

export const demoFavorites: Favorite[] = [
  { userId: "u-hanako", lessonId: "l5" },
  { userId: "u-hanako", lessonId: "l6" },
];
