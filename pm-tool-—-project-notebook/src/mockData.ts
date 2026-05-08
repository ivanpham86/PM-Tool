import { Source, Workspace } from './types';

export const MOCK_WORKSPACES: Workspace[] = [
  {
    id: 'ws-1',
    name: 'SSO Implementation',
    color: 'indigo',
    status: 'active',
    size: '450MB',
    docCount: 1200,
    lastActive: '2 giờ trước'
  },
  {
    id: 'ws-2',
    name: 'Mobile App Redesign',
    color: 'teal',
    status: 'archived',
    size: '1.2GB',
    docCount: 3450,
    lastActive: '3 ngày trước'
  },
  {
    id: 'ws-3',
    name: 'Old Legacy Docs',
    color: 'grey',
    status: 'purged',
    size: '0MB',
    docCount: 0,
    lastActive: '1 tháng trước'
  }
];

export const MOCK_SOURCES: Source[] = [
  { 
    id:'f1', name:'jira-sprint-24.csv', title: 'Jira Sprint 24', type:'jira', 
    isActive: true, meta:'487 tickets · 14/05/2026', date:'14/05/2026', daysAgo:1, chunks:512,
    summary: 'Detailed export of Sprint 24 issues focusing on Safari 17 fixes.',
    topics: ['SSO', 'OAuth', 'Bug Fixes'],
    content: 'Full CSV content sample...',
    status: 'done',
    tickets:[
      { key:'PRJ-123', title:'Bug: SSO login fails on Safari 17', priority:'critical', status:'open' },
      { key:'PRJ-124', title:'Feature: Implement OAuth 2.0 SSO', priority:'high', status:'in_progress' },
      { key:'PRJ-125', title:'Config: Update CORS allowlist', priority:'medium', status:'done' },
      { key:'PRJ-126', title:'Fix: Redirect URL mismatch prod', priority:'critical', status:'open' },
    ]
  },
  { 
    id:'f2', name:'jira-sprint-23.csv', title: 'Jira Sprint 23', type:'jira',
    isActive: false, meta:'412 tickets · 07/05/2026', date:'07/05/2026', daysAgo:8, chunks:435,
    summary: 'Previous sprint log for regression testing.',
    topics: ['Cleanup', 'Refactoring'],
    content: 'Content...',
    status: 'done'
  },
  { 
    id:'f3', name:'SSO-confluence-export.html', title: 'SSO Confluence', type:'confluence',
    isActive: true, meta:'12 pages · 13/05/2026', date:'13/05/2026', daysAgo:2, chunks:156,
    summary: 'Confluence pages related to SSO documentation and planning.',
    topics: ['Documentation', 'Setup'],
    content: 'HTML content...',
    status: 'done'
  },
  { 
    id:'f4', name:'PRD-SSO-v2.pdf', title: 'PRD SSO v2', type:'pdf',
    isActive: true, meta:'24 trang · 12/05/2026', date:'12/05/2026', daysAgo:3, chunks:312,
    summary: 'Product Requirement Document for SSO implementation v2.',
    topics: ['PRD', 'Design'],
    content: 'PDF text...',
    status: 'done'
  },
  { 
    id:'f5', name:'meeting-sprint-planning-13-05.mp3', title: 'Sprint Planning 13/05', type:'audio',
    isActive: true, meta:'1h 23min · 13/05/2026', date:'13/05/2026', daysAgo:2, chunks:432,
    summary: 'Audio transcript of the sprint planning meeting.',
    topics: ['Meeting', 'Planning'],
    content: 'Transcript...',
    status: 'done',
    duration: '1h 23min',
    speakers: 3
  },
];

export const MOCK_WRITING_TEMPLATES: Source[] = [
  { 
    id:'t1', name:'PRD-template-v3.docx', title: 'PRD Template v3', type:'docx',
    isActive: false, tags:['PRD','Product Requirements'], chunks: 0,
    meta: '8 sections · 2,340 từ',
    sections:8, words:2340, date:'10/05/2026', daysAgo: 4,
    preview:'# Overview\n## Problem Statement\n## Goals & Success Metrics',
    summary: '', topics: [], content: '', status: 'done'
  },
  { 
    id:'t2', name:'user-story-template.md', title: 'User Story Template', type:'md',
    isActive: false, tags:['User Story'], chunks: 0,
    meta: '4 sections · 320 từ',
    sections:4, words:320, date:'08/05/2026', daysAgo: 6,
    preview:'## As a [user]\nI want [action]\nSo that [benefit]',
    summary: '', topics: [], content: '', status: 'done'
  },
  { 
    id:'t3', name:'meeting-notes-template.md', title: 'Meeting Notes Template', type:'md',
    isActive: false, tags:['Meeting Notes'], chunks: 0,
    meta: '5 sections · 180 từ',
    sections:5, words:180, date:'05/05/2026', daysAgo: 9,
    preview:'## Attendees\n## Agenda\n## Decisions',
    summary: '', topics: [], content: '', status: 'done'
  },
];

export const MOCK_AUDIO_RECORDINGS: Source[] = [
  { 
    id:'a1', name:'meeting-sprint-planning-13-05.mp3', title: 'Sprint Planning 13/05', type:'audio',
    isActive: false, duration:'1h 23min', chunks: 432, meta: '1h 23min · 3 speakers',
    date:'13/05/2026', daysAgo: 2, speakers:3, status:'done',
    summary: '', topics: [], content: ''
  },
  { 
    id:'a2', name:'interview-user-research-14-05.m4a', title: 'User Research Interview', type:'m4a',
    isActive: false, duration:'45min', chunks: 0, meta: '45min · 2 speakers',
    date:'14/05/2026', daysAgo: 1, speakers:2, status:'processing', progress:68,
    summary: '', topics: [], content: ''
  },
];

export const MOCK_STORAGE = { 
  usedGB: 1.2, 
  maxGB: 2.0, 
  totalChunks: 1847 
};

export const MOCK_HISTORY = [
  { id: '1', title: 'Safari SSO bug — nguyên nhân gì?', time: '14:23' },
  { id: '2', title: 'Sprint 24 blockers hiện tại', time: '11:05' },
  { id: '3', title: 'PRD auth feature còn thiếu gì?', time: 'Hôm qua' },
  { id: '4', title: 'Tóm tắt sprint planning 13/05', time: 'Hôm qua' },
  { id: '5', title: 'Báo cáo velocity sprint 23', time: '2 ngày trước' },
];

export const MOCK_NEWS = [
  { id: 'n1', title: 'Update: Qwen 2.5 is now integrated into PM Tool workspace.', time: 'Mới đây', category: 'system', date: 'Hôm nay' },
  { id: 'n2', title: 'Tips: Try dragging a .mp3 file to get automated PRD from meetings.', time: '12 giờ trước', category: 'tips', date: 'Hôm nay' }
];
