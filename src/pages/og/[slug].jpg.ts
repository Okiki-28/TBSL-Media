// Link-preview images for posts (WhatsApp, Facebook, X, LinkedIn, iMessage…).
// Built once per post at /og/<post>.jpg: the cover photo filling a 1200x630 frame,
// with the logo on a cream badge at the bottom centre — centred so it survives
// the square crop some apps use for small previews.
import type { APIRoute } from 'astro';
import fs from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';
import { getPosts, type Post } from '../../lib/posts';

const W = 1200, H = 630;

/** The cover image file for a post, read from its `cover:` line. */
async function coverFile(post: Post) {
  if (!post.filePath) return null;
  const md = await fs.readFile(post.filePath, 'utf8');
  const m = md.match(/^cover:\s*['"]?([^'"\n]+?)['"]?\s*$/m);
  return m ? path.resolve(path.dirname(post.filePath), m[1]) : null;
}

export async function getStaticPaths() {
  const posts = await getPosts((p) => !!p.data.cover);
  return posts.map((post) => ({ params: { slug: post.id }, props: { post } }));
}

export const GET: APIRoute = async ({ props }) => {
  const post = props.post as Post;
  const file = await coverFile(post);
  if (!file) return new Response('No cover image', { status: 404 });

  const photo = await sharp(file).resize(W, H, { fit: 'cover', position: sharp.strategy.attention }).toBuffer();

  // a soft shade at the bottom so the badge sits naturally on any photo
  const shade = Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}">
      <defs><linearGradient id="g" x1="0" y1="0" x2="0" y2="1">
        <stop offset=".55" stop-color="#012716" stop-opacity="0"/>
        <stop offset="1" stop-color="#012716" stop-opacity=".45"/>
      </linearGradient></defs>
      <rect width="${W}" height="${H}" fill="url(#g)"/>
    </svg>`,
  );

  // the logo on a cream badge
  const logoSvg = await fs.readFile(path.resolve('src/assets/logo.svg'));
  const logoW = 300;
  const logo = await sharp(logoSvg, { density: 300 }).resize({ width: logoW }).png().toBuffer();
  const { height: logoH = 77 } = await sharp(logo).metadata();
  const padX = 34, padY = 22, bw = logoW + padX * 2, bh = logoH + padY * 2;
  const badge = await sharp(Buffer.from(
    `<svg xmlns="http://www.w3.org/2000/svg" width="${bw}" height="${bh}"><rect width="${bw}" height="${bh}" rx="${bh / 2}" fill="#fbf8f0"/></svg>`,
  )).composite([{ input: logo, left: padX, top: padY }]).png().toBuffer();

  const jpg = await sharp(photo)
    .composite([
      { input: shade, left: 0, top: 0 },
      { input: badge, left: Math.round((W - bw) / 2), top: H - bh - 34 },
    ])
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();

  return new Response(new Uint8Array(jpg), { headers: { 'Content-Type': 'image/jpeg' } });
};
