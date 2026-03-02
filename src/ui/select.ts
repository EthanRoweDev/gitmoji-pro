import { select, text, confirm, isCancel, cancel } from '@clack/prompts';
import type { AiResult } from '../types/models.js';

export async function chooseMessage(result: AiResult): Promise<string | null> {
  const options = [result.primary, ...result.alternatives].slice(0, 5).map((x, i) => ({
    value: `${x.emoji} ${x.type}: ${x.subject}`,
    label: `${i === 0 ? 'recommended' : 'option'}  ${x.emoji} ${x.type}: ${x.subject}`,
  }));

  const picked = await select({ message: '选择 commit message', options });
  if (isCancel(picked)) {
    cancel('操作已取消');
    return null;
  }

  const needEdit = await confirm({ message: '是否编辑 message？', initialValue: false });
  if (isCancel(needEdit)) return null;

  if (needEdit) {
    const edited = await text({ message: '输入最终 commit message', initialValue: String(picked) });
    if (isCancel(edited)) return null;
    return String(edited);
  }

  return String(picked);
}
