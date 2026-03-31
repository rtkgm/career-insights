import { HashRouter, Link, Route, Routes } from 'react-router-dom'

type PageInfo = {
  path: string
  title: string
  description: string
  template: {
    heading: string
    points: string[]
  }[]
  interviewQuestions?: {
    question: string
    answer: string
  }[]
  memoSection?: {
    title: string
    points: string[]
  }
}

const ENABLE_ANONYMIZATION = true

const anonymizationRules: Array<[RegExp, string]> = [
  [/株式会社オプティマイザー/g, 'A社'],
  [/ダイヤモンド・デジタル＆クリエイターズ（DDC）/g, 'B社'],
  [/株式会社ゲオネットワークス/g, 'C社'],
  [/株式会社ビー・オー・スタジオ/g, 'D社'],
  [/中国大連/g, '海外拠点'],
  [/3年くらい/g, '数年'],
  [/4月入社/g, '数か月以内の入社'],
  [/年収は現状維持（前職並み）/g, '年収は現職同等を希望'],
  [/前職並み/g, '現職同等'],
]

function anonymizeText(text: string) {
  return anonymizationRules.reduce((result, [pattern, replacement]) => {
    return result.replace(pattern, replacement)
  }, text)
}

function anonymizePage(page: PageInfo): PageInfo {
  return {
    ...page,
    title: anonymizeText(page.title),
    description: anonymizeText(page.description),
    template: page.template.map((section) => ({
      heading: anonymizeText(section.heading),
      points: section.points.map((point) => anonymizeText(point)),
    })),
    interviewQuestions: page.interviewQuestions?.map((item) => ({
      question: anonymizeText(item.question),
      answer: anonymizeText(item.answer),
    })),
    memoSection: page.memoSection
      ? {
          title: anonymizeText(page.memoSection.title),
          points: page.memoSection.points.map((point) => anonymizeText(point)),
        }
      : undefined,
  }
}

