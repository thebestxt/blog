export default [
    {
      "id": "stage1_edge_1",
      "source": "stage1_1_run_1",
      "target": "stage1_2_A_D",
      "label": ""
    },
    {
      "id": "stage1_edge_2",
      "source": "stage1_2_A_D",
      "target": "stage1_3_boss_1",
      "label": ""
    },
    {
      "id": "stage1_edge_3",
      "source": "stage1_3_boss_1",
      "target": "stage1_4_boom",
      "label": ""
    },
    {
      "id": "stage1_edge_4",
      "source": "stage1_4_boom",
      "target": "stage1_5_boss_2",
      "label": ""
    },
    {
      "id": "stage1_edge_5",
      "source": "stage1_5_boss_2",
      "target": "stage1_6_boss_3",
      "label": ""
    },
    {
      "id": "stage1_edge_6",
      "source": "stage1_6_boss_3",
      "target": "stage1_7_B_C",
      "label": ""
    },
    {
      "id": "stage1_edge_7",
      "source": "stage1_7_B_C",
      "target": "stage1_8_run_2",
      "label": ""
    },
    {
      "id": "stage1_edge_8",
      "source": "stage1_8_run_2",
      "target": "stage1_9_boss_4_stage_1",
      "label": ""
    },
    {
      "id": "stage1_stage201_edge",
      "source": "stage1_boss_4",
      "target": "stage201_1_run_1",
      "label": "选择：追击乔"
    },
    {
      "id": "stage201_edge_1",
      "source": "stage201_1_run_1",
      "target": "stage201_2_run_2",
      "label": ""
    },
    {
      "id": "stage201_edge_2",
      "source": "stage201_2_run_2",
      "target": "stage201_3_boss_1_skill_1",
      "label": ""
    },
    {
      "id": "stage201_edge_3",
      "source": "stage201_5_boss_1_explode",
      "target": "stage201_6_bullet_A_C",
      "label": ""
    },
    {
      "id": "stage201_edge_4",
      "source": "stage201_6_bullet_A_C",
      "target": "stage201_7_boss_2_skill_1",
      "label": ""
    },
    {
      "id": "stage201_edge_5",
      "source": "stage201_7_boss_2_skill_1",
      "target": "stage201_8_boss_3_stage_1",
      "label": ""
    },

    // 第三关
    {
      "id": "stage3_edge_1",
      "source": "stage201_8_boss_3_stage_1",
      "target": "stage3_1_bullet_A_C",
      "label": ""
    },
    {
      "id": "stage3_edge_2",
      "source": "stage3_1_bullet_A_C",
      "target": "stage3_2_run_1",
      "label": ""
    },
    {
      "id": "stage3_edge_3",
      "source": "stage3_2_run_1",
      "target": "stage3_3_run_2",
      "label": ""
    },
    {
      "id": "stage3_edge_4",
      "source": "stage3_3_run_2",
      "target": "stage3_4_boom",
      "label": ""
    },
    {
      "id": "stage3_edge_4",
      "source": "stage3_4_boom",
      "target": "stage_3_boss_1",
      "label": ""
    },
    {
      "id": "stage3_edge_5",
      "source": "stage_3_boss_1",
      "target": "stage3_7_run_3",
      "label": ""
    },
    {
      "id": "stage3_edge_6",
      "source": "stage3_7_run_3",
      "target": "stage_3_boss_2",
      "label": ""
    },
    {
      "id": "stage4_edge_1",
      "source": "stage_3_boss_2",
      "target": "stage4_1_A_D",
      "label": ""
    },
    {
      "id": "stage4_edge_2",
      "source": "stage4_1_A_D",
      "target": "stage4_2_run_1",
      "label": ""
    },
    {
      "id": "stage4_edge_2",
      "source": "stage4_2_run_1",
      "target": "stage_4_boss_1",
      "label": ""
    },
    {
      "id": "stage4_edge_3",
      "source": "stage_4_boss_1",
      "target": "stage_4_boss_2",
      "label": ""
    },
    {
      "id": "stage4_edge_4",
      "source": "stage_4_boss_2",
      "target": "stage4_10_run_2",
      "label": ""
    },
    {
      "id": "stage4_edge_5",
      "source": "stage4_10_run_2",
      "target": "stage4_11_egg",
      "label": ""
    },
    {
      "id": "stage4_edge_6",
      "source": "stage4_11_egg",
      "target": "stage_4_boss_3",
      "label": ""
    },
    {
      "id": "stage4_edge_6",
      "source": "stage_4_boss_3",
      "target": "stage4_22_run_3",
      "label": ""
    },
    {
      "id": "stage4_edge_7",
      "source": "stage4_22_run_3",
      "target": "stage4_23_B_C",
      "label": ""
    },
    {
      "id": "stage4_edge_8",
      "source": "stage4_23_B_C",
      "target": "stage_4_boss_4",
      "label": ""
    },
    {
      "id": "stage4_5_edge",
      "source": "stage_4_boss_4",
      "target": "stage4_5_choose",
      "label": ""
    },
    {
      "id": "stage501_edge_1",
      "source": "stage4_5_choose",
      "target": "stage_501_merge_battle",
      "label": "选择：拒绝投降"
    },
    // 拒绝投降-追击乔-关底
    {
      "id": "stage601_edge_1",
      "source": "stage_501_merge_battle",
      "target": "stage601_1_bang",
      "label": "已选择：追击乔"
    },
    {
      "id": "stage601_edge_2",
      "source": "stage601_1_bang",
      "target": "stage601_2_run_1",
      "label": ""
    },
    {
      "id": "stage601_edge_3",
      "source": "stage601_2_run_1",
      "target": "stage601_3_boss_1",
      "label": ""
    },
    {
      "id": "stage601_edge_4",
      "source": "stage601_3_boss_1",
      "target": "stage601_4_B_D",
      "label": ""
    },
    {
      "id": "stage601_edge_5",
      "source": "stage601_4_B_D",
      "target": "stage601_5_run_2",
      "label": ""
    },
    {
      "id": "stage601_edge_6",
      "source": "stage601_5_run_2",
      "target": "stage601_6_boss_2",
      "label": ""
    },
    {
      "id": "stage601_edge_7",
      "source": "stage601_6_boss_2",
      "target": "stage601_7_run_3",
      "label": ""
    },
    {
      "id": "stage601_edge_8",
      "source": "stage601_7_run_3",
      "target": "stage_601_Boss_3",
      "label": ""
    },
    {
      "id": "stage601_edge_9",
      "source": "stage_601_Boss_3",
      "target": "stage601_11_A_C",
      "label": ""
    },
    {
      "id": "stage601_edge_10",
      "source": "stage601_11_A_C",
      "target": "stage601_12_run_4",
      "label": ""
    },
    {
      "id": "stage601_edge_11",
      "source": "stage601_12_run_4",
      "target": "stage_601_final_boss",
      "label": ""
    },
    {
      "id": "stage601_edge_12",
      "source": "stage_601_final_boss",
      "target": "ending_1_1",
      "label": ""
    },
    // 1-2
    {
      "id": "stage502_edge_1",
      "source": "stage4_5_choose",
      "target": "stage502_1_run_1",
      "label": "选择：投降（已追击乔）"
    },
    {
      "id": "stage502_edge_2",
      "source": "stage502_1_run_1",
      "target": "stage502_2_boom",
      "label": ""
    },
    {
      "id": "stage502_edge_3",
      "source": "stage502_2_boom",
      "target": "stage502_3_run_2",
      "label": ""
    },
    {
      "id": "stage502_edge_4",
      "source": "stage502_3_run_2",
      "target": "stage502_4_A_B",
      "label": ""
    },
    {
      "id": "stage502_edge_5",
      "source": "stage502_4_A_B",
      "target": "502_boss_1",
      "label": ""
    },
    {
      "id": "stage502_edge_6",
      "source": "502_boss_1",
      "target": "502_boss_2",
      "label": ""
    },
    {
      "id": "stage502_edge_7",
      "source": "502_boss_2",
      "target": "ending_1_2",
      "label": ""
    },
    // 202
    {
      "id": "stage1_stage202_edge",
      "source": "stage1_boss_4",
      "target": "stage202_1_run_1",
      "label": "选择：支援研究所"
    },
    {
      "id": "stage202_edge_1",
      "source": "stage202_1_run_1",
      "target": "202_boss_1",
      "label": ""
    },
    {
      "id": "stage202_edge_2",
      "source": "202_boss_1",
      "target": "stage202_4_boss_2",
      "label": ""
    },
    {
      "id": "stage202_edge_3",
      "source": "stage202_4_boss_2",
      "target": "stage202_5_C_D",
      "label": ""
    },
    {
      "id": "stage202_edge_4",
      "source": "stage202_5_C_D",
      "target": "stage202_6_run_2",
      "label": ""
    },
    {
      "id": "stage202_edge_5",
      "source": "stage202_6_run_2",
      "target": "stage202_7_A_B",
      "label": ""
    },
    {
      "id": "stage202_edge_6",
      "source": "stage202_7_A_B",
      "target": "202_boss_2",
      "label": ""
    },
    {
      "id": "stage202_edge_6",
      "source": "202_boss_2",
      "target": "stage3_1_bullet_A_C",
      "label": ""
    },
    // xyz 合体
    {
      "id": "stage503_edge_1",
      "source": "stage_501_merge_battle",
      "target": "xyz-single",
      "label": "已选择：支援研究所"
    },
    {
      "id": "stage503_edge_2",
      "source": "xyz-single",
      "target": "stage503_4_C_D",
      "label": ""
    },
    {
      "id": "stage503_edge_3",
      "source": "stage503_4_C_D",
      "target": "xyz-merge",
      "label": ""
    },
    {
      "id": "stage503_edge_4",
      "source": "xyz-merge",
      "target": "stage503_8_explode",
      "label": ""
    },
    // 602
    {
      "id": "stage602_edge_1",
      "source": "stage503_8_explode",
      "target": "stage602_1_A_boom_D",
      "label": ""
    },
    {
      "id": "stage602_edge_2",
      "source": "stage602_1_A_boom_D",
      "target": "stage602_2_run_1",
      "label": ""
    },
    {
      "id": "stage602_edge_3",
      "source": "stage602_2_run_1",
      "target": "602_boss_1",
      "label": ""
    },
    {
      "id": "stage602_edge_4",
      "source": "602_boss_1",
      "target": "stage602_6_boss2_talk",
      "label": ""
    },
    {
      "id": "stage602_edge_4_1",
      "source": "stage602_6_boss2_talk",
      "target": "602_boss_2",
      "label": "拒绝合作"
    },
    {
      "id": "stage602_edge_4_2",
      "source": "stage602_6_boss2_talk",
      "target": "ending_2_1_bad",
      "label": "合作！"
    },
    {
      "id": "stage602_edge_5",
      "source": "602_boss_2",
      "target": "602_boss_3",
      "label": ""
    },
    {
      "id": "stage602_edge_6",
      "source": "602_boss_3",
      "target": "stage602_13_run_2",
      "label": ""
    },
    {
      "id": "stage602_edge_7",
      "source": "stage602_13_run_2",
      "target": "602_A_B_C",
      "label": ""
    },
    {
      "id": "stage602_edge_8",
      "source": "602_A_B_C",
      "target": "stage602_16_boss4",
      "label": ""
    },
    {
      "id": "stage602_edge_9",
      "source": "stage602_16_boss4",
      "target": "602_boss_final",
      "label": ""
    },
    {
      "id": "stage602_edge_10",
      "source": "602_boss_final",
      "target": "ending_2_1",
      "label": ""
    },
    // 投降 未追击乔
    {
      "id": "stage504_edge_1",
      "source": "stage4_5_choose",
      "target": "stage504_1_joe",
      "label": "选择：投降（未追击乔）"
    },
    {
      "id": "stage504_edge_2",
      "source": "stage504_1_joe",
      "target": "stage504_2_A_D",
      "label": ""
    },
    {
      "id": "stage504_edge_3",
      "source": "stage504_2_A_D",
      "target": "stage504_3_run_1",
      "label": ""
    },
    {
      "id": "stage504_edge_4",
      "source": "stage504_3_run_1",
      "target": "stage504_4_boss1",
      "label": ""
    },
    {
      "id": "stage504_edge_5",
      "source": "stage504_4_boss1",
      "target": "stage504_6_A_B",
      "label": ""
    },
    {
      "id": "stage504_edge_6",
      "source": "stage504_6_A_B",
      "target": "stage504_7_run_2",
      "label": ""
    },
    {
      "id": "stage504_edge_7",
      "source": "stage504_7_run_2",
      "target": "stage504_8_boss2",
      "label": ""
    },
    {
      "id": "stage504_edge_8",
      "source": "stage504_8_boss2",
      "target": "stage504_9_boss3",
      "label": ""
    },
    {
      "id": "stage603_edge_1",
      "source": "stage504_9_boss3",
      "target": "stage603_1_run_1",
      "label": ""
    },
    {
      "id": "stage603_edge_2",
      "source": "stage603_1_run_1",
      "target": "stage603_2_B_D_boom",
      "label": ""
    },
    {
      "id": "stage603_edge_3",
      "source": "stage603_2_B_D_boom",
      "target": "stage603_3_boss1",
      "label": ""
    },
    {
      "id": "stage603_edge_4",
      "source": "stage603_3_boss1",
      "target": "stage603_9_boss2",
      "label": ""
    },
    {
      "id": "stage603_edge_5",
      "source": "stage603_9_boss2",
      "target": "stage603_12_A_C",
      "label": ""
    },
    {
      "id": "stage603_edge_6",
      "source": "stage603_12_A_C",
      "target": "stage603_13_boss3",
      "label": ""
    },
    {
      "id": "stage603_edge_7",
      "source": "stage603_13_boss3",
      "target": "ending_2_2",
      "label": ""
    },
    // 猴子分支
    {
      "id": "monkey_edge_1",
      "source": "stage3_7_run_3",
      "target": "stage302_1_entry",
      "label": "Boss 入口前向上爬"
    },
    {
      "id": "monkey_edge_2",
      "source": "stage302_1_entry",
      "target": "stage302_boss1",
      "label": ""
    },
    {
      "id": "monkey_edge_3",
      "source": "stage302_2_boss1",
      "target": "stage302_4_boss2",
      "label": ""
    },
    {
      "id": "monkey_edge_3",
      "source": "stage302_4_boss2",
      "target": "stage302_5_boss3",
      "label": ""
    },
    {
      "id": "monkey_edge_4",
      "source": "stage302_5_boss3",
      "target": "ending_monkey_group",
      "label": ""
    },
  ]