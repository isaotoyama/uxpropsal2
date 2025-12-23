import { KnowledgeArticle } from '../types';

export const mockArticles: KnowledgeArticle[] = [
  {
    id: '1',
    title: 'User Research Methods: A Comprehensive Guide',
    titleJa: 'ユーザーリサーチ手法：包括的なガイド',
    summary: 'Learn about various user research methods including interviews, surveys, usability testing, and ethnographic studies.',
    summaryJa: 'インタビュー、アンケート、ユーザビリティテスト、エスノグラフィック調査など、様々なユーザーリサーチ手法について学ぶ。',
    content: `# User Research Methods: A Comprehensive Guide

User research is the foundation of great user experience design. This guide covers the most effective methods for understanding your users and their needs.

## Primary Research Methods

### 1. User Interviews
One-on-one conversations with users to understand their behaviors, motivations, and pain points.

**When to use:** Early discovery phase, understanding user motivations
**Time required:** 1-2 hours per interview
**Participants:** 5-8 users

### 2. Usability Testing
Observing users as they interact with your product to identify usability issues.

**When to use:** Throughout the design process
**Time required:** 1 hour per session
**Participants:** 5-8 users

### 3. Surveys
Collecting quantitative data from a large number of users about their preferences and behaviors.

**When to use:** Validating assumptions, gathering quantitative data
**Time required:** 2-3 weeks
**Participants:** 100+ users

## Secondary Research Methods

### 1. Analytics Review
Analyzing existing user behavior data from your product.

### 2. Competitive Analysis
Studying competitors' products and user experiences.

### 3. Literature Review
Reviewing academic research and industry reports relevant to your domain.

## Best Practices

1. **Define clear research questions** before starting any research
2. **Choose the right method** for your research questions and constraints
3. **Recruit representative participants** who match your target audience
4. **Document and share findings** with your team and stakeholders
5. **Act on insights** by incorporating findings into your design decisions

Remember: The best research method is the one that helps you make better decisions for your users.`,
    contentJa: `# ユーザーリサーチ手法：包括的なガイド

ユーザーリサーチは、優れたユーザーエクスペリエンスデザインの基盤です。このガイドでは、ユーザーとそのニーズを理解するための最も効果的な手法を説明します。

## 主要リサーチ手法

### 1. ユーザーインタビュー
ユーザーの行動、動機、課題を理解するための1対1の対話。

**使用タイミング：** 初期発見フェーズ、ユーザー動機の理解
**所要時間：** インタビュー1回につき1-2時間
**参加者数：** 5-8名

### 2. ユーザビリティテスト
プロダクトとのインタラクションを観察し、ユーザビリティの問題を特定。

**使用タイミング：** デザインプロセス全体を通じて
**所要時間：** セッション1回につき1時間
**参加者数：** 5-8名

### 3. アンケート調査
多数のユーザーから好みや行動についての定量データを収集。

**使用タイミング：** 仮説の検証、定量データの収集
**所要時間：** 2-3週間
**参加者数：** 100名以上

## 二次リサーチ手法

### 1. アナリティクス分析
プロダクトから既存のユーザー行動データを分析。

### 2. 競合分析
競合他社のプロダクトやユーザーエクスペリエンスを研究。

### 3. 文献レビュー
あなたの分野に関連する学術研究や業界レポートを調査。

## ベストプラクティス

1. **明確なリサーチクエスチョン**をリサーチ開始前に定義する
2. **適切な手法を選択**する（リサーチクエスチョンと制約に基づいて）
3. **代表的な参加者**をターゲット層に合わせて募集する
4. **発見事項を文書化し共有**する（チームやステークホルダーと）
5. **インサイトに基づいて行動**する（発見事項をデザイン決定に組み込む）

重要：最良のリサーチ手法は、ユーザーのためのより良い決定を下すのに役立つ手法です。`,
    category: 'Research',
    tags: ['user research', 'interviews', 'usability testing', 'surveys'],
    author: 'Dr. Sarah Chen',
    publishedAt: new Date('2024-01-15'),
  },
  {
    id: '2',
    title: 'Design Systems: Building Consistent User Experiences',
    titleJa: 'デザインシステム：一貫したユーザーエクスペリエンスの構築',
    summary: 'Learn how to create and maintain design systems that ensure consistency across your product ecosystem.',
    summaryJa: 'プロダクトエコシステム全体で一貫性を確保するデザインシステムの作成と維持方法を学ぶ。',
    content: `# Design Systems: Building Consistent User Experiences

A design system is a collection of reusable components, guided by clear standards, that can be assembled together to build any number of applications.

## Components of a Design System

### 1. Design Tokens
The smallest units of your design system: colors, typography, spacing, and more.

### 2. Component Library
Reusable UI components like buttons, forms, navigation, and cards.

### 3. Pattern Library
Higher-level patterns that combine multiple components.

### 4. Style Guide
Guidelines for voice, tone, and visual identity.

## Benefits

- **Consistency** across all products and platforms
- **Efficiency** in design and development
- **Scalability** for growing teams and products
- **Quality** through tested and refined components

## Implementation Strategy

1. Start small with core components
2. Document everything clearly
3. Get buy-in from development teams
4. Iterate based on usage and feedback
5. Maintain and evolve over time

## Tools and Technologies

- **Figma** for design component libraries
- **Storybook** for development component documentation
- **Design tokens** for consistent values across platforms
- **Version control** for design system evolution

Remember: A design system is never finished - it's a living, evolving product that serves your team and users.`,
    contentJa: `# デザインシステム：一貫したユーザーエクスペリエンスの構築

デザインシステムは、明確な基準に従って導かれた再利用可能なコンポーネントの集合体で、任意の数のアプリケーションを構築するために組み合わせることができます。

## デザインシステムの構成要素

### 1. デザイントークン
デザインシステムの最小単位：色、タイポグラフィ、スペーシングなど。

### 2. コンポーネントライブラリ
ボタン、フォーム、ナビゲーション、カードなどの再利用可能なUIコンポーネント。

### 3. パターンライブラリ
複数のコンポーネントを組み合わせた高レベルのパターン。

### 4. スタイルガイド
声調、トーン、ビジュアルアイデンティティのガイドライン。

## メリット

- 全プロダクト・プラットフォームでの**一貫性**
- デザインと開発の**効率性**
- チームとプロダクト成長のための**拡張性**
- テスト済みで洗練されたコンポーネントによる**品質**

## 実装戦略

1. コアコンポーネントから小さく始める
2. すべてを明確に文書化する
3. 開発チームからの賛同を得る
4. 使用状況とフィードバックに基づいて反復する
5. 時間をかけて維持・発展させる

## ツールと技術

- **Figma** デザインコンポーネントライブラリ用
- **Storybook** 開発コンポーネントドキュメント用
- **デザイントークン** プラットフォーム間での一貫した値の管理
- **バージョン管理** デザインシステムの進化のため

重要：デザインシステムは決して完成することはありません - それはチームとユーザーに奉仕する生きた、進化するプロダクトです。`,
    category: 'Design',
    tags: ['design systems', 'components', 'consistency', 'scalability'],
    author: 'Maria Rodriguez',
    publishedAt: new Date('2024-01-10'),
  },
  {
    id: '3',
    title: 'Accessibility in UX: Designing for Everyone',
    titleJa: 'UXにおけるアクセシビリティ：すべての人のためのデザイン',
    summary: 'Essential guide to creating inclusive digital experiences that work for users with diverse abilities and needs.',
    summaryJa: '多様な能力とニーズを持つユーザーのために機能する包括的なデジタル体験を作成するための必須ガイド。',
    content: `# Accessibility in UX: Designing for Everyone

Accessibility is not optional—it's a fundamental aspect of good user experience design that ensures your product can be used by everyone, regardless of their abilities.

## Understanding Accessibility

Accessibility (a11y) means designing products that can be used by people with:
- Visual impairments (blindness, low vision, color blindness)
- Hearing impairments (deafness, hard of hearing)
- Motor impairments (limited fine motor control, paralysis)
- Cognitive impairments (dyslexia, ADHD, autism)

## WCAG Guidelines

The Web Content Accessibility Guidelines provide four principles:

### 1. Perceivable
Information must be presentable in ways users can perceive.
- Provide text alternatives for images
- Offer captions for videos
- Ensure sufficient color contrast

### 2. Operable
Interface components must be operable by all users.
- Make all functionality keyboard accessible
- Give users enough time to read content
- Avoid content that causes seizures

### 3. Understandable
Information and UI operation must be understandable.
- Use clear, simple language
- Help users avoid and correct mistakes
- Make navigation consistent

### 4. Robust
Content must be robust enough for various assistive technologies.
- Use valid, semantic HTML
- Ensure compatibility with screen readers
- Test with assistive technologies

## Practical Implementation

### Design Phase
- Include accessibility considerations in user personas
- Test color contrast ratios (4.5:1 for normal text)
- Design clear focus states for keyboard navigation
- Plan for alternative text descriptions

### Development Phase
- Use semantic HTML elements
- Implement proper heading hierarchy
- Add ARIA labels where needed
- Test with keyboard navigation only

### Testing Phase
- Use automated accessibility testing tools
- Conduct usability testing with users with disabilities
- Test with screen readers
- Validate color contrast

## Tools and Resources

- **Color contrast analyzers** for testing readability
- **Screen readers** (NVDA, JAWS, VoiceOver) for testing
- **Automated testing tools** (axe, Lighthouse)
- **WAVE** web accessibility evaluation tool

Remember: Accessibility benefits everyone, not just users with disabilities. Curb cuts help wheelchair users, but they also help people with strollers, luggage, and delivery carts.`,
    contentJa: `# UXにおけるアクセシビリティ：すべての人のためのデザイン

アクセシビリティは任意ではありません—それは優れたユーザーエクスペリエンスデザインの基本的な側面であり、能力に関係なく、すべての人がプロダクトを使用できることを保証します。

## アクセシビリティの理解

アクセシビリティ（a11y）とは、以下の人々が使用できるプロダクトをデザインすることを意味します：
- 視覚障害（失明、弱視、色覚異常）
- 聴覚障害（聾、難聴）
- 運動障害（細かい運動制御の制限、麻痺）
- 認知障害（読字障害、ADHD、自閉症）

## WCAGガイドライン

Web Content Accessibility Guidelinesは4つの原則を提供します：

### 1. 知覚可能（Perceivable）
情報はユーザーが知覚できる方法で提示される必要があります。
- 画像にテキスト代替を提供する
- ビデオにキャプションを提供する
- 十分な色のコントラストを確保する

### 2. 操作可能（Operable）
インターフェースコンポーネントはすべてのユーザーが操作できる必要があります。
- すべての機能をキーボードアクセシブルにする
- コンテンツを読むのに十分な時間をユーザーに与える
- 発作を引き起こすコンテンツを避ける

### 3. 理解可能（Understandable）
情報とUIの操作は理解可能である必要があります。
- 明確でシンプルな言語を使用する
- ユーザーが間違いを避け、修正できるようにサポートする
- ナビゲーションを一貫性のあるものにする

### 4. 堅牢（Robust）
コンテンツは様々な支援技術に対して十分に堅牢である必要があります。
- 有効でセマンティックなHTMLを使用する
- スクリーンリーダーとの互換性を確保する
- 支援技術でテストする

## 実践的な実装

### デザインフェーズ
- ユーザーペルソナにアクセシビリティの考慮事項を含める
- 色のコントラスト比をテストする（通常テキストは4.5:1）
- キーボードナビゲーション用の明確なフォーカス状態をデザインする
- 代替テキスト説明を計画する

### 開発フェーズ
- セマンティックHTML要素を使用する
- 適切な見出し階層を実装する
- 必要に応じてARIAラベルを追加する
- キーボードナビゲーションのみでテストする

### テストフェーズ
- 自動アクセシビリティテストツールを使用する
- 障害のあるユーザーとのユーザビリティテストを実施する
- スクリーンリーダーでテストする
- 色のコントラストを検証する

## ツールとリソース

- **色のコントラストアナライザー** 可読性テスト用
- **スクリーンリーダー**（NVDA、JAWS、VoiceOver）テスト用
- **自動テストツール**（axe、Lighthouse）
- **WAVE** ウェブアクセシビリティ評価ツール

重要：アクセシビリティは障害のあるユーザーだけでなく、すべての人に恩恵をもたらします。車椅子用スロープは車椅子ユーザーを助けますが、ベビーカー、荷物、配達カートを使う人々も助けます。`,
    category: 'Accessibility',
    tags: ['accessibility', 'inclusive design', 'WCAG', 'a11y'],
    author: 'David Kim',
    publishedAt: new Date('2024-01-05'),
  },
  {
    id: '4',
    title: 'Information Architecture: Organizing Digital Experiences',
    titleJa: '情報アーキテクチャ：デジタル体験の整理',
    summary: 'Learn how to structure and organize information to create intuitive and findable digital experiences.',
    summaryJa: '直感的で見つけやすいデジタル体験を創造するための情報の構造化と整理方法を学ぶ。',
    content: `# Information Architecture: Organizing Digital Experiences

Information Architecture (IA) is the structural design of shared information environments; the art and science of organizing and labeling websites, intranets, online communities and software to support usability and findability.

## Core Principles

### 1. Organization Systems
How we group and categorize information:
- **Alphabetical** - For reference materials
- **Chronological** - For news, events, processes
- **Topical** - By subject matter
- **Task-oriented** - By user goals
- **Audience-specific** - By user types
- **Hybrid** - Combination of multiple systems

### 2. Labeling Systems
How we represent information:
- **Breadcrumbs** for navigation paths
- **Headings** for content hierarchy
- **Links** that clearly indicate destination
- **Icons** with universal recognition

### 3. Navigation Systems
How users move through information:
- **Global navigation** - Primary site navigation
- **Local navigation** - Section-specific navigation
- **Contextual navigation** - Related content links
- **Supplementary navigation** - Site maps, indexes

### 4. Search Systems
How users look for information:
- **Search interface design**
- **Search result presentation**
- **Query refinement options**
- **Filtering and sorting capabilities**

## IA Design Process

### 1. Research Phase
- **Content audit** - Catalog existing content
- **Competitive analysis** - Study similar sites
- **User research** - Understand user needs and behaviors
- **Stakeholder interviews** - Align on business goals

### 2. Analysis Phase
- **Card sorting** - Understand user mental models
- **Tree testing** - Validate navigation structures
- **First-click testing** - Test initial navigation choices
- **Analytics review** - Understand current user behavior

### 3. Design Phase
- **Site maps** - Visual representation of structure
- **Wireframes** - Layout and navigation design
- **Prototypes** - Interactive testing of concepts
- **Content models** - Define content types and relationships

### 4. Testing Phase
- **Usability testing** - Test navigation and findability
- **A/B testing** - Compare different structures
- **Analytics monitoring** - Track user behavior changes
- **Iterative improvements** - Refine based on feedback

## Best Practices

### For Users
- **Use familiar patterns** that users already understand
- **Create clear hierarchies** with logical relationships
- **Provide multiple paths** to the same content
- **Include helpful wayfinding** to prevent users from getting lost

### For Content
- **Write descriptive labels** that clearly indicate content
- **Group related content** logically
- **Eliminate duplicate content** to reduce confusion
- **Plan for content growth** and evolution

### For Technology
- **Design flexible systems** that can adapt to change
- **Consider technical constraints** early in the process
- **Plan for search engine optimization**
- **Ensure accessibility** in navigation design

## Common Pitfalls

1. **Organization that makes sense only to internal stakeholders**
2. **Too many navigation options** causing decision paralysis
3. **Inconsistent labeling** across the site
4. **Dead ends** with no clear next steps
5. **Ignoring mobile navigation** constraints

## Tools and Techniques

- **Card sorting tools** (OptimalSort, UserZoom)
- **Tree testing tools** (Treejack, UserZoom)
- **Site mapping tools** (Lucidchart, Miro)
- **Wireframing tools** (Figma, Sketch, Adobe XD)
- **Analytics tools** (Google Analytics, Hotjar)

Remember: Good information architecture is invisible to users - they should be able to find what they need without thinking about how the site is organized.`,
    contentJa: `# 情報アーキテクチャ：デジタル体験の整理

情報アーキテクチャ（IA）は、共有情報環境の構造設計です；ユーザビリティと発見可能性をサポートするために、ウェブサイト、イントラネット、オンラインコミュニティ、ソフトウェアを整理し、ラベリングする芸術と科学です。

## 中核原則

### 1. 組織化システム
情報をどのようにグループ化し、分類するか：
- **アルファベット順** - 参考資料用
- **時系列** - ニュース、イベント、プロセス用
- **トピック別** - 主題別
- **タスク志向** - ユーザーの目標別
- **オーディエンス別** - ユーザータイプ別
- **ハイブリッド** - 複数システムの組み合わせ

### 2. ラベリングシステム
情報をどのように表現するか：
- **パンくずリスト** ナビゲーションパス用
- **見出し** コンテンツ階層用
- **リンク** 明確に行き先を示す
- **アイコン** 普遍的に認識される

### 3. ナビゲーションシステム
ユーザーが情報間をどのように移動するか：
- **グローバルナビゲーション** - 主要サイトナビゲーション
- **ローカルナビゲーション** - セクション固有のナビゲーション
- **コンテキストナビゲーション** - 関連コンテンツリンク
- **補完ナビゲーション** - サイトマップ、インデックス

### 4. 検索システム
ユーザーが情報をどのように探すか：
- **検索インターフェースデザイン**
- **検索結果の表示**
- **クエリ改良オプション**
- **フィルタリングとソート機能**

## IAデザインプロセス

### 1. リサーチフェーズ
- **コンテンツ監査** - 既存コンテンツのカタログ化
- **競合分析** - 類似サイトの研究
- **ユーザーリサーチ** - ユーザーニーズと行動の理解
- **ステークホルダーインタビュー** - ビジネス目標の調整

### 2. 分析フェーズ
- **カードソーティング** - ユーザーのメンタルモデルの理解
- **ツリーテスト** - ナビゲーション構造の検証
- **ファーストクリックテスト** - 初期ナビゲーション選択のテスト
- **アナリティクス分析** - 現在のユーザー行動の理解

### 3. デザインフェーズ
- **サイトマップ** - 構造の視覚的表現
- **ワイヤーフレーム** - レイアウトとナビゲーションデザイン
- **プロトタイプ** - コンセプトのインタラクティブテスト
- **コンテンツモデル** - コンテンツタイプと関係の定義

### 4. テストフェーズ
- **ユーザビリティテスト** - ナビゲーションと発見可能性のテスト
- **A/Bテスト** - 異なる構造の比較
- **アナリティクス監視** - ユーザー行動変化の追跡
- **反復改善** - フィードバックに基づく改良

## ベストプラクティス

### ユーザーのために
- **馴染みのあるパターン**をユーザーが既に理解している形で使用する
- **明確な階層**を論理的関係で作成する
- **同一コンテンツへの複数パス**を提供する
- **有用な道案内**を含めてユーザーが迷わないようにする

### コンテンツのために
- **説明的ラベル**を書いてコンテンツを明確に示す
- **関連コンテンツ**を論理的にグループ化する
- **重複コンテンツを削除**して混乱を軽減する
- **コンテンツの成長と進化**を計画する

### テクノロジーのために
- **変化に適応できる柔軟なシステム**をデザインする
- **技術的制約**をプロセス初期に考慮する
- **検索エンジン最適化**を計画する
- **ナビゲーションデザインでのアクセシビリティ**を確保する

## よくある落とし穴

1. **内部ステークホルダーにのみ理解される組織化**
2. **ナビゲーションオプションが多すぎる**ことによる決定麻痺
3. **サイト全体での一貫性のないラベリング**
4. **明確な次のステップがない行き止まり**
5. **モバイルナビゲーション制約の無視**

## ツールとテクニック

- **カードソーティングツール**（OptimalSort、UserZoom）
- **ツリーテストツール**（Treejack、UserZoom）
- **サイトマッピングツール**（Lucidchart、Miro）
- **ワイヤーフレーミングツール**（Figma、Sketch、Adobe XD）
- **アナリティクスツール**（Google Analytics、Hotjar）

重要：良い情報アーキテクチャはユーザーには見えません - サイトがどのように組織されているかを考えることなく、必要なものを見つけることができるはずです。`,
    category: 'Information Architecture',
    tags: ['information architecture', 'navigation', 'site structure', 'findability'],
    author: 'Jennifer Walsh',
    publishedAt: new Date('2024-01-12'),
  },
  {
    id: '5',
    title: 'Prototyping Methods: From Lo-Fi to Hi-Fi',
    titleJa: 'プロトタイピング手法：ロー・ファイからハイ・ファイまで',
    summary: 'Explore different prototyping methods and learn when to use each approach in your design process.',
    summaryJa: '様々なプロトタイピング手法を探求し、デザインプロセスでどのアプローチをいつ使うかを学ぶ。',
    content: `# Prototyping Methods: From Lo-Fi to Hi-Fi

Prototyping is a crucial part of the design process that allows you to test ideas, communicate concepts, and validate assumptions before committing to full development.

## Fidelity Spectrum

### Low Fidelity (Lo-Fi)
**Purpose:** Explore concepts and test basic functionality
**Time:** Minutes to hours
**Tools:** Paper, whiteboards, basic digital tools

**Paper Prototypes**
- Hand-drawn interfaces on paper
- Quick and cheap to create and modify
- Great for early concept testing
- Limited interactivity

**Digital Wireframes**
- Basic layouts without visual design
- Focus on structure and functionality
- Easy to create and iterate
- Can include simple interactions

### Medium Fidelity (Mid-Fi)
**Purpose:** Test user flows and interactions
**Time:** Hours to days
**Tools:** Figma, Sketch, Adobe XD, InVision

**Interactive Wireframes**
- Clickable wireframes with basic interactions
- Test navigation and user flows
- More realistic than static wireframes
- Still focused on functionality over aesthetics

**Gray-box Prototypes**
- Include real content and data
- Basic visual hierarchy
- Test with realistic content
- Faster than high-fidelity prototypes

### High Fidelity (Hi-Fi)
**Purpose:** Test complete user experience
**Time:** Days to weeks
**Tools:** Figma, Framer, Principle, After Effects

**Visual Prototypes**
- Final visual design and branding
- Realistic interactions and transitions
- Test complete user experience
- Ready for developer handoff

**Functional Prototypes**
- Working code with real functionality
- Connect to APIs and databases
- Test technical feasibility
- Can become the actual product

## Prototyping Methods

### 1. Paper Prototyping
**Best for:** Early concept exploration, collaborative workshops

**Process:**
1. Sketch key screens on paper
2. Create interactive elements (buttons, forms)
3. Test with users by manually changing screens
4. Document feedback and iterations

**Pros:** Fast, cheap, encourages collaboration
**Cons:** Limited fidelity, hard to test complex interactions

### 2. Digital Wireframing
**Best for:** Information architecture and layout testing

**Process:**
1. Create basic layouts using wireframing tools
2. Focus on content hierarchy and structure
3. Add simple interactions for navigation
4. Test with stakeholders and users

**Pros:** Quick to create, easy to share and collaborate
**Cons:** Limited visual design, basic interactions only

### 3. Interactive Prototyping
**Best for:** User flow testing and stakeholder buy-in

**Process:**
1. Create realistic interactions and transitions
2. Link screens to simulate complete user journeys
3. Test with users in realistic scenarios
4. Refine based on user feedback

**Pros:** Realistic user experience, great for testing
**Cons:** Time-intensive, can be difficult to change

### 4. Code Prototyping
**Best for:** Technical feasibility and complex interactions

**Process:**
1. Build functional prototypes with real code
2. Connect to APIs and data sources
3. Test performance and technical constraints
4. Use as foundation for final product

**Pros:** Most realistic, tests technical feasibility
**Cons:** Requires development skills, time-intensive

## Choosing the Right Method

### Project Phase
- **Early exploration:** Paper prototypes, low-fi wireframes
- **Concept validation:** Medium-fidelity interactive prototypes
- **Final validation:** High-fidelity prototypes
- **Technical proof:** Code prototypes

### Time and Resources
- **Limited time:** Paper prototypes, basic wireframes
- **Medium timeline:** Interactive prototypes
- **Ample resources:** High-fidelity or code prototypes

### Audience
- **Internal team:** Low to medium fidelity
- **Stakeholders:** Medium to high fidelity
- **Users:** Any fidelity, depending on test goals
- **Developers:** High-fidelity or code prototypes

### Testing Goals
- **Concept validation:** Low fidelity
- **Usability testing:** Medium to high fidelity
- **Visual design validation:** High fidelity
- **Technical feasibility:** Code prototypes

## Best Practices

### Start Low, Go High
- Begin with low-fidelity prototypes
- Increase fidelity as concepts become more validated
- Don't invest in high-fidelity until core concepts are solid

### Match Fidelity to Purpose
- Use the lowest fidelity that will answer your questions
- Don't over-engineer prototypes for simple validation
- Consider your audience and their needs

### Document and Communicate
- Clearly explain what the prototype can and cannot do
- Document assumptions and limitations
- Share insights and learnings with the team

### Iterate Quickly
- Plan for multiple iterations
- Get feedback early and often
- Be prepared to throw away prototypes

## Tools and Technologies

### Design Tools
- **Figma** - Collaborative design and prototyping
- **Sketch** - Mac-based design tool with plugins
- **Adobe XD** - Design and prototyping in one tool
- **InVision** - Prototyping and collaboration platform

### Code-based Tools
- **React** - Component-based prototyping
- **Vue.js** - Progressive framework for prototypes
- **Framer** - Design tool with real code components
- **CodePen** - Quick web-based prototyping

### Specialized Tools
- **Principle** - Timeline-based animation prototyping
- **ProtoPie** - Sensor-based mobile prototyping
- **Marvel** - Simple prototyping and testing platform
- **Balsamiq** - Rapid wireframing tool

Remember: The best prototype is the one that answers your questions with the least effort. Don't prototype for perfection—prototype for learning.`,
    contentJa: `# プロトタイピング手法：ロー・ファイからハイ・ファイまで

プロトタイピングは、本格的な開発にコミットする前に、アイデアをテストし、コンセプトを伝達し、仮説を検証することを可能にするデザインプロセスの重要な部分です。

## 忠実度スペクトラム

### 低忠実度（ロー・ファイ）
**目的：** コンセプトの探求と基本機能のテスト
**時間：** 数分から数時間
**ツール：** 紙、ホワイトボード、基本的なデジタルツール

**ペーパープロトタイプ**
- 紙に手描きのインターフェース
- 作成と修正が迅速で安価
- 初期コンセプトテストに最適
- インタラクティビティは限定的

**デジタルワイヤーフレーム**
- ビジュアルデザインなしの基本レイアウト
- 構造と機能に焦点
- 作成と反復が容易
- シンプルなインタラクションを含むことができる

### 中忠実度（ミッド・ファイ）
**目的：** ユーザーフローとインタラクションのテスト
**時間：** 数時間から数日
**ツール：** Figma、Sketch、Adobe XD、InVision

**インタラクティブワイヤーフレーム**
- 基本的なインタラクション付きのクリッカブルワイヤーフレーム
- ナビゲーションとユーザーフローのテスト
- 静的ワイヤーフレームよりも現実的
- 美的側面よりも機能性に焦点

**グレーボックスプロトタイプ**
- 実際のコンテンツとデータを含む
- 基本的な視覚階層
- 現実的なコンテンツでテスト
- 高忠実度プロトタイプより高速

### 高忠実度（ハイ・ファイ）
**目的：** 完全なユーザーエクスペリエンスのテスト
**時間：** 数日から数週間
**ツール：** Figma、Framer、Principle、After Effects

**ビジュアルプロトタイプ**
- 最終的なビジュアルデザインとブランディング
- 現実的なインタラクションとトランジション
- 完全なユーザーエクスペリエンスのテスト
- 開発者ハンドオフの準備完了

**機能プロトタイプ**
- 実際の機能を持つ動作するコード
- APIやデータベースに接続
- 技術的実現可能性のテスト
- 実際のプロダクトになることができる

## プロトタイピング手法

### 1. ペーパープロトタイピング
**最適用途：** 初期コンセプト探求、協働ワークショップ

**プロセス：**
1. 主要画面を紙にスケッチ
2. インタラクティブ要素（ボタン、フォーム）を作成
3. 画面を手動で変更してユーザーテスト
4. フィードバックと反復を文書化

**長所：** 高速、安価、コラボレーションを促進
**短所：** 忠実度が限定的、複雑なインタラクションのテストが困難

### 2. デジタルワイヤーフレーミング
**最適用途：** 情報アーキテクチャとレイアウトテスト

**プロセス：**
1. ワイヤーフレーミングツールを使用して基本レイアウトを作成
2. コンテンツ階層と構造に焦点
3. ナビゲーション用のシンプルなインタラクションを追加
4. ステークホルダーとユーザーでテスト

**長所：** 作成が迅速、共有とコラボレーションが容易
**短所：** 視覚デザインが限定的、基本的なインタラクションのみ

### 3. インタラクティブプロトタイピング
**最適用途：** ユーザーフローテストとステークホルダーの賛同獲得

**プロセス：**
1. 現実的なインタラクションとトランジションを作成
2. 画面をリンクして完全なユーザージャーニーをシミュレート
3. 現実的なシナリオでユーザーテスト
4. ユーザーフィードバックに基づいて改良

**長所：** 現実的なユーザーエクスペリエンス、テストに最適
**短所：** 時間集約的、変更が困難な場合がある

### 4. コードプロトタイピング
**最適用途：** 技術的実現可能性と複雑なインタラクション

**プロセス：**
1. 実際のコードで機能プロトタイプを構築
2. APIとデータソースに接続
3. パフォーマンスと技術的制約をテスト
4. 最終プロダクトの基盤として使用

**長所：** 最も現実的、技術的実現可能性をテスト
**短所：** 開発スキルが必要、時間集約的

## 適切な手法の選択

### プロジェクトフェーズ
- **初期探求：** ペーパープロトタイプ、ロー・ファイワイヤーフレーム
- **コンセプト検証：** ミッド・ファイインタラクティブプロトタイプ
- **最終検証：** ハイ・ファイプロトタイプ
- **技術的証明：** コードプロトタイプ

### 時間とリソース
- **限定時間：** ペーパープロトタイプ、基本ワイヤーフレーム
- **中期タイムライン：** インタラクティブプロトタイプ
- **豊富なリソース：** ハイ・ファイまたはコードプロトタイプ

### オーディエンス
- **内部チーム：** 低〜中忠実度
- **ステークホルダー：** 中〜高忠実度
- **ユーザー：** テスト目標に応じて任意の忠実度
- **開発者：** ハイ・ファイまたはコードプロトタイプ

### テスト目標
- **コンセプト検証：** 低忠実度
- **ユーザビリティテスト：** 中〜高忠実度
- **ビジュアルデザイン検証：** 高忠実度
- **技術的実現可能性：** コードプロトタイプ

## ベストプラクティス

### 低から始めて高く進む
- 低忠実度プロトタイプから始める
- コンセプトがより検証されるにつれて忠実度を上げる
- コアコンセプトが確実になるまで高忠実度に投資しない

### 忠実度を目的に合わせる
- 質問に答えるのに最低限の忠実度を使用する
- シンプルな検証のためにプロトタイプを過剰エンジニアリングしない
- オーディエンスとそのニーズを考慮する

### 文書化と伝達
- プロトタイプができることとできないことを明確に説明する
- 仮定と制限を文書化する
- インサイトと学習をチームと共有する

### 迅速な反復
- 複数の反復を計画する
- 早期頻繁にフィードバックを得る
- プロトタイプを捨てる準備をしておく

## ツールと技術

### デザインツール
- **Figma** - 協働デザインとプロトタイピング
- **Sketch** - プラグイン付きMacベースデザインツール
- **Adobe XD** - 一つのツールでデザインとプロトタイピング
- **InVision** - プロトタイピングと協働プラットフォーム

### コードベースツール
- **React** - コンポーネントベースプロトタイピング
- **Vue.js** - プロトタイプ用プログレッシブフレームワーク
- **Framer** - 実際のコードコンポーネント付きデザインツール
- **CodePen** - 迅速なウェブベースプロトタイピング

### 専門ツール
- **Principle** - タイムラインベースアニメーションプロトタイピング
- **ProtoPie** - センサーベースモバイルプロトタイピング
- **Marvel** - シンプルプロトタイピングとテストプラットフォーム
- **Balsamiq** - 迅速ワイヤーフレーミングツール

重要：最良のプロトタイプは、最小の労力であなたの質問に答えるものです。完璧のためにプロトタイピングするのではなく、学習のためにプロトタイピングしましょう。`,
    category: 'Prototyping',
    tags: ['prototyping', 'lo-fi', 'hi-fi', 'wireframing', 'testing'],
    author: 'Alex Thompson',
    publishedAt: new Date('2024-01-08'),
  }
];

