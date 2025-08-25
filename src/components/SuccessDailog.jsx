import React from 'react'

const SuccessDailog = ({setShowSuccessDialog}) => {
      return (
        <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-40 border-2 border-gray-800">
          <div className="bg-black rounded-2xl shadow-lg p-6 w-80 text-center">
            <h2 className="text-xl font-semibold text-green-600 mb-4">✅ Success!</h2>
            <p className="text-gray-700">Your form has been submitted successfully.</p>
            <button
              onClick={() => setShowSuccessDialog(false)}
              className="mt-4 bg-white text-black px-4 py-2 rounded-lg transition-colors duration-200"
            >
              OK
            </button>
          </div>
        </div>
  )
}

export default SuccessDailog
