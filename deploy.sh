# echo "执行构建"
# yarn build
# echo "压缩 dist"
# zip -r ./.vitepress/dist.zip ./.vitepress/dist/
# echo "dist.zip 上传到服务器"
# scp ./.vitepress/dist.zip root@huaweiyun.xt:/data/www/hikari/knowledge_library/dist.zip
# echo "服务器解压"
# ssh root@huaweiyun.xt "rm -rf /data/www/hikari/knowledge_library/.vitepress && unzip /data/www/hikari/knowledge_library/dist.zip -d /data/www/hikari/knowledge_library/"

echo "服务器拉取代码"
ssh root@huaweiyun.xt "cd /data/www/hikari/xt_knowledge_library && git pull"