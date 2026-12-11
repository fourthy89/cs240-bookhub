export interface Member {
  fullName: string
  nickname: string
  studentId: string
  role: string
  photo?: string
}

export const members: Member[] = [
  {
    fullName: 'นายพีรพัฒน์ รุ่งเรืองพัฒนโชค',
    nickname: 'โฟร์ท',
    studentId: '1680705942',
    role: 'Router, Layout, Items, Detail, Zustand',
    photo: '/members/fourth.jpg',
  },
  {
    fullName: 'นางสาวมนัสนันท์ เหลืองเพราเพริศ',
    nickname: 'เพ่ย',
    studentId: '1680706171',
    role: 'API, TanStack Query, Collection, Explore, About',
    photo: '/members/pei.jpg',
  },
]
