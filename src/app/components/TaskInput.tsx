import React from 'react'

type Props = {
  theme: string,
  task: string,
  setTask: (value: string) => void,
  handleSubmit: () => void,
}

export default function TaskInput({ theme, task, setTask, handleSubmit }: Props) {
  return (
    <div className="flex w-full justify-center items-center mb-4">
      <input
        type="text"
        className={`w-[500px] ${theme}-input p-2 rounded-s-3xl text-[17px]`}
        placeholder='Ask a Task.'
        value={task}
        onChange={e => setTask(e.target.value)}
      />
      <button
        className={`${theme}-button text-[17px] max-w-[100px] text-black p-2 rounded-e-3xl `}
        onClick={handleSubmit}
      >
        I Got This!
      </button>
      <i className="fa-solid fa-check w-2.5 h-2.5"></i>
    </div>
  )
}