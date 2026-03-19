const fs = require('fs');
const path = require('path');
const f = [
  'src/pages/admin/AdminDashboard.jsx',
  'src/pages/profile/Profile.jsx',
  'src/pages/projects/ProjectsList.jsx',
  'src/pages/projects/CreateProject.jsx',
  'src/pages/projects/ProjectDetail.jsx',
  'src/pages/projects/StageManager.jsx',
  'src/pages/marketplace/Marketplace.jsx',
  'src/pages/marketplace/PublishTool.jsx',
  'src/pages/marketplace/MyListings.jsx',
  'src/pages/marketplace/ToolDetail.jsx',
  'src/pages/credits/CreditList.jsx',
  'src/pages/credits/RegisterCredit.jsx',
  'src/pages/credits/CreditDetail.jsx',
  'src/pages/messaging/Messaging.jsx',
  'src/pages/notifications/Notifications.jsx',
  'src/pages/admin/ArtisanValidation.jsx'
];
f.forEach(x => {
  const p = path.join(__dirname, x);
  const n = path.basename(x, '.jsx');
  fs.writeFileSync(p, `export default function ${n}() { return <div className="p-8 text-center text-gray-500">Page ${n} en construction.</div>; }\n`);
});
console.log('done');
