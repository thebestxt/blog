const fs = require('fs')
const Spark = require('spark-md5')
const axios = require('axios')

exports.downloadImage = async function downloadImage(imageUrl, outputPath) {
    try {
        const response = await axios({
            url: imageUrl,
            method: 'GET',
            responseType: 'stream'
        });

        // 创建写入流
        const writer = fs.createWriteStream(outputPath);

        response.data.pipe(writer);

        // 监听完成事件
        return new Promise((resolve, reject) => {
            writer.on('finish', resolve);
            writer.on('error', reject);
        });
    } catch (error) {
        console.error(`Error downloading image: ${error.message}`);
        throw error;
    }
}

exports.md5 = v => {
    return Spark.hash(v)
}