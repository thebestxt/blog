class UIGoods {
    constructor(g) {
        this.data = g                                   // [!code --]
        Object.defineProperty(this, 'data', {           // [!code ++]
            get: function() {                           // [!code ++]
                return g                                // [!code ++]
            },                                          // [!code ++]
            set: function() {                           // [!code ++]
                throw new Error('data 属性是只读的')      // [!code ++]
            },                                          // [!code ++]
            configurable: false                         // [!code ++]
        })                                              // [!code ++]
    }
}
const aGoods = {
    pic: '',
    title: '..',
    desc: '...',
    sellNumber: 1,
    favorRate: 2,
    price: 3
}
var g = new UIGoods(aGoods)
console.log(g.data)
g.data = 'abc'