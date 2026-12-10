"use client";

import React, { useMemo, useState } from "react";
import { ChevronDown, ChevronRight, FileText, Folder, FolderOpen, Search, X } from "lucide-react";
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
  const [query, setQuery] = useState("");
  const [openSubjects, setOpenSubjects] = useState<Record<string, boolean>>({
    mathematics: true,
    biology: true
  });
  const [openChapters, setOpenChapters] = useState<Record<string, boolean>>({});

  const normalizedQuery = query.trim().toLowerCase();

  const filteredSubjects = useMemo(() => {
    if (!normalizedQuery) return curriculumSubjects;
    return curriculumSubjects
      .map(subject => {
        const subjectMatches = subject.name.toLowerCase().includes(normalizedQuery);
        const chapters = subject.chapters
          .map(chapter => {
            const chapterMatches = chapter.title.toLowerCase().includes(normalizedQuery);
            const topics = chapter.topics.filter(
              t =>
                subjectMatches ||
                chapterMatches ||
                t.title.toLowerCase().includes(normalizedQuery) ||
                t.mandatoryConcepts.some(c => c.toLowerCase().includes(normalizedQuery))
            );
            return topics.length ? { ...chapter, topics } : null;
          })
          .filter((c): c is NonNullable<typeof c> => c !== null);

        return chapters.length ? { ...subject, chapters } : null;
      })
      .filter((s): s is NonNullable<typeof s> => s !== null);
  }, [normalizedQuery]);

  const toggleSubject = (subjectId: string) => {
    setOpenSubjects(prev => (prev[subjectId] ? {} : { [subjectId]: true }));
  };

  const toggleChapter = (chapterId: string) => {
    setOpenChapters(prev => (prev[chapterId] ? {} : { [chapterId]: true }));
  };

  const isTopicActive = (topic: CurriculumTopic) => {
    if (activeTopicId && topic.id === activeTopicId) return true;
    if (activeTitle && topic.title.toLowerCase() === activeTitle.toLowerCase()) return true;
    return false;
  };

  return (
    <div className="curriculum-sidebar">
      <div className="curriculum-search">
        <Search size={13} aria-hidden="true" />
        <input
          type="text"
          value={query}
          onChange={e => setQuery(e.target.value)}
          placeholder="Filter Class 11 topics…"
          aria-label="Filter Class 11 curriculum"
        />
        {query && (
          <button
            type="button"
            className="curriculum-search-clear"
            aria-label="Clear curriculum filter"
            onClick={() => setQuery("")}
          >
            <X size={12} />
          </button>
        )}
      </div>

      <nav className="curriculum-tree" aria-label="Class 11 Curriculum">
        {filteredSubjects.length === 0 ? (
          <div className="curriculum-empty">No matching Class 11 topics</div>
        ) : (
          filteredSubjects.map(subject => {
            const subjectOpen = Boolean(normalizedQuery) || Boolean(openSubjects[subject.id]);
            return (
              <div key={subject.id} className="tree-subject">
                <button
                  type="button"
                  className="tree-subject-btn"
                  aria-expanded={subjectOpen}
                  onClick={() => toggleSubject(subject.id)}
                >
                  {subjectOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                  {subjectOpen ? <FolderOpen size={14} /> : <Folder size={14} />}
                  <span className="tree-label">{subject.name}</span>
                </button>

                {subjectOpen && (
                  <div className="tree-chapters">
                    {subject.chapters.map(chapter => {
                      const chapterOpen = Boolean(normalizedQuery) || Boolean(openChapters[chapter.id]);
                      return (
                        <div key={chapter.id} className="tree-chapter">
                          <button
                            type="button"
                            className="tree-chapter-btn"
                            aria-expanded={chapterOpen}
                            disabled={disabled}
                            onClick={() => {
                              toggleChapter(chapter.id);
                              if (!chapterOpen && chapter.topics.length > 0 && !disabled) {
                                const firstTopic = chapter.topics[0];
                                onSelectTopic({
                                  topic: firstTopic.title,
                                  subjectId: subject.id,
                                  chapterId: chapter.id,
                                  topicId: firstTopic.id,
                                  studentLevel: firstTopic.defaultLevel
                                });
                              }
                            }}
                            title={chapter.title}
                          >
                            {chapterOpen ? <ChevronDown size={13} /> : <ChevronRight size={13} />}
                            {chapterOpen ? <FolderOpen size={13} /> : <Folder size={13} />}
                            <span className="tree-label">{chapter.title}</span>
                          </button>

                          {chapterOpen && (
                            <div className="tree-topics">
                              {chapter.topics.map(topic => {
                                const active = isTopicActive(topic);
                                return (
                                  <button
                                    key={topic.id}
                                    type="button"
                                    disabled={disabled}
                                    className={`tree-topic-btn ${active ? "current" : ""}`}
                                    title={topic.title}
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
                                    <FileText size={12} />
                                    <span className="tree-label">{topic.title}</span>
                                  </button>
                                );
                              })}
                            </div>
                          )}
                        </div>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })
        )}
        <div className="curriculum-coming-soon" role="note">
          Class 11 NCERT · Math, Physics, Chemistry &amp; Biology
        </div>
      </nav>
    </div>
  );
}
