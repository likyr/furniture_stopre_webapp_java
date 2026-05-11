/** @type {import('next').NextConfig} */
const nextConfig = {
    images: {
        remotePatterns: [new URL('http://localhost:8083/**')]
    }
};

export default nextConfig;
