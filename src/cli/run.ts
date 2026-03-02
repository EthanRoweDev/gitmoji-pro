import { Command } from 'commander';
import { getStagedDiff, commitWithMessage } from '../git/diff.js';
import { loadConfig } from '../config/load.js';
import { generateCommit } from '../ai/generate.js';
import { chooseMessage } from '../ui/select.js';

export async function runCli() {
  const program = new Command();
  program
    .name('gitmoji-pro')
    .description('AI-powered gitmoji commit assistant')
    .option('-a, --all', 'stage all changes before generating')
    .option('--type <type>', 'preferred commit type')
    .option('--prompt <prompt>', 'extra prompt for generation')
    .action(async (opts) => {
      const cfg = loadConfig();
      const diff = await getStagedDiff();
      const ai = await generateCommit(diff, cfg, opts.prompt);
      const message = await chooseMessage(ai);
      if (!message) return;
      await commitWithMessage(message);
      console.log('Committed:', message);
    });

  program
    .command('config')
    .description('manage gitmoji-pro config')
    .option('--show', 'show merged config')
    .action((opts) => {
      if (opts.show) {
        console.log(JSON.stringify(loadConfig(), null, 2));
      } else {
        console.log('use --show for now');
      }
    });

  await program.parseAsync(process.argv);
}
