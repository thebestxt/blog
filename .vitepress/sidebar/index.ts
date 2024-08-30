import frontendSidebar from './frontendSidebar'
import archiveSidebar from './archiveSidebar'
import meetingSidebar from './meetingSidebar'
import photoSidebar from './photoSidebar'
import zSidebar from './zSidebar'
import gameSidebar from './gameSidebar'
import Documents from './documents'
import Toolbox from './toolboxSidebar'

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
    '/game/': {
        base: '/game/',
        items: gameSidebar
    },
    '/toolbox/': {
        base: '/toolbox/',
        items: Toolbox
    },
    ...Documents
}