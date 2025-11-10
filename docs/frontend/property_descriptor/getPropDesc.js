const obj = {
    a: 1,
    b: 2
}

/**
 * obj  要看哪个对象
 * a    要看这个对象的哪个属性
 */
const desc = Object.getOwnPropertyDescriptor(obj, 'a')
console.log(desc)
