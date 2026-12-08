export interface Weapon {
    name: string,
    describe: string,
    price: number,
    special: string
}

export const weapons: Weapon[] = [
    {
        name: '豆子枪',
        describe: '射速快，伤害低',
        price: 0,
        special: '发射一颗大子弹射击'
    },
    {
        name: '散射枪',
        describe: '向前方发射散射子弹',
        price: 4,
        special: '发射 8 个方向的大型子弹'
    }
]

export interface PlaneWeapon {
    name: string,
    cuphead: {
        describe: string,
        special: string
    },
    chalice: {
        describe: string,
        special: string
    }
}
export const planeWeapons: PlaneWeapon[] = [
    {
        name: '武器 1',
        cuphead: {
            describe: '射出一排直线飞行的子弹，射速很快，子弹密集',
            special: '射出一个大型导弹，会造成贯穿伤害，并且有多次伤害判定'
        },
        chalice: {
            describe: '向前方三个方向发射子弹，射速较慢',
            special: '射出成片的会跟踪敌人的子弹'
        }
    },
    {
        name: '武器 2',
        cuphead: {
            describe: '射出抛物线运动的炸弹',
            special: '射出一个大型的炸弹，炸弹会向下坠落并造成贯穿伤害，有多次伤害判定'
        },
        chalice: {
            describe: '射出多个抛物线运动的小炸弹',
            special: '忘了'
        }
    }
]