/** @type {import('next').NextConfig} */
const nextConfig = {
    // Static export: `npm run build` writes plain HTML/CSS/JS to ./out,
    // ready to upload to shared hosting (SPanel public_html).
    output: 'export',
    // Folder-style URLs (/about/ -> about/index.html) so Apache serves them without rewrites
    trailingSlash: true,
    images: {
        // Image optimization needs a Node server, which static hosting doesn't have
        unoptimized: true,
    },
}

module.exports = nextConfig
