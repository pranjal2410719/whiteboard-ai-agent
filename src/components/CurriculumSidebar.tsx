"use client";

import React from "react";
import { curriculumSubjects } from "@/lib/curriculum/taxonomy";
import type { CurriculumTopic, StudentLevel } from "@/lib/curriculum/types";

export interface SidebarTopicSelection {
  topic: string;
  subjectId: string;
  chapterId: string;
  topicId: string;
  studentLevel: StudentLevel;
}

interface CurriculumSidebarProps {
  activeTopicId?: string;
  activeTitle?: string;
  disabled?: boolean;
  onSelectTopic: (selection: SidebarTopicSelection) => void;
}

export function CurriculumSidebar({
  activeTopicId,
  activeTitle,
  disabled,
  onSelectTopic
}: CurriculumSidebarProps) {
  const isTopicActive = (topic: CurriculumTopic) => {
    if (activeTopicId && topic.id === activeTopicId) return true;
    if (activeTitle && topic.title.toLowerCase() === activeTitle.toLowerCase()) return true;
    return false;
  };

  return (
    <nav className="curriculum-nav" aria-label="Class 11 Curriculum">
      {curriculumSubjects.map(subject => (
        <div key={subject.id} className="curriculum-group">
          <div className="curriculum-group-title">{subject.name}</div>
          <div className="curriculum-topic-list">
            {subject.chapters.flatMap(chapter =>
              chapter.topics.map(topic => {
                const active = isTopicActive(topic);
                return (
                  <button
                    key={topic.id}
                    type="button"
                    disabled={disabled}
                    className={`curriculum-topic-item ${active ? "current" : ""}`}
                    title={topic.description}
                    onClick={() =>
                      onSelectTopic({
                        topic: topic.title,
                        subjectId: subject.id,
                        chapterId: chapter.id,
                        topicId: topic.id,
                        studentLevel: topic.defaultLevel
                      })
                    }
                  >
                    <span className={`curriculum-dot dot-subject-${subject.id}`} aria-hidden="true" />
                    <span className="curriculum-topic-label">{topic.title}</span>
                  </button>
                );
              })
            )}
          </div>
        </div>
      ))}
    </nav>
  );
}
