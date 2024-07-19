export const replay = (id, clas) => {
    const element = document.getElementById(id)
    
    element.classList.remove(clas)
    
    setTimeout(function() {
        element.classList.add(clas)
    }, 0)
}

export const replay2 = classs => {
    classs.forEach(v => {
        const element = document.querySelector(`.${v}`)
        element.classList.remove(v)

        setTimeout(function() {
            element.classList.add(v)
        }, 0)
    })
}

export const reverse = classs => {
    classs.forEach(v => {
        const element = document.querySelector(`.${v}`)
        element.style['animation-direction'] = element.style['animation-direction'] == 'reverse' ? '' : 'reverse'
    })

    replay2(classs)
}

export const playSwitch = (classs, prop, values) => {
    classs.forEach(v => {
        const element = document.querySelector(`.${v}`)
        element.style[prop] = element.style[prop] == values[0] ? values[1] : values[0]
    })

    replay2(classs)
}