module.exports = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:1338/:path*', // Proxy to Backend
      },
    ];
  },
};
