"use client"
import Link from "next/link"
import { useState, useEffect } from "react"

const renderingMethods = [
  {
    id: 'csr',
    title: 'Client-Side Rendering',
    description: 'Data is fetched and rendered in the browser after the initial page load',
    icon: '🖥️',
    path: '/csr',
    color: 'from-blue-500 to-cyan-500',
    features: ['Dynamic content', 'Interactive UIs', 'SEO challenges', 'Slower initial load']
  },
  {
    id: 'ssr',
    title: 'Server-Side Rendering',
    description: 'Pages are rendered on the server for each request',
    icon: '⚡',
    path: '/ssr',
    color: 'from-green-500 to-emerald-500',
    features: ['SEO friendly', 'Fast initial load', 'Server overhead', 'Fresh data']
  },
  {
    id: 'ssg',
    title: 'Static Site Generation',
    description: 'Pages are pre-rendered at build time',
    icon: '🚀',
    path: '/ssg',
    color: 'from-purple-500 to-violet-500',
    features: ['Lightning fast', 'CDN friendly', 'Build time data', 'Great for blogs']
  },
  {
    id: 'isr',
    title: 'Incremental Static Regeneration',
    description: 'Combines static generation with on-demand updates',
    icon: '🔄',
    path: '/isr',
    color: 'from-orange-500 to-red-500',
    features: ['Best of both worlds', 'Automatic updates', 'Scalable', 'Background regeneration']
  }
]

const apiEndpoints = [
  {
    title: 'Products API',
    description: 'Explore product catalog with filtering and search capabilities',
    path: '/products',
    icon: '📦',
    color: 'from-pink-500 to-rose-500',
    badge: 'CSR'
  },
  {
    title: 'Shopping Carts',
    description: 'Manage shopping cart data and user interactions',
    path: '/carts',
    icon: '🛒',
    color: 'from-indigo-500 to-blue-500',
    badge: 'CSR'
  },
  {
    title: 'User Management',
    description: 'Handle user profiles and authentication flows',
    path: '/users',
    icon: '👥',
    color: 'from-teal-500 to-cyan-500',
    badge: 'CSR'
  }
]

function FeatureCard({ method, index }) {
  const [isHovered, setIsHovered] = useState(false)
  
  return (
    <Link href={method.path}>
      <div 
        className={`group relative overflow-hidden rounded-2xl bg-gradient-to-br ${method.color} p-6 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-2xl cursor-pointer`}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        style={{
          animationDelay: `${index * 150}ms`
        }}
      >
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity duration-300"></div>
        
        <div className="relative z-10">
          <div className="flex items-start justify-between mb-4">
            <div className="text-4xl mb-2">{method.icon}</div>
            <div className="text-white/80 text-sm font-medium">
              {method.id.toUpperCase()}
            </div>
          </div>
          
          <h3 className="text-xl font-bold mb-2 group-hover:text-white transition-colors">
            {method.title}
          </h3>
          
          <p className="text-white/90 text-sm mb-4 line-clamp-2">
            {method.description}
          </p>
          
          <div className="space-y-2">
            {method.features.map((feature, idx) => (
              <div 
                key={idx}
                className={`flex items-center text-xs text-white/80 transform transition-all duration-300 ${
                  isHovered ? 'translate-x-2' : ''
                }`}
                style={{ transitionDelay: `${idx * 50}ms` }}
              >
                <div className="w-1.5 h-1.5 bg-white/60 rounded-full mr-2"></div>
                {feature}
              </div>
            ))}
          </div>
        </div>
        
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-white/10 rounded-full transform translate-x-16 translate-y-16 group-hover:scale-150 transition-transform duration-500"></div>
      </div>
    </Link>
  )
}

