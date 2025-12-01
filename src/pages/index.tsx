import { motion } from "framer-motion";
import { Button } from "../components/common/button";
import { Link } from "react-router-dom";
import {
  Sparkles,
  CheckCircle,
  ArrowRight,
  Globe,
  Zap,
  Key,
  Layout,
  RefreshCw,
} from "lucide-react";

export default function Landing() {
  return (
    <div className="min-h-screen bg-white font-sans">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 bg-white/80 backdrop-blur-md z-50 border-b border-slate-100">
        <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-linear-to-br from-violet-600 to-indigo-600 flex items-center justify-center shadow-lg">
              <Sparkles className="w-6 h-6 text-white" />
            </div>
            <span className="text-xl font-bold bg-linear-to-r from-violet-600 to-indigo-600 bg-clip-text text-transparent">
              LazyProfile CMS
            </span>
          </div>
          <div className="flex items-center gap-4">
            <Link to={"AccessChallenge"}>
              <Button variant="ghost" className="hidden md:flex">
                Login
              </Button>
            </Link>
            <Link to={"AccessChallenge"}>
              <Button className="bg-slate-900 hover:bg-slate-800 text-white rounded-full px-6">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-50 text-violet-600 text-sm font-medium mb-6">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-violet-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-violet-500"></span>
              </span>
              Simple & Powerful
            </div>
            <h1 className="text-5xl md:text-7xl font-bold text-slate-900 leading-tight mb-6">
              Free Portfolio CMS <br />
              <span className="text-transparent bg-clip-text bg-linear-to-r from-violet-600 to-indigo-600">
                With API Access.
              </span>
            </h1>
            <p className="text-xl text-slate-600 mb-8 leading-relaxed max-w-lg">
              A simple CMS for your portfolio content. Manage your projects,
              skills, and experience in one place. Access everything via free
              REST API endpoints.
            </p>
            <div className="flex flex-wrap gap-4">
              <Link to={"AccessChallenge"}>
                <Button
                  size="lg"
                  className="h-14 px-8 bg-linear-to-r from-violet-600 to-indigo-600 text-white rounded-full shadow-lg shadow-violet-200 hover:shadow-xl hover:scale-105 transition-all text-lg"
                >
                  Start Building Free
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </Link>
              <Button
                size="lg"
                variant="outline"
                className="h-14 px-8 rounded-full text-lg border-2"
              >
                View Demo
              </Button>
            </div>
            <div className="mt-8 flex items-center gap-4 text-sm text-slate-500">
              <div className="flex -space-x-2">
                {[1, 2, 3, 4].map((i) => (
                  <div
                    key={i}
                    className={`w-8 h-8 rounded-full border-2 border-white bg-slate-${
                      i * 100 + 200
                    }`}
                  />
                ))}
              </div>
              <p>Joined by 1,000+ developers</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="relative"
          >
            <div className="absolute -inset-4 bg-linear-to-r from-violet-600 to-indigo-600 rounded-4xl blur-2xl opacity-20 animate-pulse" />
            <div className="relative bg-white rounded-3xl shadow-2xl border border-slate-100 overflow-hidden">
              <img
                src="https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?q=80&w=2564&auto=format&fit=crop"
                alt="Dashboard Preview"
                className="w-full h-auto object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-linear-to-t from-white via-white/50 to-transparent h-32" />
            </div>
            {/* Floating Cards */}
            <motion.div
              animate={{ y: [-10, 10, -10] }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
              className="absolute -right-8 top-1/4 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden md:block"
            >
              <div className="flex items-center gap-3">
                <div className="p-2 bg-green-100 rounded-lg text-green-600">
                  <CheckCircle className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-sm font-bold text-slate-900">
                    Content Published
                  </p>
                  <p className="text-xs text-slate-500">API Ready</p>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-24 bg-slate-50">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Dead simple workflow
            </h2>
            <p className="text-slate-600 text-lg">
              Manage your portfolio content and access it via API. That's all.
            </p>
          </div>

          <div className="grid md:grid-cols-4 gap-8">
            {[
              {
                icon: Layout,
                title: "1. Login",
                desc: "Sign in to your dashboard with a simple authentication flow.",
              },
              {
                icon: Sparkles,
                title: "2. Create Content",
                desc: "Add your projects, skills, experience, and personal info.",
              },
              {
                icon: Zap,
                title: "3. Publish",
                desc: "Hit publish and your content is instantly available via API.",
              },
              {
                icon: Key,
                title: "4. Get API Key",
                desc: "Copy your unique API key and integrate it into your app.",
              },
            ].map((step, i) => (
              <div
                key={i}
                className="bg-white p-8 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              >
                <div className="w-12 h-12 bg-violet-50 rounded-xl flex items-center justify-center text-violet-600 mb-6">
                  <step.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {step.title}
                </h3>
                <p className="text-slate-600">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">
              Free API. No limits.
            </h2>
            <p className="text-slate-600 text-lg">
              A straightforward CMS with free REST API access to all your
              content.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Globe,
                title: "REST API Endpoints",
                desc: "Clean, documented endpoints to fetch your content anywhere.",
              },
              {
                icon: RefreshCw,
                title: "Live Updates",
                desc: "Update your content anytime and changes reflect instantly in your API.",
              },
              {
                icon: Key,
                title: "API Key Auth",
                desc: "Secure your endpoints with simple API key authentication.",
              },
            ].map((feature, i) => (
              <div
                key={i}
                className="bg-slate-50 p-8 rounded-2xl border border-slate-200 hover:border-violet-200 transition-colors"
              >
                <div className="w-12 h-12 bg-violet-50 rounded-xl flex items-center justify-center text-violet-600 mb-6">
                  <feature.icon className="w-6 h-6" />
                </div>
                <h3 className="text-xl font-bold text-slate-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-slate-600">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 px-6">
        <div className="max-w-5xl mx-auto bg-slate-900 rounded-[3rem] overflow-hidden relative text-center py-20 px-6">
          <div className="absolute inset-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20" />
          <div className="absolute top-0 left-0 right-0 h-px bg-linear-to-r from-transparent via-white/20 to-transparent" />

          <div className="relative z-10">
            <h2 className="text-4xl md:text-5xl font-bold text-white mb-6">
              Stop building your own CMS
            </h2>
            <p className="text-slate-300 text-xl mb-10 max-w-2xl mx-auto">
              Focus on building your portfolio site. Let us handle the content
              management and API—completely free.
            </p>
            <Link to={"AccessChallenge"}>
              <Button
                size="lg"
                className="h-16 px-10 bg-violet-600 text-white hover:bg-violet-700 rounded-full text-lg font-bold shadow-xl hover:scale-105 transition-transform"
              >
                Get Started for Free
              </Button>
            </Link>
            <p className="mt-6 text-slate-500 text-sm">
              No credit card required • Free forever plan
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white py-12 border-t border-slate-100">
        <div className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-slate-900 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-slate-900">LazyProfile CMS</span>
          </div>
          <div className="flex gap-8 text-slate-600 text-sm">
            <a href="#" className="hover:text-violet-600">
              Features
            </a>
            <a href="#" className="hover:text-violet-600">
              Docs
            </a>
            <a href="#" className="hover:text-violet-600">
              API Reference
            </a>
            <a href="#" className="hover:text-violet-600">
              Contact
            </a>
          </div>
          <div className="text-slate-400 text-sm">© 2025 LazyProfile Inc.</div>
        </div>
      </footer>
    </div>
  );
}
