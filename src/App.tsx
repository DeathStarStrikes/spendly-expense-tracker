import Layout from './components/layout/Layout'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Budgets from './pages/Budgets'
import Analytics from './pages/Analytics'
import RecurringExpenses from './pages/RecurringExpenses'

export default function App() {
  return (
    <Layout>
      {(page) => {
        switch (page) {
          case 'dashboard': return <Dashboard />
          case 'transactions': return <Transactions />
          case 'budgets': return <Budgets />
          case 'analytics': return <Analytics />
          case 'recurring': return <RecurringExpenses />
        }
      }}
    </Layout>
  )
}