function APICard({ endpoint, index }) {
  return (
    <Link href={endpoint.path}>
      <div 
        className={`group relative overflow-hidden rounded-xl bg-gradient-to-br ${endpoint.color} p-5 text-white transform transition-all duration-300 hover:scale-105 hover:shadow-xl cursor-pointer`}
        style={{
          animationDelay: `${index * 100}ms`
        }}
      >
        <div className="absolute top-3 right-3">
          <span className="bg-white/20 text-xs px-2 py-1 rounded-full font-medium">
            {endpoint.badge}
          </span>
        </div>
        
        <div className="text-3xl mb-3">{endpoint.icon}</div>
        
        <h4 className="font-bold text-lg mb-2">{endpoint.title}</h4>
        
        <p className="text-white/90 text-sm">
          {endpoint.description}
        </p>
        
        <div className="absolute bottom-0 right-0 w-20 h-20 bg-white/10 rounded-full transform translate-x-10 translate-y-10 group-hover:scale-150 transition-transform duration-500"></div>
      </div>
    </Link>
  )
}

export default function HomePage() {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])
  
  if (!mounted) {
    return <div className="min-h-screen bg-gray-50"></div>
  }
  
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-100">
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-blue-600/10 to-purple-600/10"></div>
        <div className="relative max-w-7xl mx-auto px-6 py-16">
          <div className="text-center">
            <div className="inline-block animate-bounce">
              <div className="bg-gradient-to-r from-blue-600 to-purple-600 text-white px-4 py-2 rounded-full text-sm font-medium mb-6">
                🚀 Next.js Learning Platform
              </div>
            </div>
            
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-gray-900 via-blue-900 to-purple-900 bg-clip-text text-transparent mb-6 animate-fade-in">
              Master Next.js Rendering
            </h1>
            
            <p className="text-xl text-gray-600 max-w-3xl mx-auto mb-8 animate-fade-in-delay">
              Explore different rendering strategies and API integration patterns. 
              Learn the fundamentals of modern web development with hands-on examples.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 animate-fade-in-delay-2">
              <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-gray-700 shadow-sm">
                ⚡ Server-Side Rendering
              </div>
              <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-gray-700 shadow-sm">
                🚀 Static Generation
              </div>
              <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-gray-700 shadow-sm">
                🔄 Incremental Regeneration
              </div>
              <div className="bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-sm text-gray-700 shadow-sm">
                🖥️ Client-Side Rendering
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <div className="max-w-7xl mx-auto px-6 pb-16">
        {/* Rendering Methods Section */}
        <section className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Rendering Strategies
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Discover the power of different rendering approaches and when to use each one
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {renderingMethods.map((method, index) => (
              <FeatureCard key={method.id} method={method} index={index} />
            ))}
          </div>
        </section>
        
        {/* API Endpoints Section */}
        <section>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              API Integration Examples
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Practice with real API endpoints and learn data fetching patterns
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {apiEndpoints.map((endpoint, index) => (
              <APICard key={endpoint.path} endpoint={endpoint} index={index} />
            ))}
          </div>
        </section>
        
        {/* Stats Section */}
        <section className="mt-16">
          <div className="bg-white/50 backdrop-blur-sm rounded-2xl p-8 shadow-lg">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-blue-600 mb-2">4</div>
                <div className="text-gray-600">Rendering Methods</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-600 mb-2">3</div>
                <div className="text-gray-600">API Endpoints</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-600 mb-2">100%</div>
                <div className="text-gray-600">Hands-on Learning</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-orange-600 mb-2">∞</div>
                <div className="text-gray-600">Possibilities</div>
              </div>
            </div>
          </div>
        </section>
      </div>
      
      <style jsx>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        
        .animate-fade-in {
          animation: fade-in 0.8s ease-out;
        }
        
        .animate-fade-in-delay {
          animation: fade-in 0.8s ease-out 0.2s both;
        }
        
        .animate-fade-in-delay-2 {
          animation: fade-in 0.8s ease-out 0.4s both;
        }
        
        .line-clamp-2 {
          display: -webkit-box;
          -webkit-line-clamp: 2;
          -webkit-box-orient: vertical;
          overflow: hidden;
        }
      `}</style>
    </div>
  )
}