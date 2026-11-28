import type { AIModel } from '../api/types';

export function AIDetail({ model }: { model: AIModel }) {
  return <span className="text-[12px] font-medium text-faint">{model.provider}{model.model ? ` / ${model.model}` : ''}</span>;
}
