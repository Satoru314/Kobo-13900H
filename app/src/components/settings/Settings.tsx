import type { AIModel, AISetting } from '../../types';
import { Spinner } from '../Spinner';
import { AIDetail } from './AIDetail';

const LABEL = 'flex flex-col gap-1.5 text-[13px] font-semibold text-sub';
const NOTE = 'm-0 text-[13px] leading-[1.7]';

function ModelSelect({ value, models, disabled, change }: { value: string; models: AIModel[]; disabled: boolean; change: (id: string) => void }) {
  return (
    <select value={value} disabled={disabled} onChange={(e) => change(e.target.value)} className="h-9 max-w-[360px] cursor-pointer border border-line bg-white px-2 py-0 text-[13px] font-semibold text-ink hover:bg-hover">
      {models.map((m) => <option key={m.id} value={m.id}>{m.label}</option>)}
    </select>
  );
}

// The settings screen's data and actions, filled in by the useAISettings hook:
// the catalog, the current choice, and the three changes it allows.
export interface AISettingsModel {
  models: AIModel[];
  setting: AISetting | undefined;
  dev: AIModel | undefined;
  review: AIModel | undefined;
  saving: boolean;
  error: string;
  changeDev: (id: string) => void;
  changeReview: (id: string) => void;
  toggleSplit: () => void;
}

export function Settings({ s }: { s: AISettingsModel }) {
  const setting = s.setting;

  if (!setting) {
    return (
      <div className="max-w-[680px]">
        <h2 className="m-0 text-[24px] font-bold">設定</h2>
        {s.error ? <p className="text-[13px] font-semibold text-red">{s.error}</p> : <p className="text-[14px] text-faint">読み込み中…</p>}
      </div>
    );
  }

  return (
    <div className="flex max-w-[680px] flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <h2 className="m-0 text-[24px] font-bold text-ink">設定</h2>
      </div>
      <section className="flex flex-col gap-4 border border-line bg-white px-5 py-4.5">
        <h3 className="m-0 text-[14px] font-bold text-sub">AI</h3>
        <label className={LABEL}>
          コーディング用AI
          <ModelSelect value={setting.dev_ai} models={s.models} disabled={s.saving} change={s.changeDev} />
          {s.dev && <AIDetail model={s.dev} />}
        </label>
        <div className="flex items-center gap-2.5 border-t border-divider pt-3.5">
          <button type="button" role="switch" aria-checked={setting.separate_review} onClick={s.toggleSplit} disabled={s.saving} className="flex cursor-pointer items-center gap-2 border-0 bg-transparent px-1.5 py-1 text-[13px] font-semibold text-ink hover:bg-hover">
            <span aria-hidden="true" className={`relative inline-block h-5 w-8.5 transition-[background-color] duration-120 ease-[ease] ${setting.separate_review ? 'bg-ink' : 'bg-line'}`}>
              <span className={`absolute top-0.5 h-4 w-4 bg-white transition-[left] duration-120 ease-[ease] ${setting.separate_review ? 'left-4' : 'left-0.5'}`} />
            </span>
            レビュー用AIを分ける
          </button>
          {s.saving && <Spinner tone="stroke-ink" />}
        </div>
        {setting.separate_review ? (
          <label className={LABEL}>
            レビュー用AI
            <ModelSelect value={setting.review_ai} models={s.models} disabled={s.saving} change={s.changeReview} />
            {s.review && <AIDetail model={s.review} />}
          </label>
        ) : (
          <p className={`${NOTE} text-faint`}>レビューとコーディングに同じAIを使います。</p>
        )}
      </section>
      {s.error && <p className="m-0 text-[13px] font-semibold text-red">{s.error}</p>}
    </div>
  );
}
