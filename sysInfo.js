const os = require('os');

const local = {
  'Home Directory':
os.homedir(),
  'Operating System': os.type(),
  'Last Reboot': os.uptime()
}

const server = {
  'Type':os.type(),
  'Architecture':os.arch(),
  'Uptime':os.uptime()
}

console.log(JSON.stringify({ local, server }, null, 2));
