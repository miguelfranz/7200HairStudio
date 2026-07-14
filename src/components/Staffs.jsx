import React from 'react'
import ChromaGrid from '../components/ChromaGrid'

const Staffs = () => {
  return (
    <section
      id="staffs"
      className="bg-black text-white py-28 overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Heading */}
        <div className="flex items-center justify-center gap-4 mb-16">
          <div className="flex-1 max-w-24 h-px bg-gray-600" />

          <h2
            style={{ fontFamily: "MyFont2" }}
            className="uppercase tracking-[0.25em] text-lg md:text-xl whitespace-nowrap"
          >
            Our Staffs
          </h2>

          <div className="flex-1 max-w-24 h-px bg-gray-600" />
        </div>

        <ChromaGrid />

    </div>
    </section>
  )
}

export default Staffs