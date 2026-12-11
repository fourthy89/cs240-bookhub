import { members } from '../data/members'
import { useDocumentTitle } from '../hooks/useDocumentTitle'

const techStack = [
  'React 19 + Vite + TypeScript',
  'React Router v7',
  'Zustand (persist middleware)',
  'TanStack Query v5',
  'Tailwind CSS + daisyUI',
]

export default function AboutPage() {
  useDocumentTitle('เกี่ยวกับผู้พัฒนา')
  return (
    <section className="flex flex-col gap-10">
      <div>
        <h1 className="mb-1 text-3xl font-bold">เกี่ยวกับผู้พัฒนา</h1>
        <p className="mb-6 text-base-content/70">
          BookHub · CS240 Frontend Development Final Project
        </p>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {members.map((m) => (
            <div key={m.studentId} className="card bg-base-100 shadow-sm">
              <div className="card-body items-center text-center">
                <div className="avatar avatar-placeholder">
                  {m.photo ? (
                    <div className="w-24 rounded-full">
                      <img src={m.photo} alt={`รูปของ ${m.fullName}`} />
                    </div>
                  ) : (
                    <div className="w-24 rounded-full bg-neutral text-neutral-content">
                      <span className="text-3xl">{m.nickname.charAt(0)}</span>
                    </div>
                  )}
                </div>
                <h2 className="card-title">{m.fullName}</h2>
                <p>
                  ชื่อเล่น: <strong>{m.nickname}</strong>
                </p>
                <p>รหัสนักศึกษา: {m.studentId}</p>
                <p className="badge badge-primary badge-outline h-auto whitespace-normal py-1">
                  {m.role}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="card bg-base-100 shadow-sm">
        <div className="card-body">
          <h2 className="card-title">ที่มาของข้อมูล (API Attribution)</h2>
          <p>
            ข้อมูลหนังสือทั้งหมดมาจาก <strong>Gutendex</strong> ซึ่งเป็น JSON Web API
            ของหนังสือใน <strong>Project Gutenberg</strong> (หนังสือสาธารณสมบัติ)
          </p>
          <ul className="list-disc pl-6">
            <li>
              เอกสาร API:{' '}
              <a className="link link-primary" href="https://gutendex.com/" target="_blank" rel="noreferrer">
                https://gutendex.com/
              </a>
            </li>
            <li>
              Endpoint ที่ใช้:{' '}
              <a className="link link-primary" href="https://gutendex.com/books/" target="_blank" rel="noreferrer">
                https://gutendex.com/books/
              </a>
            </li>
            <li>
              Project Gutenberg:{' '}
              <a className="link link-primary" href="https://www.gutenberg.org/" target="_blank" rel="noreferrer">
                https://www.gutenberg.org/
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="card bg-base-100 shadow-sm">
        <div className="card-body">
          <h2 className="card-title">เทคโนโลยีที่ใช้</h2>
          <ul className="list-disc pl-6">
            {techStack.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}
