import React from 'react'

const MyAcademic = () => {
  return (
    <section className="mb-20">
          <h2 className="text-3xl sm:text-4xl font-bold text-center text-slate-800 mb-12">
            Academics
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {/* Card 1 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300">
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                🎓
              </div>

              <h3 className="text-2xl font-semibold text-slate-800 mb-2">
                Bachelor Degree
              </h3>

              <p className="text-slate-600">
                B.Tech in Electronics & Communication
              </p>

              <p className="text-blue-600 font-medium mt-3">
                2019 - 2022
              </p>
            </div>

            <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300">
              <div className="w-14 h-14 rounded-full bg-blue-100 flex items-center justify-center mb-4">
                🎓
              </div>

              <h3 className="text-2xl font-semibold text-slate-800 mb-2">
                Diploma
              </h3>

              <p className="text-slate-600">
                Diploma in Electronics & TeleCommunication
              </p>

              <p className="text-blue-600 font-medium mt-3">
                2016 - 2019
              </p>
            </div>

            {/* Card 2 */}
            <div className="bg-white rounded-2xl shadow-lg p-8 hover:-translate-y-2 hover:shadow-2xl transition duration-300">
              <div className="w-14 h-14 rounded-full bg-green-100 flex items-center justify-center mb-4">
                📚
              </div>

              <h3 className="text-2xl font-semibold text-slate-800 mb-2">
                Higher Secondary
              </h3>

              <p className="text-slate-600">
                Science Stream
              </p>

              <p className="text-green-600 font-medium mt-3">
                Completed Successfully
              </p>
            </div>
          </div>
        </section>
  )
}

export default MyAcademic
