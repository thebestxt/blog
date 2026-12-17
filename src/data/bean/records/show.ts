import type { BeanRecord } from '../types';

/**
 * 演出记录。演出没有稳定统一的公开数据源，作品信息直接手填；
 * 只写 title 和 work 也可以，脚本会跳过搜索。
 *
 * rating：0–10，支持 0.5
 */
const records: BeanRecord[] = [
  // {
  //   title: '某场演出',
  //   date: '2024-05-01',
  //   note: '体育馆二层看台',
  //   rating: 9,
  //   review: '……',
  //   work: {
  //     year: 2024,
  //     companyLabel: '演出场地',
  //     company: ['某某体育馆'],
  //     info: [
  //       { label: '艺人', value: '某某' },
  //       { label: '城市', value: '沈阳' },
  //     ],
  //     overview: '……',
  //     image: '/bean/show/manual-example.jpg',
  //   },
  // },
];

export default records;
