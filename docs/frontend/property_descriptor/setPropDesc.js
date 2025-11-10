const obj = {
    a: 1,
    b: 2
}

Object.defineProperty(obj, 'a', {
    value: 10,
    writable: false,        // 不可重写
    enumerable:  false      // 不可遍历
})

console.log('尝试重写')
obj.a = 'abc'
console.log(obj.a)

console.log('尝试使用 for in 遍历')
for (let key in obj) {
    console.log(key)
}

console.log('尝试使用 Object.keys遍历')
const keys = Object.keys(obj)

console.log('查看整个obj')
console.log(obj)

console.log('设置为不可配置描述符')
Object.defineProperty(obj, 'a', {
    configurable: false
})
Object.defineProperty(obj, 'a', {
    writable: true
})