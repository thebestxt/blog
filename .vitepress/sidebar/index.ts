import frontendSidebar from './frontendSidebar'
import archiveSidebar from './archiveSidebar'
import meetingSidebar from './meetingSidebar'
import photoSidebar from './photoSidebar'
import zSidebar from './zSidebar'
import Documents from './documents'
import Toolbox from './toolboxSidebar'
import Jcc from './jccSidebar'
import Game from './game'

export default {
    '/frontend/': {
        base: '/frontend/',
        items: frontendSidebar,
    },
    '/archive/': {
        base: '/archive/',
        items: archiveSidebar
    },
    '/meeting/': {
        base: '/meeting/',
        items: meetingSidebar
    },
    '/photo/': {
        base: '/photo/',
        items: photoSidebar
    },
    '/z/': {
        base: '/z/',
        items: zSidebar
    },
    '/tft/': {
        base: '/tft/',
        items: Jcc
    },
    '/toolbox/': {
        base: '/toolbox/',
        items: Toolbox
    },
    ...Documents,
    ...Game
}