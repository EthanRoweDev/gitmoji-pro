import { execa } from 'execa';

export async function getStagedDiff(): Promise<string> {
  const { stdout } = await execa('git', ['diff', '--staged'], { reject: false });
  return stdout || '';
}

export async function commitWithMessage(message: string): Promise<void> {
  await execa('git', ['commit', '-m', message], { stdio: 'inherit' });
}