const pages: PageInfo[] = [
  {
    path: '/resume-tips',
    title: '職務経歴書を書くコツ',
    description: '応募ポジションに合わせて、経験を成果ベースで整理する。',
    template: [
      {
        heading: '基本思想: 経験の棚卸しから価値の再定義へ',
        points: [
          '職務経歴書は「何をしたか」ではなく「どんな課題を再現性高く解決できるか」を示す',
          '技術名の列挙より、技術を使って解決した組織課題を上位概念で言語化する',
          '職種名に縛られず「技術と非技術の橋渡し役」など、組織内での役割を明確にする',
        ],
      },
      {
        heading: '準備: Will・Can・Mustの適合分析',
        points: [
          '自己分析の結果をそのまま載せず、応募先のMustに合わせて情報を選別する',
          '企業フェーズに応じて、技術力の訴求と調整力・育成力の訴求を戦略的に配分する',
          '転職理由の負の側面は、長期的に価値を出すための主体的選択として再定義する',
        ],
      },
      {
        heading: '執筆: STAR法で実績をストーリー化する',
        points: [
          'Situation/Taskで背景と課題を示し、読み手が文脈を理解できるようにする',
          'Actionでは技術力だけでなく、巻き込み・標準化・仕組み化などの行動を具体化する',
          'Resultは定量成果と定性評価の両方を記載し、貢献を可視化する',
        ],
      },
      {
        heading: '最適化: 企業課題への逆引きアプローチ',
        points: [
          '求人票や面接で得た「現場の困りごと」から逆算して自己PRを調整する',
          '技術不足の表面的課題ではなく、意思疎通や要件整理の詰まりを解消する役割で訴求する',
          '自分が去った後にも残る仕組み化の実績を示し、シニアとしての市場価値を証明する',
        ],
      },
      {
        heading: 'まとめ: 職務経歴書を面接の背骨にする',
        points: [
          '職務経歴書は書類選考のためだけでなく、面接対話の軸として設計する',
          '「自分の強みが相手のどの痛みを解消するか」を一貫したメッセージにする',
          '年齢や技術トレンドに左右されない、普遍的な価値提供ストーリーを作る',
        ],
      },
    ],
  },
  {
    path: '/interview-qa',
    title: '面接対策のQ&Aリスト',
    description: '頻出質問の意図を理解し、具体エピソードで答える準備をする。',
    template: [
      {
        heading: '自己紹介・転職理由',
        points: [
          '1分版と3分版の自己紹介を用意する',
          '転職理由は前向きな軸（成長・貢献）で整理する',
          '現職への不満だけで終わらない表現にする',
        ],
      },
      {
        heading: '実績深掘りQ&A',
        points: [
          '代表実績を3つ選び、背景と成果を話せるようにする',
          '「なぜその判断をしたか」を説明できるようにする',
          '失敗経験からの学びも1つ準備しておく',
        ],
      },
      {
        heading: '逆質問',
        points: [
          '配属チームの課題や期待役割を聞く質問を作る',
          '評価基準やオンボーディング体制を確認する',
          '調べれば分かる質問は避ける',
        ],
      },
      {
        heading: '面接後の振り返り',
        points: [
          '詰まった質問を記録して次回までに改善する',
          '面接官の反応が良かった話題を再利用する',
          'お礼メッセージで補足したい点を簡潔に送る',
        ],
      },
    ],
    interviewQuestions: [
      {
        question: 'ディレクター職の経験期間は？',
        answer:
          '数年です。ただしフロントエンドがメインで、その傍らで海外拠点の関連会社への発注、進行管理、スケジューリング、工数管理、品質チェックを行っていました。',
      },
      {
        question: 'WEBディレクションは他社でもできるが、なぜ弊社なのか？',
        answer:
          '独自のトラッキングシステムやAI、バーチャルプラットフォームなど、独自で開発しているシステムが多いことに魅力を感じたためです。',
      },
      {
        question: '海外（海外拠点）とのやりとりで気をつけていたことは？',
        answer:
          '難しいビジネス日本語を避け、機械翻訳しやすい簡潔でやさしい日本語を心がけました。また、複雑な依頼にはパワーポイントやフォトショップで図解した画像を共有して説明しました。',
      },
      {
        question: 'AIは使っているか？',
        answer: 'ChatGPTを壁打ちやコード生成に、個人ではCursorも使用しています。',
      },
      {
        question: '転職にあたり大事にしていることは何か？（年収、ワークライフバランスなど）',
        answer:
          '長く腰を据えて働けることです。サービスに愛情を持ち、周囲と信頼関係を築きながら長く働くことを重視しています。',
      },
      {
        question: '希望年収と入社時期は？',
        answer: '年収は現職同等を希望、数か月以内の入社がベストですが、急ぎであれば調整可能です。',
      },
      {
        question: '編集部からのざっくりとした依頼に対し、どう動くか？',
        answer: '事前にワイヤーフレームを作成し、内容に齟齬がないかビジュアルで確認を取ります。',
      },
      {
        question: 'なぜワイヤーフレームを使うのか？',
        answer: 'ビフォー・アフターがわかるように、できるだけビジュアルで修正内容を見せるためです。',
      },
      {
        question: '人間関係でトラブルになったことはあるか？',
        answer: '3社分思い返してみましたが、思い浮かびません。',
      },
      {
        question: '仕事のオンオフの切り替えはどうしているか？',
        answer: '会社の外に出ればオフ、と切り替えています。',
      },
      {
        question: '技術の学び直しはしているか？',
        answer:
          '独学なのでほぼ業務で覚えますが、CSSの学習教材を自作したこともあります。',
      },
      {
        question: '制作現場での「情報整理」とは具体的に何をしたか？',
        answer:
          '大規模サイトなど全貌を知る人がいない場合、詳細なサイトマップを作成して全体像を把握しました。',
      },
      {
        question: 'なぜマニュアル化を行うようになったのか？',
        answer:
          '編集部が自分たちで更新できるように、WIXの設定画面などのメモをマニュアルとして渡したのがきっかけです。',
      },
      {
        question: '橋渡し役として気をつけていることは？',
        answer: '難しい言葉を使わないことです。',
      },
      {
        question: '仕事以外で力を入れていることは？',
        answer: 'AIの勉強とスノーボードです。',
      },
      {
        question: '前職の退職理由（差し支えない範囲で）は？',
        answer:
          'トップダウンの強さ、フロントエンドチームの解体（全員フルスタック化の方針）、ゲーム・マンガ案件の減少が重なったためです。',
      },
      {
        question: '組織改編がなければ転職しなかったか？',
        answer:
          'それが一番の決定打ですが、年齢的な節目や、役割を広げられる環境で働きたいという思いが重なりました。',
      },
      {
        question: '生成AIで仕事はどう変わると思うか？',
        answer:
          '制作スピードが上がります。人の目によるチェック工程さえクリアになれば、非常に早くなると考えています。',
      },
      {
        question: '大切にしていることは？',
        answer: '難しい言葉を使わない、誠実であること、感情を交えないことです。',
      },
      {
        question: 'リーダー的なポジション（マネージャー候補）についてどう思うか？',
        answer: 'やるからには、周囲から信頼を蓄積した状態で役割を担いたいです。',
      },
      {
        question: '自身の長所と短所は？',
        answer:
          '長所は周りを巻き込んで問題を解決する力やマニュアル整備。短所は細かすぎると言われる点ですが、手戻り防止に役立てるよう意識しています。',
      },
      {
        question: '技術力を培うために普段何をしているか？',
        answer:
          'ローカルでの環境構築、技術ブログ（Qiita/note）の購読、ウェビナー視聴などを行っています。',
      },
      {
        question: '苦手な人と話すにはどうしたらいいか？（例：会議に出たがらないコーダーなど）',
        answer: '（※ソースには質問内容の記載はありますが、詳細な回答内容の記述はありません）',
      },
      {
        question:
          'なぜ長く在籍したのにもったいないと思わないのか？／なぜその時に転職しなかったのか？',
        answer: '（※「なぜ辞めたのか」を何度も確認されたとの記録があります）',
      },
      {
        question: 'フリーランスという選択肢はないのか？',
        answer: '（※質問として挙げられていますが、回答の詳細は不明です）',
      },
    ],
  },
  {
    path: '/application-cycle',
    title: '応募サイクルの考え方',
    description: '応募・振り返り・改善を短いサイクルで回し、精度を上げる。',
    template: [
      {
        heading: '週次の応募計画',
        points: [
          '1週間の応募上限（例: 5〜8社）を決める',
          '第一志望だけでなく練習枠の企業も入れる',
          '求人の鮮度を保つため締切を管理する',
          '中途採用は「椅子取りゲーム」の前提で、まず応募母数を十分に確保する',
          '活動全体では50〜60社を目安に、最初から絞り込みすぎず機会を広げる',
          '「話を聞いてみたいか」の直感も初期応募の判断軸として使う',
        ],
      },
      {
        heading: '選考フェーズ管理',
        points: [
          '応募日・返信日・面接日を一覧で管理する',
          '停滞案件は1週間でフォロー連絡する',
          'フェーズごとの通過率を毎週確認する',
          '開始直後に応募を集中させるスタートダッシュで選考の流れを作る',
          '常に3〜4社の面接が並行する状態を維持して比較精度を上げる',
          '退職日や入社希望日から逆算したタイムラインで全選考を同期する',
          '内定回答期限はエージェント経由で調整し、意思決定の時間を確保する',
        ],
      },
      {
        heading: '改善ループ',
        points: [
          '書類落ち理由を仮説化し、職務経歴書を更新する',
          '面接の失点をQ&A集に反映する',
          '2週間単位で応募戦略（業界・職種）を見直す',
          '面接で得た「現場の困りごと」に合わせて、強みの見せ方を都度調整する',
          'Can（できること）をそのまま並べず、相手課題を解く役割に変換して語る',
          '年齢や未経験技術などの懸念点は、職務要約と自己PRに追記して先回りで解消する',
        ],
      },
      {
        heading: 'メンタルと体力の維持',
        points: [
          '1日に求人を見る時間を決めて、その時間を守る',
          '不採用通知は当たり前と受け止める',
          '応募数だけでなく行動達成率も評価する',
        ],
      },
    ]
  },
]

