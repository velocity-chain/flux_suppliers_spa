import { createRouter, createWebHistory } from 'vue-router'
import { useAuth, hasStoredRole } from '@/composables/useAuth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/suppliers'
    },
    {
      path: '/login',
      name: 'Login',
      component: () => import('@/pages/LoginPage.vue'),
      meta: { requiresAuth: false }
    },
    
    // Control domain: Supplier
    {
      path: '/suppliers',
      name: 'Suppliers',
      component: () => import('@/pages/SuppliersListPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/suppliers/new',
      name: 'SupplierNew',
      component: () => import('@/pages/SupplierNewPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/suppliers/:id',
      name: 'SupplierEdit',
      component: () => import('@/pages/SupplierEditPage.vue'),
      meta: { requiresAuth: true }
    },
    
    
    
    // Consume domain: Organization
    {
      path: '/organizations',
      name: 'Organizations',
      component: () => import('@/pages/OrganizationsListPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/organizations/:id',
      name: 'OrganizationView',
      component: () => import('@/pages/OrganizationViewPage.vue'),
      meta: { requiresAuth: true }
    },
    
    // Consume domain: Product
    {
      path: '/products',
      name: 'Products',
      component: () => import('@/pages/ProductsListPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/products/:id',
      name: 'ProductView',
      component: () => import('@/pages/ProductViewPage.vue'),
      meta: { requiresAuth: true }
    },
    
    // Consume domain: Alert
    {
      path: '/alerts',
      name: 'Alerts',
      component: () => import('@/pages/AlertsListPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/alerts/:id',
      name: 'AlertView',
      component: () => import('@/pages/AlertViewPage.vue'),
      meta: { requiresAuth: true }
    },
    
    // Consume domain: Analytics
    {
      path: '/analyticss',
      name: 'Analyticss',
      component: () => import('@/pages/AnalyticssListPage.vue'),
      meta: { requiresAuth: true }
    },
    {
      path: '/analyticss/:id',
      name: 'AnalyticsView',
      component: () => import('@/pages/AnalyticsViewPage.vue'),
      meta: { requiresAuth: true }
    },
    
    // Admin route
    {
      path: '/admin',
      name: 'Admin',
      component: () => import('@/pages/AdminPage.vue'),
      meta: { requiresAuth: true, requiresRole: 'admin' }
    }
  ]
})

router.beforeEach((to, _from, next) => {
  const { isAuthenticated } = useAuth()
  
  // Check authentication
  if (to.meta.requiresAuth && !isAuthenticated.value) {
    next({ name: 'Login', query: { redirect: to.fullPath } })
    return
  }
  
  // Check role-based authorization
  const requiredRole = to.meta.requiresRole as string | undefined
  if (requiredRole && !hasStoredRole(requiredRole)) {
    // Redirect to default page if user doesn't have required role
    next({ name: 'Suppliers' })
    return
  }
  
  next()
})

router.afterEach((to) => {
  document.title = to.path === '/login' ? 'Velocity Chain Login' : 'Suppliers'
})

export default router