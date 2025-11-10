const obj = {
    a: 1,
    b: 2
}

var internalValue = undefined
Object.defineProperty(obj, 'a', {
    get: function() {
        return internalValue
    },
    set: function(val) {
        internalValue = val
    }
})

obj.a = 123
console.log(obj.a)
