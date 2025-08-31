const fs = require('fs');
fs.writeFileSync('coremodule.txt','this is core module text');

const os = require('os');
console.log(os.platform());