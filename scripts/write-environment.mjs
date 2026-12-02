import { existsSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const target = join(dirname(fileURLToPath(import.meta.url)), '..', 'src', 'environments', 'environment.ts');

if (existsSync(target)) {
  process.exit(0);
}

const accessKey = process.env.WEB3FORMS_ACCESS_KEY?.trim();
if (!accessKey) {
  console.error(
    'Falta src/environments/environment.ts. Define WEB3FORMS_ACCESS_KEY o copia environment.example.ts a environment.ts.',
  );
  process.exit(1);
}

const contents = `export const environment = {
  web3forms: {
    endpoint: 'https://api.web3forms.com/submit',
    accessKey: ${JSON.stringify(accessKey)},
  },
};
`;

writeFileSync(target, contents, 'utf8');
console.log('Escrito src/environments/environment.ts desde WEB3FORMS_ACCESS_KEY.');
