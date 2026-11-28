import { useState, type FormEvent } from 'react';
import { useAI } from '../api/ai';
import { useAddProject, useCandidates, useProjects } from '../api/projects';
import { useCreateTask } from '../api/tasks';
import type { Mode } from '../types';
import { offPeakText } from '../lib/offPeak';
import { store, storedMode, storedProject } from '../lib/storage';

// useComposer is the task form: what is typed, the chosen project and mode (kept
// for next time), the project picker, and sending.
export function useComposer() {
  const projects = useProjects();
  const ai = useAI();
  const createTask = useCreateTask();
  const addProject = useAddProject();

  const [project, setProject] = useState(storedProject);
  const [mode, setMode] = useState<Mode>(storedMode);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [pickerOpen, setPickerOpen] = useState(false);
  const candidates = useCandidates(pickerOpen);

  const list = projects.data ?? [];
  // A stored project that is no longer registered falls back to the first one.
  const current = list.some((p) => p.dir === project) ? project : (list[0]?.dir ?? '');

  const devModel = ai.data?.models.find((m) => m.id === ai.data?.setting.dev_ai);
  const catalogError = ai.data && !devModel ? `AI model ${ai.data.setting.dev_ai} is not in the catalog` : '';

  const chooseProject = (dir: string) => { setProject(dir); store('kobo.project', dir); };
  const chooseMode = (m: Mode) => { setMode(m); store('kobo.mode', m); };

  return {
    projects: list,
    project: current,
    chooseProject,
    mode,
    chooseMode,
    schedule: devModel ? offPeakText(devModel.off_peak) : '',
    title,
    setTitle,
    description,
    setDescription,

    // The picker shows once the candidates have loaded; opening it again after a failed load retries.
    candidates: pickerOpen ? candidates.data : undefined,
    openPicker: () => (pickerOpen ? candidates.refetch() : setPickerOpen(true)),
    closePicker: () => setPickerOpen(false),
    addProject: (dir: string) => addProject.mutate(dir, { onSuccess: () => { setPickerOpen(false); chooseProject(dir); } }),
    adding: addProject.isPending ? addProject.variables : '',

    // a request in flight; buttons that would send another are disabled until it ends
    busy: createTask.isPending || addProject.isPending,
    submit: (e: FormEvent) => {
      e.preventDefault();
      createTask.mutate({ project: current, title, description, mode }, { onSuccess: () => { setTitle(''); setDescription(''); } });
    },
    error: (createTask.error ?? addProject.error ?? candidates.error ?? projects.error ?? ai.error)?.message ?? catalogError,
  };
}
