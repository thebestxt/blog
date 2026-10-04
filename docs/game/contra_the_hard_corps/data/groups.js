export default [
  {
    id: 'stage1_boss_4',
    title: '关底 BOSS',
    columns: 1,
    rows: 2,
    nodes: ['stage1_9_boss_4_stage_1', 'stage1_10_boss_4_stage_2'],
  },
  {
    id: 'stage201_3_boss_1',
    title: 'BOSS 1',
    columns: 1,
    rows: 3,
    nodes: [
      'stage201_3_boss_1_skill_1',
      'stage201_4_boss_1_skill_2',
      'stage201_5_boss_1_explode',
    ],
  },
  {
    id: 'stage201_3_boss_3',
    title: 'BOSS 3',
    columns: 1,
    rows: 3,
    nodes: [
      'stage201_8_boss_3_stage_1',
      'stage201_9_boss_3_stage_2',
      'stage201_10_boss_3_explode',
    ],
  },
  {
    id: 'stage_3_boss_1',
    title: 'Boss 1',
    columns: 1,
    rows: 3,
    nodes: [
      'stage3_5_boss_1_append',
      'stage3_6_boss_1_skill_2',
      'stage3_6_boss_1_skill_3',
    ],
  },
  {
    id: 'stage_3_boss_2',
    title: '关底 Boss',
    columns: 3,
    rows: 2,
    nodes: [
      'stage3_8_boss_2_stage_1',
      'stage3_9_boss_2_stage_2',
      'stage3_10_boss_2_stage_3',
      'stage3_11_boss_2_stage_4',
      'stage3_12_boss_2_stage_5',
      'stage3_13_boss_2_stage_6',
    ],
  },
  {
    id: 'stage_4_boss_1',
    title: '蜻蜓群',
    columns: 2,
    rows: 2,
    nodes: [
      'stage4_3_boss_1_append',
      'stage4_4_boss_1_stage_1',
      'stage4_5_boss_1_stage_2',
      'stage4_6_boss_1_stage_3',
    ],
  },
  {
    id: 'stage_4_boss_2',
    title: 'Boss 2',
    columns: 1,
    rows: 3,
    nodes: [
      'stage4_7_boss_2_append',
      'stage4_8_boss_2_skill_1',
      'stage4_9_boss_2_skill_2',
    ],
  },
  {
    id: 'stage_4_boss_3',
    title: 'Boss 3',
    arrange: {
      directory: 'row',
      elements: [1, 4, 4, 1]
    },
    nodes: [
      'stage4_12_boss_3_append',
      'stage4_13_boss_3_skill_1',
      'stage4_14_boss_3_skill_2',
      'stage4_15_boss_3_skill_3',
      'stage4_16_boss_3_skill_4',
      'stage4_17_boss_3_stage_2_append',
      'stage4_18_boss_3_stage_2_walk',
      'stage4_19_boss_3_stage_2_jump',
      'stage4_20_boss_3_stage_3_fly',
      'stage4_21_boss_3_explode',
    ],
  },
  {
    id: 'stage_4_boss_4',
    title: 'Boss 4',
    arrange: {
      directory: 'row',
      elements: [1, 2, 2, 2, 1]
    },
    nodes: [
      'stage4_24_boss_4_append',
      'stage4_25_boss_4_stage_1_run',
      'stage4_26_boss_4_stage_1_battle',
      'stage4_27_boss_4_stage_2_run',
      'stage4_28_boss_4_stage_2_battle',
      'stage4_29_boss_4_stage_3_run',
      'stage4_30_boss_4_stage_3_battle',
      'stage4_31_boss_4_explode',
    ],
  },
  {
    id: 'stage_501_merge_battle',
    title: '怪物合成战',
    arrange: {
      directory: 'row',
      elements: [3, 3, 3]
    },
    nodes: [
      'stage501_1_boss1',
      'stage501_2_boss2',
      'stage501_3_boss3',
      'stage501_4_boss4',
      'stage501_5_boss5',
      'stage501_6_boss6',
      'stage501_7_boss7_eat',
      'stage501_8_boss8_skill',
      'stage501_9_boss_explode',
    ],
  },
  {
    id: 'stage_601_Boss_3',
    title: 'Boss 3',
    row: 3,
    column: 1,
    nodes: [
      'stage601_8_boss_3',
      'stage601_9_boss_3_stage_2',
      'stage601_10_boss_3_explode',
    ],
  },
  {
    id: 'stage_601_final_boss',
    title: '最终 Boss',
    arrange: {
      directory: 'row',
      elements: [2, 3, 1]
    },
    nodes: [
      'stage601_13_boss_4_stage_1',
      'stage601_14_boss_4_stage_2',
      'stage601_15_boss_4_stage_3',
      'stage601_16_boss_4_stage_4',
      'stage601_17_boss_4_stage_5',
      'stage601_18_boss_4_explode',
    ],
  },
  {
    id: '502_boss_1',
    title: 'Boss 1',
    arrange: {
      directory: 'row',
      elements: [1, 4, 2]
    },
    nodes: [
      'stage502_5_boss_1_append',
      'stage502_6_boss_1_skill_1',
      'stage502_7_boss_1_skill_2',
      'stage502_8_boss_1_skill_3',
      'stage502_9_boss_1_skill_4',
      'stage502_10_boss_1_stage_2',
      'stage502_11_boss_1_explode',
    ],
  },
  {
    id: '502_boss_2',
    title: 'Boss 2',
    arrange: {
      directory: 'row',
      elements: [4, 2, 1]
    },
    nodes: [
      'stage502_12_boss_2_skill_1',
      'stage502_13_boss_2_skill_2',
      'stage502_14_boss_2_skill_3',
      'stage502_15_boss_2_skill_4',
      'stage502_16_boss_2_stage_2_skill_1',
      'stage502_17_boss_2_stage_2_skill_2',
      'stage502_18_boss_2_explode',
    ],
  },
]
