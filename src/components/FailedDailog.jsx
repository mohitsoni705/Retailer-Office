import React from 'react'

const FailedDailog = ({setShowFailedDailog}) => {
  return (
       <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40">
          <div className="bg-white rounded-2xl shadow-lg p-6 w-80 text-center">
            <h2 className="text-xl font-semibold text-green-600 mb-4">❌ Failed!</h2>
            <p className="text-gray-700">Your form has not been submitted.</p>
            <button
              onClick={() => setShowFailedDailog(false)}
              className="mt-4 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg transition-colors duration-200"
            >
              OK
            </button>
          </div>
        </div>
  )
}

export default FailedDailog
