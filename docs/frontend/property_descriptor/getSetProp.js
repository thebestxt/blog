const obj = {
    a: 1,
    b: 2
}

Object.defineProperty(obj, 'a', {
    get: function() {
        console.log('hello world')
        return 123
    },
    set: function(val) {
        console.log('haha')
    }
})

obj.a = 3 + 2
console.log(obj.a)
