# 配置云存储

只有上传需要云存储。先创建存储桶，再准备两个地址。Endpoint 是上传使用的 API 地址，图片公开访问地址是读者打开的地址。

## 连接存储桶 :id=setup

- **Obsidian** — 打开 NotePic 设置，选择「S3 兼容存储」和服务商，填写区域、桶名和密钥。运行连接测试后，还需要单独验证图片能否公开访问。
- **CLI** — 在本地创建 `.env`，把示例中的服务商、区域、桶名和 CDN 地址改为实际值。运行时显式传入 `--env-file .env`。正式上传还需填写 `S3_ACCESS_KEY_ID` 和 `S3_ACCESS_KEY_SECRET`。临时凭据还需要 `S3_SESSION_TOKEN`。

```dotenv
NOTEPIC_STORAGE_BACKEND=s3
S3_PROVIDER=aws
S3_REGION=us-east-1
S3_BUCKET=your-bucket
S3_PREFIX=notes
S3_PUBLIC_BASE_URL=https://cdn.example.org
```

> 不要把密钥提交到 Git。使用只授权目标桶的专用密钥。Obsidian 会把设置明文存放在 `.obsidian/plugins/notepic-oss/data.json`，请将该文件和 `.env` 加入忽略列表。

## Amazon S3 :id=aws

使用 `aws`，填写桶所在区域，例如 `us-east-1`。接口地址按区域生成。

## 阿里云 OSS :id=aliyun

使用 `aliyun`，区域示例为 `cn-hangzhou`。需要在线预览时请配置自定义域名或 CDN。

## 腾讯云 COS :id=tencent

使用 `tencent`，区域示例为 `ap-guangzhou`。桶名需包含 APPID 后缀。

## Cloudflare R2 :id=cloudflare

使用 `cloudflare`，区域为 `auto`。将 `S3_ENDPOINT` 设为 `https://<account-id>.r2.cloudflarestorage.com`，并在 `S3_PUBLIC_BASE_URL` 填写图片公开访问地址。

## 火山引擎 TOS :id=volcengine

使用 `volcengine`，区域示例为 `cn-beijing`。留空 Endpoint 即可使用区域默认接口。

## Backblaze B2 :id=backblaze

使用 `backblaze`，区域示例为 `us-west-004`。预设使用路径式寻址。

## 自定义 S3 接口 :id=custom

服务商选择 `custom`。填写不含桶名的接口地址，并把 `S3_ADDRESSING` 设为 `virtual` 或 `path`。使用 IP 地址时请选择 `path`。

[尝试用 CLI 上传 →](cli.md?id=upload)
