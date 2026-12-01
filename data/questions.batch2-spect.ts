import type { Question } from '../src/types/schema';

/**
 * 批次 #2（spect）题库 —— scripts/assemble-batch.ts 按模板生成，勿手改。
 * 5 mcq + 5 spell + 5 cloze + 1 morpheme-match = 16 题；
 * 语义输入：data/drafts/batch2-spect.draft.ts；干扰项池：全部 20 词卡（确定性洗牌，同 seed 同输出）。
 */
export const QUESTIONS_BATCH2: Question[] = [
  {
    "id": "mcq-circumspect",
    "type": "meaning-mcq",
    "wordIds": [
      "circumspect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "circumspect",
    "options": [
      "前景，展望",
      "怀疑，不信任（动词）",
      "谨慎的，考虑周全的",
      "内省，自我反思"
    ],
    "optionWordIds": [
      "prospect",
      "suspect",
      "circumspect",
      "introspection"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-circumspect",
    "type": "spell",
    "wordIds": [
      "circumspect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "谨慎的，考虑周全的",
    "rootHint": "spect = 看",
    "accepted": [
      "circumspect"
    ]
  },
  {
    "id": "cloze-spect-circumspect",
    "type": "cloze",
    "wordIds": [
      "circumspect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "With the site history of landslides, engineers took a _____ approach to the foundation design.",
    "requiredPos": "adj",
    "correctWordId": "circumspect",
    "options": [
      "introspection",
      "suspect",
      "retrospect",
      "circumspect"
    ]
  },
  {
    "id": "mcq-introspection",
    "type": "meaning-mcq",
    "wordIds": [
      "introspection"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "introspection",
    "options": [
      "前景，展望",
      "谨慎的，考虑周全的",
      "内省，自我反思",
      "怀疑，不信任（动词）"
    ],
    "optionWordIds": [
      "prospect",
      "circumspect",
      "introspection",
      "suspect"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-introspection",
    "type": "spell",
    "wordIds": [
      "introspection"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "内省，自我反思",
    "rootHint": "spect = 看",
    "accepted": [
      "introspection"
    ]
  },
  {
    "id": "cloze-spect-introspection",
    "type": "cloze",
    "wordIds": [
      "introspection"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The workshop asked each participant to trade their phones for an hour of quiet _____.",
    "requiredPos": "n",
    "correctWordId": "introspection",
    "options": [
      "suspect",
      "introspection",
      "circumspect",
      "denature"
    ]
  },
  {
    "id": "mcq-retrospect",
    "type": "meaning-mcq",
    "wordIds": [
      "retrospect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "retrospect",
    "options": [
      "内省，自我反思",
      "谨慎的，考虑周全的",
      "怀疑，不信任（动词）",
      "回顾，追忆"
    ],
    "optionWordIds": [
      "introspection",
      "circumspect",
      "suspect",
      "retrospect"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-retrospect",
    "type": "spell",
    "wordIds": [
      "retrospect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "回顾，追忆",
    "rootHint": "spect = 看",
    "accepted": [
      "retrospect"
    ]
  },
  {
    "id": "cloze-spect-retrospect",
    "type": "cloze",
    "wordIds": [
      "retrospect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 2,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "In _____, the committee's initial caution looks less like hesitation than good judgment.",
    "requiredPos": "n",
    "correctWordId": "retrospect",
    "options": [
      "circumspect",
      "retrospect",
      "suspect",
      "nascent"
    ]
  },
  {
    "id": "mcq-suspect",
    "type": "meaning-mcq",
    "wordIds": [
      "suspect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "suspect",
    "options": [
      "回顾，追忆",
      "前景，展望",
      "内省，自我反思",
      "怀疑，不信任（动词）"
    ],
    "optionWordIds": [
      "retrospect",
      "prospect",
      "introspection",
      "suspect"
    ],
    "correctIndex": 3
  },
  {
    "id": "spell-suspect",
    "type": "spell",
    "wordIds": [
      "suspect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "怀疑，不信任（动词）",
    "rootHint": "spect = 看",
    "accepted": [
      "suspect"
    ]
  },
  {
    "id": "cloze-spect-suspect",
    "type": "cloze",
    "wordIds": [
      "suspect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The auditors had no reason to _____ misconduct until the anomalous third-quarter filings surfaced.",
    "requiredPos": "v",
    "correctWordId": "suspect",
    "options": [
      "introspection",
      "suspect",
      "circumspect",
      "retrospect"
    ]
  },
  {
    "id": "mcq-prospect",
    "type": "meaning-mcq",
    "wordIds": [
      "prospect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "prospect",
    "options": [
      "内省，自我反思",
      "回顾，追忆",
      "前景，展望",
      "怀疑，不信任（动词）"
    ],
    "optionWordIds": [
      "introspection",
      "retrospect",
      "prospect",
      "suspect"
    ],
    "correctIndex": 2
  },
  {
    "id": "spell-prospect",
    "type": "spell",
    "wordIds": [
      "prospect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "clueZh": "前景，展望",
    "rootHint": "spect = 看",
    "accepted": [
      "prospect"
    ]
  },
  {
    "id": "cloze-spect-prospect",
    "type": "cloze",
    "wordIds": [
      "prospect"
    ],
    "rootIds": [
      "spect"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "sentence": "The _____ of a prolonged dock strike unsettled commodity traders.",
    "requiredPos": "n",
    "correctWordId": "prospect",
    "options": [
      "circumspect",
      "prospect",
      "prenatal",
      "suspect"
    ]
  },
  {
    "id": "mm-spect",
    "type": "morpheme-match",
    "wordIds": [],
    "rootIds": [
      "spect"
    ],
    "difficulty": 1,
    "generatorVersion": "batch-assemble@0.1",
    "provenance": {
      "generatedBy": "assemble-batch@round5",
      "generatedAt": "2026-12-01T00:00:00Z",
      "sources": [
        "Wiktionary 'spect' batch"
      ],
      "reviewedBy": "maintainer@plan-approval-round5",
      "reviewedAt": "2026-12-01"
    },
    "reviewStatus": "verified",
    "stem": "spect",
    "options": [
      "迁徙·漂泊",
      "浸入·沉没",
      "看",
      "自由·解放"
    ],
    "correctIndex": 2
  }
];
