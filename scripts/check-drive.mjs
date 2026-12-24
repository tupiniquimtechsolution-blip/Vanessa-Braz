import { checkDrive } from './public-assets.mjs';

if (!process.argv[2]) throw new Error('Indique a pasta sincronizada do Google Drive do salão.');
checkDrive(process.argv[2]);
