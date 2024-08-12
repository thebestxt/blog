import SparkMd5 from 'spark-md5'
export default function(_data) {
    const data = JSON.parse(JSON.stringify(_data))
    const st = Date.parse(new Date().toString())
    const headers = {
        st
    }

    const secret = '40520795ba6f4de74fa8d29590f91e30'
    data.secret = secret
    data.st = st
    
    const keys = Object.keys(data).sort()
    const signJoin = keys.map(k => data[k]).join('|')
    const sign = SparkMd5.hash(signJoin)
    headers['sg'] = sign

    return {
        headers,
        queryString: Object.keys(data).filter(k => !['secret', 'st'].includes(k)).map(k => `${k}=${data[k]}`).join('&'),
        sign,
        st,
        secret,
        originData: JSON.parse(JSON.stringify(data))
    }
}