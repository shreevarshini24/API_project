
import React, { useState } from 'react'
import { z } from 'zod'

function Contact() {

  const schema = z.object({
    username: z.string().min(3, "Must be at least 3 characters"),
    email: z.string().email("Enter valid email"),
    number: z.string().regex(/^[0-9]{10}$/, "Enter valid number")
  })

  const [users, setUsers] = useState([])
  const [errors, setErrors] = useState({})

  function handleSubmit(e) {
    e.preventDefault()

    const formData = {
      username: e.target.username.value,
      email: e.target.email.value,
      number: e.target.number.value
    }

    const result = schema.safeParse(formData)

    if (!result.success) {
      const errorMessages = {}

      result.error.issues.forEach((issue) => {
        errorMessages[issue.path[0]] = issue.message
      })

      setErrors(errorMessages)
      console.log("Validation failed:", result.error.issues)
      return
    }

    setErrors({})
    setUsers([...users, result.data])

    console.log("Submitted Successfully:", result.data)

    e.target.reset()
  }

  return (
    <div className="min-h-screen bg-[#e9e4d5] flex flex-col items-center py-12 px-4">

      <div className="bg-[#f8f5eb] p-8 rounded-2xl shadow-xl w-full max-w-md border border-[#c8c3a9]">

        <h2 className="text-3xl font-bold text-[#405747] text-center mb-2">
          Validation
        </h2>

        <p className="text-center text-[#887b66] mb-8">
          Form
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">

          <input
            type="text"
            name="username"
            placeholder="Enter your name"
            className="w-full bg-[#eeebdf] border border-[#c8c3a9] rounded-lg p-3 text-[#405747] placeholder-[#958d7b] outline-none focus:ring-2 focus:ring-[#8b9b76]"
          />
          <p className="text-[#b34f3e] text-sm">{errors.username}</p>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            className="w-full bg-[#eeebdf] border border-[#c8c3a9] rounded-lg p-3 text-[#405747] placeholder-[#958d7b] outline-none focus:ring-2 focus:ring-[#8b9b76]"
          />
          <p className="text-[#b34f3e] text-sm">{errors.email}</p>

          <input
            type="tel"
            name="number"
            placeholder="Enter your phone number"
            className="w-full bg-[#eeebdf] border border-[#c8c3a9] rounded-lg p-3 text-[#405747] placeholder-[#958d7b] outline-none focus:ring-2 focus:ring-[#8b9b76]"
          />
          <p className="text-[#b34f3e] text-sm">{errors.number}</p>

          <button
            type="submit"
            className="bg-[#b86b50] text-[#fff9ed] p-3 rounded-lg font-semibold hover:bg-[#96533e] transition duration-300"
          >
            Submit
          </button>

        </form>
      </div>

      <div className="bg-[#f8f5eb] p-6 rounded-2xl shadow-xl w-full max-w-4xl mt-10 border border-[#c8c3a9]">

        <h2 className="text-2xl font-bold text-[#405747] text-center mb-6">
          Submitted Details
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse text-center">

            <thead>
              <tr className="bg-[#405747] text-[#fff9ed]">
                <th className="p-3 border border-[#8b9b76]">Name</th>
                <th className="p-3 border border-[#8b9b76]">Email</th>
                <th className="p-3 border border-[#8b9b76]">Phone Number</th>
              </tr>
            </thead>

            <tbody>
              {users.map((user, index) => (
                <tr key={index} className="text-[#405747] hover:bg-[#e9e4d5]">
                  <td className="p-3 border border-[#c8c3a9]">{user.username}</td>
                  <td className="p-3 border border-[#c8c3a9]">{user.email}</td>
                  <td className="p-3 border border-[#c8c3a9]">{user.number}</td>
                </tr>
              ))}

              {users.length === 0 && (
                <tr>
                  <td colSpan="3" className="p-5 text-[#887b66]">
                    No data submitted yet
                  </td>
                </tr>
              )}

            </tbody>
          </table>
        </div>

      </div>

    </div>
  )
}

export default Contact
