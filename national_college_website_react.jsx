import React from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin } from "lucide-react";

export default function NationalCollegeWebsite() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800">
      {/* Header */}
      <header className="bg-blue-900 text-white p-6 shadow-lg">
        <div className="max-w-6xl mx-auto flex justify-between items-center">
          <h1 className="text-2xl font-bold">National College</h1>
          <nav className="space-x-6 hidden md:block">
            <a href="#about" className="hover:underline">About</a>
            <a href="#courses" className="hover:underline">Courses</a>
            <a href="#faculty" className="hover:underline">Faculty</a>
            <a href="#contact" className="hover:underline">Contact</a>
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-blue-800 text-white py-20 text-center">
        <motion.h2 
          initial={{ opacity: 0, y: -20 }} 
          animate={{ opacity: 1, y: 0 }} 
          transition={{ duration: 0.6 }}
          className="text-4xl font-bold mb-4">
          Welcome to National College, Nadakkavu
        </motion.h2>
        <p className="text-lg mb-6">Empowering students through quality education and innovation.</p>
        <Button className="bg-white text-blue-900 rounded-2xl px-6 py-3">Apply Now</Button>
      </section>

      {/* About Section */}
      <section id="about" className="py-16 max-w-6xl mx-auto px-4">
        <h3 className="text-3xl font-semibold mb-6">About Us</h3>
        <p className="text-base leading-7">
          National College, located opposite English Church, Nadakkavu, Kozhikode – 673011, Kerala,
          is committed to academic excellence and holistic student development. Our institution
          provides a nurturing environment that fosters innovation, leadership, and social responsibility.
        </p>
      </section>

      {/* Courses Section */}
      <section id="courses" className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-semibold mb-10">Our Courses</h3>
          <div className="grid md:grid-cols-3 gap-6">
            {["B.A Programs", "B.Com Programs", "B.Sc Programs", "M.A Programs", "M.Com Programs", "Professional Certifications"].map((course, index) => (
              <Card key={index} className="rounded-2xl shadow-md">
                <CardContent className="p-6">
                  <h4 className="text-xl font-semibold">{course}</h4>
                  <p className="text-sm mt-2">Comprehensive curriculum designed for career excellence.</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Faculty Section */}
      <section id="faculty" className="py-16 max-w-6xl mx-auto px-4">
        <h3 className="text-3xl font-semibold mb-10">Our Faculty</h3>
        <div className="grid md:grid-cols-3 gap-6">
          {["Department of Arts", "Department of Commerce", "Department of Science"].map((dept, index) => (
            <Card key={index} className="rounded-2xl shadow-md">
              <CardContent className="p-6">
                <h4 className="text-xl font-semibold">{dept}</h4>
                <p className="text-sm mt-2">Experienced and dedicated faculty members.</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-16 bg-gray-100">
        <div className="max-w-6xl mx-auto px-4">
          <h3 className="text-3xl font-semibold mb-8">Contact Us</h3>
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="flex items-center gap-3 mb-4"><MapPin /> Opp English Church, Nadakkavu, Kozhikode - 673011, Kerala</p>
              <p className="flex items-center gap-3 mb-4"><Phone /> +91 XXXXX XXXXX</p>
              <p className="flex items-center gap-3 mb-4"><Mail /> info@nationalcollege.in</p>
            </div>
            <form className="space-y-4">
              <input type="text" placeholder="Your Name" className="w-full p-3 rounded-2xl border" />
              <input type="email" placeholder="Your Email" className="w-full p-3 rounded-2xl border" />
              <textarea placeholder="Your Message" className="w-full p-3 rounded-2xl border h-24"></textarea>
              <Button className="rounded-2xl px-6 py-3">Send Message</Button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-blue-900 text-white text-center p-6 mt-10">
        © {new Date().getFullYear()} National College, Nadakkavu. All Rights Reserved.
      </footer>
    </div>
  );
}
