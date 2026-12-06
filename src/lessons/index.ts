import type { LessonDef } from '../board/types';
import { u1l1 } from './u1l1';
import { u3l1 } from './u3l1';
import { u3l2 } from './u3l2';
import { u3l3 } from './u3l3';
import { u4l1 } from './u4l1';
import { u4l2 } from './u4l2';
import { u4l3 } from './u4l3';
import { u4l4 } from './u4l4';
import { u5l1 } from './u5l1';
import { u5l2 } from './u5l2';
import { u5l3 } from './u5l3';
import { u6l1 } from './u6l1';
import { u6l2 } from './u6l2';
import { u6l3 } from './u6l3';
import { u6l7 } from './u6l7';
import { u6l9 } from './u6l9';
import { u7l1 } from './u7l1';
import { g2u7l1 } from './g2u7l1';
import { g2u7l2 } from './g2u7l2';
import { g2u7l3 } from './g2u7l3';
import { u7l2 } from './u7l2';
import { u3rev } from './u3rev';
import { u3qa } from './u3qa';

/** Lessons available as whiteboards, keyed by the id used in the URL (#/lesson/<id>). */
export const LESSONS: Record<string, LessonDef> = {
  u1l1,
  u3l1,
  u3l2,
  u3l3,
  u3rev,
  u3qa,
  u4l1,
  u4l2,
  u4l3,
  u4l4,
  u5l1,
  u5l2,
  u5l3,
  u6l1,
  u6l2,
  u6l3,
  u6l7,
  u6l9,
  u7l1,
  g2u7l1,
  g2u7l2,
  g2u7l3,
  u7l2,
};
