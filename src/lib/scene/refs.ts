import type { Industry, Project, SceneRef } from '@/types/content';
import { industryById } from '@/content/industries';

export const industrySceneRef = (i: Industry, seed = i.seed): SceneRef => ({
  scene: i.scene,
  palette: i.palette,
  seed,
});

export const projectSceneRef = (p: Project): SceneRef => industrySceneRef(industryById[p.industry], p.seed);
