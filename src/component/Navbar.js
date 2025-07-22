"use client"

import Link from "next/link"
import { Menu } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Sheet, SheetTrigger, SheetContent } from "@/components/ui/sheet"

export default function Navbar() {
  return (
    <nav className="w-full px-4 md:px-8 py-4 flex items-center justify-between shadow-md bg-white fixed top-0 z-50">
      {/* Logo */}
      <div className="text-xl font-bold text-black">
        <Link href="/">Developer Alamin</Link>
      </div>

      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-6">
        <Link href="#home" className="text-gray-700 hover:text-black transition">Home</Link>
        <Link href="#about" className="text-gray-700 hover:text-black transition">About</Link>
        <Link href="#service" className="text-gray-700 hover:text-black transition">Service</Link>
        <Link href="#work" className="text-gray-700 hover:text-black transition">Work</Link>
        <Button asChild>
          <Link href="#contact">Contact</Link>
        </Button>
      </div>

      {/* Mobile Menu */}
      <div className="md:hidden">
        <Sheet>
          <SheetTrigger asChild>
            <Button variant="ghost" size="icon">
              <Menu className="h-6 w-6" />
            </Button>
          </SheetTrigger>
          <SheetContent side="right" className="flex flex-col gap-6 p-20 ">
            <Link href="#home" className="text-lg text-gray-800 hover:text-black">Home</Link>
            <Link href="#about" className="text-lg text-gray-800 hover:text-black">About</Link>
            <Link href="#service" className="text-lg text-gray-800 hover:text-black">Service</Link>
            <Link href="#work" className="text-lg text-gray-800 hover:text-black">Work</Link>
            <Button asChild>
              <Link href="#contact">Contact</Link>
            </Button>
          </SheetContent>
        </Sheet>
      </div>
    </nav>
  )
}
