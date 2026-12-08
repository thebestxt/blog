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
    rows: 3,
    columns: 1,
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
  {
    id: '202_boss_1',
    title: 'Boss 1',
    rows: 1,
    columns: 2,
    nodes: [
      'stage202_2_boss_1',
      'stage202_3_boss_1_stage_2',
    ],
  },
  {
    id: '202_boss_2',
    title: 'Boss 2',
    rows: 1,
    columns: 2,
    nodes: [
      'stage202_8_boss_skill_1',
      'stage202_9_boss_explode',
    ],
  },
  {
    id: 'xyz-single',
    title: '单体',
    rows: 3,
    columns: 1,
    nodes: [
      'stage503_1_boss1',
      'stage503_2_boss2',
      'stage503_3_boss3',
    ],
  },
  {
    id: 'xyz-merge',
    title: '合体',
    rows: 3,
    columns: 1,
    nodes: [
      'stage503_5_merge_1',
      'stage503_6_merge_2',
      'stage503_7_merge_3',
    ],
  },
  {
    id: '602_boss_1',
    title: 'Boss 1',
    arrange: {
      directory: 'column',
      elements: [1, 1, 1]
    },
    nodes: [
      'stage602_3_boss1_stage_1',
      'stage602_4_boss1_stage_2',
      'stage602_5_boss1_stage_3',
    ],
  },
  {
    id: '602_boss_2',
    title: 'Boss 2',
    arrange: {
      directory: 'row',
      elements: [3, 1]
    },
    nodes: [
      'stage602_7_boss2_skill_1',
      'stage602_8_boss2_skill_2',
      'stage602_9_boss2_skill_3',
      'stage602_10_boss2_die',
    ],
  },
  {
    id: '602_boss_3',
    title: 'Boss 3',
    arrange: {
      directory: 'column',
      elements: [1, 1]
    },
    nodes: [
      'stage602_11_boss3',
      'stage602_12_boss3_explode',
    ],
  },
  {
    id: '602_A_B_C',
    title: '获得子弹 A B C',
    arrange: {
      directory: 'column',
      elements: [3]
    },
    nodes: [
      'stage602_14_A_B',
      'stage602_15_C',
    ],
  },
  {
    id: '602_boss_final',
    title: 'Boss',
    arrange: {
      directory: 'row',
      elements: [1, 2, 1]
    },
    nodes: [
      'stage602_17_boss5',
      'stage602_18_boss6_stage_1',
      'stage602_19_boss6_stage_2',
      'stage602_20_boss6_explode',
    ],
  },
  {
    id: 'stage504_4_boss1',
    title: 'Boss 1',
    arrange: {
      directory: 'row',
      elements: [1, 1]
    },
    nodes: [
      'stage504_4_boss1_stage1',
      'stage504_5_boss1_stage2',
    ],
  },
  {
    id: 'stage504_9_boss3',
    title: 'Boss 3',
    arrange: {
      directory: 'row',
      elements: [1, 4, 4]
    },
    nodes: [
      'stage504_9_boss3_append',
      'stage504_10_boss3_skill1',
      'stage504_11_boss3_skill2',
      'stage504_12_boss3_skill3',
      'stage504_13_boss3_skill4',
      'stage504_14_boss3_skill5',
      'stage504_15_boss3_skill6',
      'stage504_16_boss3_skill7',
      'stage504_17_boss3_explode',
    ],
  },
  {
    id: 'stage603_3_boss1',
    title: 'Boss 1',
    arrange: {
      directory: 'row',
      elements: [1, 3, 2]
    },
    nodes: [
      'stage603_3_boss1_append',
      'stage603_4_boss1_stage1',
      'stage603_5_boss1_stage2',
      'stage603_6_boss1_stage3',
      'stage603_7_boss1_explode',
      'stage603_8_boss1_die',
    ],
  },
  {
    id: 'stage603_9_boss2',
    title: 'Boss 2',
    arrange: {
      directory: 'row',
      elements: [1, 2]
    },
    nodes: [
      'stage603_9_boss2_append',
      'stage603_10_boss2_skill1',
      'stage603_11_boss2_explode',
    ],
  },
  {
    id: 'stage603_13_boss3',
    title: 'Boss 3',
    arrange: {
      directory: 'row',
      elements: [1, 3, 2, 2]
    },
    nodes: [
      'stage603_13_boss3_append',
      'stage603_14_boss3_stage1_skill1',
      'stage603_15_boss3_stage1_skill2',
      'stage603_16_boss3_stage1_skill3',
      'stage603_17_boss3_stage2_skill1',
      'stage603_18_boss3_stage2_skill2',
      'stage603_19_boss3_stage3',
      'stage603_20_boss3_explode',
    ],
  },
  {
    id: 'stage302_boss1',
    title: 'Boss 1',
    arrange: {
      directory: 'row',
      elements: [2]
    },
    nodes: [
      'stage302_2_boss1',
      'stage302_3_boss1_explode',
    ],
  },
  {
    id: 'stage302_5_boss3',
    title: 'Boss 3',
    arrange: {
      directory: 'row',
      elements: [3]
    },
    nodes: [
      'stage302_5_boss3_append',
      'stage302_6_boss3',
      'stage302_7_boss3_explode',
    ],
  },
  {
    id: 'ending_monkey_group',
    title: '猴子结局',
    arrange: {
      directory: 'column',
      elements: [2]
    },
    nodes: [
      'stage302_8_monkey_1',
      'ending_monkey',
    ],
  },
]
