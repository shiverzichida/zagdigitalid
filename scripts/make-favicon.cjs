const fs = require('fs');

const b64 = fs.readFileSync('public/zag-logo.jpg').toString('base64');
const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 150 150">
  <clipPath id="rounded">
    <rect width="150" height="150" rx="32" ry="32" />
  </clipPath>
  <image href="data:image/jpeg;base64,${b64}" width="150" height="150" clip-path="url(#rounded)" />
</svg>`;

fs.writeFileSync('public/favicon.svg', svg);
console.log('Updated public/favicon.svg successfully');
