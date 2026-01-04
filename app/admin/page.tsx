import { createClient } from '@/lib/supabase/server'

export default async function AdminDashboard() {
  const supabase = await createClient()

  // Fetch stats
  const [productsCount, ordersCount, usersCount] = await Promise.all([
    supabase.from('products').select('id', { count: 'exact', head: true }),
    supabase.from('orders').select('id', { count: 'exact', head: true }),
    supabase.from('user_profiles').select('id', { count: 'exact', head: true }),
  ])

  const stats = [
    { name: 'Toplam Ürün', value: productsCount.count || 0 },
    { name: 'Toplam Sipariş', value: ordersCount.count || 0 },
    { name: 'Toplam Kullanıcı', value: usersCount.count || 0 },
  ]

  return (
    <div>
      <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard</h1>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white rounded-lg shadow p-6">
            <h3 className="text-sm font-medium text-gray-600">{stat.name}</h3>
            <p className="text-3xl font-bold text-gray-900 mt-2">{stat.value}</p>
          </div>
        ))}
      </div>
    </div>
  )
}

