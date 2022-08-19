module.exports = {
  async rewrites() {
    return [
      {
        source: '/api/:path*',
        destination: 'http://localhost:1338/api/:path*', // Proxy to Backend
      },
    ];
  },
};
