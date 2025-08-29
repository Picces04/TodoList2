import { FontAwesomeIcon } from '@fortawesome/react-fontawesome'
import { faCheck, faTrash } from '@fortawesome/free-solid-svg-icons'

type Task = {
  text: string
  completed: boolean
}

type Props = {
  tasks: Task[]
  theme: string
  completeTask: (index: number) => void
  deleteTask: (index: number) => void
  deletingIndex: number | null // Nhận deletingIndex từ App
}

export default function TaskList({ tasks, theme, completeTask, deleteTask, deletingIndex }: Props) {
  return (
    <ul className="flex flex-col justify-center">
      {tasks.map((task, index) => (
        <li
          key={index}
          className={`${theme}-todo px-[15px] py-[5px] rounded-[99px] mb-2 flex items-center justify-between m-auto ${task.completed ? 'completed' : ''} ${deletingIndex === index ? 'fall' : ''}`}
        >
          <p>
            {task.text}
          </p>
          <div className="flex space-x-2 ml-3">
            {!task.completed ? (
              <button
                className={`${theme}-button rounded-[99px] w-[38px] h-[38px]`}
                onClick={() => completeTask(index)}
              >
                <FontAwesomeIcon icon={faCheck} className="text-black" />
              </button>
            ) : (
              <div className="flex items-center h-[38px]">
                <FontAwesomeIcon icon={faCheck} className="text-green-400" />
              </div>
            )}
            <button
              className={`${theme}-button rounded-[99px] w-[38px] h-[38px]`}
              onClick={() => deleteTask(index)}
            >
              <FontAwesomeIcon icon={faTrash} className="text-black" />
            </button>
          </div>
        </li>
      ))}
    </ul>
  )
}