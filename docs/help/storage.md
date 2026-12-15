# Cloud storage

You only need storage for uploads. Create a bucket first. The endpoint is the API address used to upload files. The public URL is the address a reader opens.

## Connect your bucket :id=setup

- **Obsidian** — Open NotePic settings, select S3-compatible storage, choose a provider and enter your region, bucket and credentials. Use the connection test, then verify a public image URL separately.
- **CLI** — Create a local `.env` using the example below. Replace the provider, region, bucket and example CDN address. Pass `--env-file .env` explicitly. Add `S3_ACCESS_KEY_ID` and `S3_ACCESS_KEY_SECRET` for actual uploads. Temporary credentials also require `S3_SESSION_TOKEN`.

```dotenv
NOTEPIC_STORAGE_BACKEND=s3
S3_PROVIDER=aws
S3_REGION=us-east-1
S3_BUCKET=your-bucket
S3_PREFIX=notes
S3_PUBLIC_BASE_URL=https://cdn.example.org
```

> Keep credentials out of Git. Use a dedicated key scoped to your bucket. Obsidian stores settings in plaintext in `.obsidian/plugins/notepic-oss/data.json`. Exclude that file and `.env` from version control.

## Amazon S3 :id=aws

Use `aws` and your bucket region, such as `us-east-1`. The endpoint is derived from the region.

## Alibaba Cloud OSS :id=aliyun

Use `aliyun` and a region such as `cn-hangzhou`. Configure your public domain or CDN for inline display.

## Tencent COS :id=tencent

Use `tencent` and a region such as `ap-guangzhou`. Include the APPID suffix in the bucket name.

## Cloudflare R2 :id=cloudflare

Use `cloudflare` and region `auto`. Set `S3_ENDPOINT` to `https://<account-id>.r2.cloudflarestorage.com` and set `S3_PUBLIC_BASE_URL` to your public bucket domain.

## Volcengine TOS :id=volcengine

Use `volcengine` with the appropriate region, such as `cn-beijing`. Leave the endpoint blank to use the regional default.

## Backblaze B2 :id=backblaze

Use `backblaze` and the bucket region, such as `us-west-004`. This preset uses path-style addressing.

## Custom S3 endpoint :id=custom

Set the provider to `custom`. Specify an endpoint without the bucket name, then select `virtual` or `path` for `S3_ADDRESSING`. IP addresses require path-style addressing.

[Try an upload with the CLI →](cli.md?id=upload)
