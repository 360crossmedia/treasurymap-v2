/** @type {import('next').NextConfig} */
module.exports = {
  images: {
    domains: ["res.cloudinary.com"],
  },
  async redirects() {
    return [
      // Compare tool removed (no reliable data source) → funnel to Make my Selection
      { source: "/compare-tools", destination: "/get-my-list", permanent: true },
      { source: "/compare-tools/:path*", destination: "/get-my-list", permanent: true },
      // A352 rebranded to Financial Navigator. The old slug no longer resolves in
      // the backend but a stale cached page kept serving the old name, so send it
      // (and any visitor or search engine on the old link) to the live profile.
      { source: "/providers/a352", destination: "/providers/financial-navigator", permanent: true },
    ];
  },
};