// Simulate search functionality
export const searchArticles = async (query: string, language: 'en' | 'ja' = 'en'): Promise<KnowledgeArticle[]> => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 300));
  
  if (!query.trim()) return mockArticles;
  
  const searchTerm = query.toLowerCase();
  
  return mockArticles.filter(article => {
    const titleField = language === 'ja' ? article.titleJa : article.title;
    const summaryField = language === 'ja' ? article.summaryJa : article.summary;
    const contentField = language === 'ja' ? article.contentJa : article.content;
    
    return (
      titleField.toLowerCase().includes(searchTerm) ||
      summaryField.toLowerCase().includes(searchTerm) ||
      contentField.toLowerCase().includes(searchTerm) ||
      article.category.toLowerCase().includes(searchTerm) ||
      article.tags.some(tag => tag.toLowerCase().includes(searchTerm))
    );
  }).map(article => ({
    ...article,
    relevanceScore: calculateRelevanceScore(article, searchTerm, language)
  })).sort((a, b) => (b.relevanceScore || 0) - (a.relevanceScore || 0));
};

function calculateRelevanceScore(article: KnowledgeArticle, searchTerm: string, language: 'en' | 'ja'): number {
  let score = 0;
  const titleField = language === 'ja' ? article.titleJa : article.title;
  const summaryField = language === 'ja' ? article.summaryJa : article.summary;
  
  // Title matches are worth more
  if (titleField.toLowerCase().includes(searchTerm)) score += 10;
  if (summaryField.toLowerCase().includes(searchTerm)) score += 5;
  if (article.category.toLowerCase().includes(searchTerm)) score += 3;
  if (article.tags.some(tag => tag.toLowerCase().includes(searchTerm))) score += 2;
  
  return score;
}