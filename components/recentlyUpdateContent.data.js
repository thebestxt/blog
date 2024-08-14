const { execSync } = require('child_process')

function getGitLog() {
    try {
        const output = execSync('git log -n 100')
        return output.toString()
    } catch (e) {
        console.error('处理 git log 时出错', e)
        return ''
    }
}
function processGitlog(log) {
    let gitlogArr = []
    let tempObj = null

    log.split("\n").forEach(v => {
        if (v.indexOf('commit ') === 0) {
            if (tempObj !== null) {
                if (tempObj.msg && tempObj.msg.indexOf('deploy') === -1 && tempObj.msg.indexOf('build') === -1) {
                    tempObj.commitFiles = processGitDiff(tempObj.commit)
                } else {
                    tempObj.commitFiles = {}
                }
                gitlogArr.push({...tempObj})
            }

            tempObj = {}
            const sha = v.replaceAll('commit ', '')
            tempObj.commit = sha
        }

        if (v.indexOf('Author: ') === 0) {
            let [_a1, _a2] = v.replaceAll('Author: ', '').split(' <')
            tempObj.author = {
                name: _a1,
                email: _a2.replaceAll('>', '')
            }
        }

        if (v.indexOf('Date:   ') === 0) {
            tempObj.date = new Date(v.replaceAll('Date:   ', ''))
        }

        if (v.indexOf('    ') === 0) {
            tempObj.msg = v.replaceAll('    ', '')
        }
    })

    return gitlogArr.filter(v => v.commitFiles && v.commitFiles.length > 0)
}

function processGitDiff(commitSha) {
    try {
        const output = execSync(`git diff ${commitSha}^..${commitSha} --name-only`)
            .toString()
            .split("\n")
            .filter(v => {
                return v.indexOf('.vitepress') === -1
                    && v.indexOf('docs/') === 0 
                    && v.indexOf('docs/z/') === -1
                    && v.indexOf('.md') > -1
            })
        // console.log(output, "\n\n\n-----\n\n\n")
        return output
    } catch (e) {
        console.error('处理 git diff 时错误')
        console.error(commitSha)
        console.error(e)
        
        return {}
    }
}

function main() {
    const gitLog = processGitlog(getGitLog())
    
    return gitLog
}

main()

export default {
    load() {
        return main()
    }
}