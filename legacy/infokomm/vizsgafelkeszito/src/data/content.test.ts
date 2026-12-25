import { TASKS, TOPICS } from './index'
import { validateTasks } from './validate'

validateTasks(TASKS, TOPICS.map((t) => t.id))
