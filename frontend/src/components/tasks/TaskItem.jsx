import { motion } from 'framer-motion';
import { Trash2, Edit, GripVertical } from 'lucide-react';
import { Draggable } from 'react-beautiful-dnd';
import Button from '../ui/Button';
import Checkbox from '../ui/Checkbox';
import { cn } from '../../lib/utils';

const TaskItem = ({ task, index, onToggle, onEdit, onDelete }) => {
  return (
    <Draggable draggableId={task.id.toString()} index={index}>
      {(provided, snapshot) => (
        <motion.div
          ref={provided.innerRef}
          {...provided.draggableProps}
          initial={{ opacity: 0, y: 20 }}
          animate={{ 
            opacity: 1, 
            y: 0,
            scale: snapshot.isDragging ? 1.05 : 1,
          }}
          exit={{ opacity: 0, x: -100 }}
          transition={{ duration: 0.2 }}
          className={cn(
            'group flex items-start gap-3 rounded-lg border bg-card p-4 shadow-sm transition-all',
            snapshot.isDragging && 'shadow-lg ring-2 ring-primary',
            task.completed && 'opacity-60'
          )}
        >
          <div {...provided.dragHandleProps} className="mt-1 cursor-grab active:cursor-grabbing">
            <GripVertical className="h-5 w-5 text-muted-foreground" />
          </div>
          
          <Checkbox
            checked={task.completed}
            onCheckedChange={() => onToggle(task)}
            className="mt-1"
          />
          
          <div className="flex-1 min-w-0">
            <h3
              className={cn(
                'font-medium text-foreground',
                task.completed && 'line-through text-muted-foreground'
              )}
            >
              {task.title}
            </h3>
            {task.description && (
              <p className="mt-1 text-sm text-muted-foreground line-clamp-2">
                {task.description}
              </p>
            )}
            <p className="mt-2 text-xs text-muted-foreground">
              {new Date(task.created_at).toLocaleDateString()}
            </p>
          </div>
          
          <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onEdit(task)}
            >
              <Edit className="h-4 w-4" />
            </Button>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => onDelete(task.id)}
            >
              <Trash2 className="h-4 w-4 text-destructive" />
            </Button>
          </div>
        </motion.div>
      )}
    </Draggable>
  );
};

export default TaskItem;

