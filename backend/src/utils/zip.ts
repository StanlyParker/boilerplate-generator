import path from 'path';
import fs from 'fs-extra';
import archiver from 'archiver';
import logger from './logger.js';

export async function createZipFromFolder(srcFolder: string, tmpRoot: string): Promise<string> {
  await fs.ensureDir(tmpRoot);
  const zipName = `project-${Date.now()}.zip`;
  const zipPath = path.join(tmpRoot, zipName);

  await fs.ensureDir(path.dirname(zipName));
  return new Promise<string>((resolve, reject) => {
    const output = fs.createWriteStream(zipPath);
    const archive = archiver('zip', { zlib: { level: 9 } });

    output.on('close', () => {
      logger.info({ zipPath, bytes: archive.pointer() }, 'zip completed');
      resolve(zipPath);
    });

    archive.on('error', (err) => {
      reject(err);
    });

    archive.pipe(output);
    archive.directory(srcFolder, false);
    archive.finalize();
  });
}
