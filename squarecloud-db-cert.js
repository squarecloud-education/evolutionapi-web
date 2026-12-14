// Square Cloud: Prisma takes the database client certificate only as PKCS12 (.p12). When the app has it as PEM, with
// its path in DATABASE_CONNECTION_URI_CERT_PATH (what Square Cloud writes when it connects a database to the app),
// this builds the .p12 that the URL's sslidentity names, protected by the URL's sslpassword. It runs at every start,
// so a rotated certificate still works. Without that variable it does nothing: an external database, or a .p12
// shipped in the zip, keep working as before.
const dotenv = require('dotenv');
const { execFileSync } = require('child_process');
const { mkdirSync } = require('fs');
const { dirname } = require('path');

dotenv.config();

const pem = process.env.DATABASE_CONNECTION_URI_CERT_PATH;
if (pem) {
  const uri = process.env.DATABASE_CONNECTION_URI || '';
  const params = new URLSearchParams(uri.split('?')[1] || '');
  const identity = params.get('sslidentity');
  const password = params.get('sslpassword');
  if (!identity || !password) {
    console.warn(
      'DATABASE_CONNECTION_URI_CERT_PATH is set, but DATABASE_CONNECTION_URI has no sslidentity and sslpassword: the .p12 was not built.',
    );
  } else {
    mkdirSync(dirname(identity), { recursive: true });
    execFileSync('openssl', ['pkcs12', '-export', '-in', pem, '-out', identity, '-passout', 'env:SQUARECLOUD_P12_PASS'], {
      stdio: 'inherit',
      env: { ...process.env, SQUARECLOUD_P12_PASS: password },
    });
  }
}
