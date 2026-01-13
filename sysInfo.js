const os = require('os');
const fs = require('fs');
const path = require('path');

const homeDir = os.homedir();

const local = {
  'Home Directory': homeDir,
  'Operating System': os.type(),
  'Last Reboot (seconds)': os.uptime(),
  'ls (home directory)': fs.readdirSync(homeDir)
};

const server = {
  'Type': os.type(),
  'Architecture': os.arch(),
  'Uptime (seconds)': os.uptime()
};

console.log(JSON.stringify({ local, server }, null, 2));
