"use client"

import { ExternalLink } from "lucide-react"

const profiles = [
  {
    name: "LeetCode",
    username: "neelgujarathi",
    stats: [
      { label: "Problems Solved", value: "100+" },
    ],
    url: "https://leetcode.com/neelgujarathi",
    color: "from-yellow-500 to-orange-500",
    bgColor: "bg-yellow-500/10",
    borderColor: "border-yellow-500/30",
    logo: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
        <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H20.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z" />
      </svg>
    ),
  },
  {
    name: "HackerRank",
    username: "neelgujarathi66",
    stats: [
      { label: "Badges", value: "silver" },
    ],
    url: "https://hackerrank.com/neelgujarathi66",
    color: "from-green-500 to-emerald-600",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
    logo: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
        <path d="M12 0c1.285 0 9.75 4.886 10.392 6 .645 1.115.645 10.885 0 12S13.287 24 12 24s-9.75-4.885-10.395-6c-.641-1.115-.641-10.885 0-12C2.25 4.886 10.715 0 12 0zm2.295 6.799c-.141 0-.258.115-.258.258v3.875H9.963V6.908h.701c.141 0 .254-.115.254-.258 0-.094-.049-.18-.123-.227L9.223 4.622c-.08-.051-.18-.051-.26 0L7.391 6.424c-.073.046-.123.131-.123.227 0 .143.115.258.258.258h.699v10.182h-.699c-.143 0-.258.115-.258.258 0 .094.049.18.123.228l1.572 1.801c.08.051.18.051.26 0l1.572-1.801c.073-.047.123-.131.123-.228 0-.143-.115-.258-.254-.258h-.701v-5.043h4.074v5.043h-.699c-.143 0-.258.115-.258.258 0 .094.047.18.123.228l1.57 1.801c.082.051.182.051.262 0l1.57-1.801c.074-.047.123-.131.123-.228 0-.143-.113-.258-.256-.258h-.701V6.908h.699c.143 0 .258-.115.258-.258 0-.094-.049-.18-.123-.227l-1.57-1.801c-.082-.051-.182-.051-.262 0l-1.57 1.801c-.074.046-.123.131-.123.227 0 .143.113.258.256.258h.699z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    username: "neelgujarathi",
    stats: [
      { label: "Repositories", value: "12" },
      { label: "Contributions", value: "800+" },
    ],
    url: "https://github.com/neelgujarathi",
    color: "from-gray-600 to-gray-800",
    bgColor: "bg-gray-500/10",
    borderColor: "border-gray-500/30",
    logo: (
      <svg viewBox="0 0 24 24" className="w-8 h-8" fill="currentColor">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
]

export function CodeProfilesSection() {
  return (
    <section id="profiles" className="relative py-24 bg-card/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Code Profiles</h2>
          <p className="text-muted-foreground text-lg">
            My competitive programming and coding journey
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
          {profiles.map((profile) => {
            const hoverShadows: Record<string, string> = {
              "LeetCode": "hover:shadow-[0_0_30px_rgba(250,204,21,0.2)]",
              "CodeChef": "hover:shadow-[0_0_30px_rgba(217,119,6,0.2)]",
              "Codeforces": "hover:shadow-[0_0_30px_rgba(59,130,246,0.2)]",
              "HackerRank": "hover:shadow-[0_0_30px_rgba(34,197,94,0.2)]",
              "GitHub": "hover:shadow-[0_0_30px_rgba(107,114,128,0.2)]",
              "GeeksforGeeks": "hover:shadow-[0_0_30px_rgba(22,163,74,0.2)]",
            }
            return (
            <a
              key={profile.name}
              href={profile.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`group relative bg-card border ${profile.borderColor} rounded-xl p-6 hover:scale-[1.03] ${hoverShadows[profile.name]} transition-all duration-300`}
            >
              {/* Gradient Overlay on Hover */}
              <div
                className={`absolute inset-0 bg-gradient-to-br ${profile.color} opacity-0 group-hover:opacity-5 rounded-xl transition-opacity`}
              />

              <div className="relative">
                {/* Header */}
                <div className="flex items-start justify-between mb-4">
                  <div className={`${profile.bgColor} p-3 rounded-xl text-foreground`}>
                    {profile.logo}
                  </div>
                  <ExternalLink className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                </div>

                {/* Title */}
                <h3 className="text-xl font-bold text-foreground mb-1">
                  {profile.name}
                </h3>
                <p className="text-muted-foreground text-sm mb-4">
                  @{profile.username}
                </p>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {profile.stats.map((stat) => (
                    <div key={stat.label} className="text-center">
                      <p className="text-lg font-bold text-foreground">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Badges */}
                <div className="flex flex-wrap gap-1.5">
                </div>
              </div>
            </a>
          )})}
        </div>
      </div>
    </section>
  )
}
