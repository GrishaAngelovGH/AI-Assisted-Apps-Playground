"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu, X } from "lucide-react"

export default function Component() {
  const [isLeftColumnVisible, setIsLeftColumnVisible] = useState(true)

  const toggleLeftColumn = () => {
    setIsLeftColumnVisible(!isLeftColumnVisible)
  }

  return (
    <div className="h-screen flex">
      {/* Left Column */}
      <div
        className={`bg-blue-600 transition-all duration-300 ease-in-out ${
          isLeftColumnVisible ? "w-1/5 min-w-0" : "w-0 min-w-0"
        } overflow-hidden`}
      >
        <div className="p-4 h-full">
          <div className="text-white">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold">Sidebar</h2>
              <Button
                variant="ghost"
                size="sm"
                onClick={toggleLeftColumn}
                className="text-white hover:bg-blue-700 p-1 h-8 w-8"
              >
                <X className="h-4 w-4" />
              </Button>
            </div>
            <nav className="space-y-2">
              <a href="#" className="block py-2 px-3 rounded hover:bg-blue-700 transition-colors">
                Dashboard
              </a>
              <a href="#" className="block py-2 px-3 rounded hover:bg-blue-700 transition-colors">
                Projects
              </a>
              <a href="#" className="block py-2 px-3 rounded hover:bg-blue-700 transition-colors">
                Settings
              </a>
              <a href="#" className="block py-2 px-3 rounded hover:bg-blue-700 transition-colors">
                Profile
              </a>
            </nav>
          </div>
        </div>
      </div>

      {/* Floating toggle button when sidebar is hidden */}
      {!isLeftColumnVisible && (
        <Button
          variant="outline"
          size="sm"
          onClick={toggleLeftColumn}
          className="fixed top-4 left-4 z-10 bg-white shadow-md"
        >
          <Menu className="h-4 w-4" />
        </Button>
      )}

      {/* Right Column */}
      <div className="flex-1 bg-gray-50">
        {/* Header with title */}
        <header className="bg-white shadow-sm border-b p-4">
          <div className="flex items-center">
            <h1 className="text-xl font-semibold">Main Content Area</h1>
          </div>
        </header>

        {/* Main content */}
        <main className="p-6">
          <div className="max-w-4xl">
            <h2 className="text-2xl font-bold mb-4">Welcome to the Main Content</h2>
            <p className="text-gray-600 mb-6">
              This is the main content area that automatically adjusts its width when the sidebar is toggled. The left
              column can be hidden or shown with a smooth transition effect.
            </p>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-2">Card 1</h3>
                <p className="text-gray-600">
                  This content automatically expands to fill the available space when the sidebar is collapsed.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-2">Card 2</h3>
                <p className="text-gray-600">
                  The layout is fully responsive and works well on different screen sizes.
                </p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-2">Card 3</h3>
                <p className="text-gray-600">Try toggling the sidebar to see the smooth transition effect in action.</p>
              </div>
              <div className="bg-white p-6 rounded-lg shadow-sm border">
                <h3 className="text-lg font-semibold mb-2">Card 4</h3>
                <p className="text-gray-600">The blue sidebar contains navigation links with hover effects.</p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