const visiblePages = ENABLE_ANONYMIZATION ? pages.map(anonymizePage) : pages

function HomePage() {
  return (
    <main className="container">
      <h1>転職活動で得た知見</h1>
      <p className="lead">
        転職活動で実際に試して効果があった考え方を、3つのテーマでまとめています。
      </p>
      <section>
        <h2>コンテンツ</h2>
        <ul className="card-list">
          {visiblePages.map((page) => (
            <li key={page.path} className="card">
              <h3>{page.title}</h3>
              <p>{page.description}</p>
              <Link to={page.path}>ページを見る</Link>
            </li>
          ))}
        </ul>
      </section>
    </main>
  )
}

function DetailPage({
  title,
  description,
  template,
  interviewQuestions,
  memoSection,
}: {
  title: string
  description: string
  template: PageInfo['template']
  interviewQuestions?: PageInfo['interviewQuestions']
  memoSection?: PageInfo['memoSection']
}) {
  return (
    <main className="container">
      <p>
        <Link to="/">トップページへ戻る</Link>
      </p>
      <h1>{title}</h1>
      <p className="lead">{description}</p>
      <section>
        <h2>考え方</h2>
        <p className="lead">まずは下の項目を埋めると、ページの骨子が素早く作れます。</p>
        {template.map((section) => (
          <article key={section.heading} className="card">
            <h3>{section.heading}</h3>
            <ul>
              {section.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        ))}
        {interviewQuestions && (
          <article className="card">
            <h3>実際に面接官から受けた質問</h3>
            <ul>
              {interviewQuestions.map((item) => (
                <li key={item.question} className="card-qa">
                  <strong>Q.</strong> {item.question}
                  <br />
                  <strong>A.</strong> {item.answer}
                </li>
              ))}
            </ul>
          </article>
        )}
        {memoSection && (
          <article className="card">
            <h3>{memoSection.title}</h3>
            <ul>
              {memoSection.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </article>
        )}
      </section>
    </main>
  )
}

function App() {
  return (
    <HashRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        {visiblePages.map((page) => (
          <Route
            key={page.path}
            path={page.path}
            element={
              <DetailPage
                title={page.title}
                description={page.description}
                template={page.template}
                interviewQuestions={page.interviewQuestions}
                memoSection={page.memoSection}
              />
            }
          />
        ))}
      </Routes>
    </HashRouter>
  )
}

export default App
