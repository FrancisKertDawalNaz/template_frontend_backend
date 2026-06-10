import Layout from '../components/Layout'

function Dashboard() {
  const user = JSON.parse(localStorage.getItem('user'))

  return (
    <Layout>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-6">
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <p className="text-sm text-gray-500">Total Users</p>
          <h3 className="text-3xl font-bold text-gray-800 mt-1">0</h3>
          <p className="text-xs text-green-500 mt-1">↑ 0% this month</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <p className="text-sm text-gray-500">Total Reports</p>
          <h3 className="text-3xl font-bold text-gray-800 mt-1">0</h3>
          <p className="text-xs text-green-500 mt-1">↑ 0% this month</p>
        </div>
        <div className="bg-white rounded-2xl shadow-sm p-6">
          <p className="text-sm text-gray-500">Active Sessions</p>
          <h3 className="text-3xl font-bold text-gray-800 mt-1">1</h3>
          <p className="text-xs text-green-500 mt-1">↑ You are online</p>
        </div>
      </div>

      <div className="bg-white rounded-2xl shadow-sm p-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-1">
          Welcome back, {user?.name}! 👋
        </h3>
        <p className="text-gray-500 text-sm">
          You are logged in as <span className="font-medium text-blue-600">{user?.email}</span>
        </p>
      </div>
    </Layout>
  )
}

export default Dashboard