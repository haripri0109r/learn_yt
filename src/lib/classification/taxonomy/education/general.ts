import { TaxonomyCategoryModule } from '../../types';

const module: TaxonomyCategoryModule = {
  category: 'RESEARCH',
  type: 'EDU',
  version: '1.0.0',
  subtopics: {
    instructional: {
      weight: 48,
      keywords: [
        'tutorial', 'tutorials', 'course', 'courses', 'full course', 'crash course',
        'masterclass', 'bootcamp', 'lesson', 'lessons', 'lecture', 'lectures',
        'class', 'classes', 'workshop', 'training', 'how to', 'step by step',
        'for beginners', 'beginner guide', 'from scratch', 'explained', 'explanation',
        'demonstration', 'guide', 'guides', 'cheat sheet', 'roadmap',
        'introduction to', 'intro to', 'summary on a map', 'in depth', 'deep dive',
        'understanding', 'educational', 'teaching', 'problem solving', 'technique', 'techniques',
      ],
    },
    assessment: {
      weight: 45,
      keywords: [
        'practice questions', 'practice problems', 'solved problems', 'solved questions',
        'exam prep', 'exam preparation', 'study guide', 'test preparation',
        'mock test', 'mock exam', 'sample questions', 'sample paper',
        'solution walkthrough', 'problem walkthrough',
      ],
    },
  },
};

export default module;
