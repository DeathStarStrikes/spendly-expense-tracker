import { useState } from 'react'
import Sidebar, { type Page } from './Sidebar'
import TopBar from './TopBar'

interface Props {
  children: (page: Page) => React.ReactNode
}

export default function Layout({ children }: Props) {
  const [page, setPage] = useState<Page>('dashboard')
  const [mobileOpen, setMobileOpen] = useState(false)

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <Sidebar
        current={page}
        onChange={setPage}
        mobileOpen={mobileOpen}
        onClose={() => setMobileOpen(false)}
      />
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <TopBar current={page} onMenuClick={() => setMobileOpen(true)} />
        <main className="flex-1 overflow-y-auto p-4 lg:p-6">
          {children(page)}
        </main>
      </div>
    </div>
  )
}
