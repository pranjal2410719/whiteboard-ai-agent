import type { CurriculumChapter, CurriculumSubject, CurriculumTopic } from "./types";
import { biologySubject } from "./class11/biology";
import { chemistrySubject } from "./class11/chemistry";
import { computerScienceSubject } from "./class11/computer-science";
import { mathematicsSubject } from "./class11/mathematics";
import { physicsSubject } from "./class11/physics";

export const curriculumSubjects: CurriculumSubject[] = [
  mathematicsSubject,
  biologySubject,
  chemistrySubject,
  physicsSubject,
  computerScienceSubject,
];

export class CurriculumTaxonomy {
  static getSubjects(): CurriculumSubject[] {
    return curriculumSubjects;
  }

  static getSubject(subjectId: string): CurriculumSubject | undefined {
    return curriculumSubjects.find(s => s.id === subjectId.toLowerCase());
  }

  static findTopic(topicIdOrKey: string): { subject: CurriculumSubject; chapter: CurriculumChapter; topic: CurriculumTopic } | undefined {
    const norm = topicIdOrKey.toLowerCase().trim();
    for (const subject of curriculumSubjects) {
      for (const chapter of subject.chapters) {
        for (const topic of chapter.topics) {
          if (
            topic.id.toLowerCase() === norm ||
            topic.assetKey?.toLowerCase() === norm ||
            topic.title.toLowerCase() === norm ||
            topic.title.toLowerCase().includes(norm) ||
            norm.includes(topic.title.toLowerCase())
          ) {
            return { subject, chapter, topic };
          }
        }
      }
    }
    return undefined;
  }

  static search(query: string): Array<{ subject: CurriculumSubject; chapter: CurriculumChapter; topic: CurriculumTopic }> {
    const q = query.toLowerCase().trim();
    if (!q) return [];
    const results: Array<{ subject: CurriculumSubject; chapter: CurriculumChapter; topic: CurriculumTopic }> = [];

    for (const subject of curriculumSubjects) {
      for (const chapter of subject.chapters) {
        for (const topic of chapter.topics) {
          const match =
            topic.title.toLowerCase().includes(q) ||
            topic.description.toLowerCase().includes(q) ||
            subject.name.toLowerCase().includes(q) ||
            chapter.title.toLowerCase().includes(q) ||
            topic.mandatoryConcepts.some(c => c.toLowerCase().includes(q)) ||
            topic.learningObjectives.some(o => o.toLowerCase().includes(q));

          if (match) {
            results.push({ subject, chapter, topic });
          }
        }
      }
    }
    return results;
  }
}
