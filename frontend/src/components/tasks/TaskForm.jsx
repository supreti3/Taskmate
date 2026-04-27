import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import Button from '../ui/Button';
import Input from '../ui/Input';
import Label from '../ui/Label';
import { Sparkles } from 'lucide-react';
import * as aiAPI from '../../api/ai';

const TaskForm = ({ task, onSubmit, onCancel, onImprove }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [completed, setCompleted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [improving, setImproving] = useState(false);

  useEffect(() => {
    if (task) {
      setTitle(task.title || '');
      setDescription(task.description || '');
      setCompleted(task.completed || false);
    }
  }, [task]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const taskData = { title, description, completed };
      if (task) {
        await onSubmit(task.id, taskData);
      } else {
        await onSubmit(taskData);
      }
      // Reset form if creating new task
      if (!task) {
        setTitle('');
        setDescription('');
        setCompleted(false);
      }
    } catch (err) {
      console.error('Form submission error:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleImprove = async () => {
    if (!description.trim()) {
      alert('Please enter a description first');
      return;
    }
    setImproving(true);
    try {
      const response = await aiAPI.improveTask(description);
      setDescription(response.improved_text);
      if (onImprove) {
        onImprove(response.improved_text);
      }
    } catch (err) {
      console.error('Improvement error:', err);
    } finally {
      setImproving(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      onSubmit={handleSubmit}
      className="space-y-4"
    >
      <div className="space-y-2">
        <Label htmlFor="title">Title *</Label>
        <Input
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
          placeholder="Enter task title"
        />
      </div>
      
      <div className="space-y-2">
        <div className="flex items-center justify-between">
          <Label htmlFor="description">Description</Label>
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={handleImprove}
            disabled={improving || !description.trim()}
            className="text-xs"
          >
            <Sparkles className="h-3 w-3 mr-1" />
            {improving ? 'Improving...' : 'Improve with AI'}
          </Button>
        </div>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows="4"
          className="flex w-full rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50"
          placeholder="Enter task description"
        />
      </div>
      
      {task && (
        <div className="flex items-center space-x-2">
          <input
            type="checkbox"
            id="completed"
            checked={completed}
            onChange={(e) => setCompleted(e.target.checked)}
            className="h-4 w-4 rounded border-gray-300"
          />
          <Label htmlFor="completed" className="cursor-pointer">
            Mark as completed
          </Label>
        </div>
      )}
      
      <div className="flex gap-2">
        <Button type="submit" disabled={loading} className="flex-1">
          {loading ? 'Saving...' : task ? 'Update Task' : 'Create Task'}
        </Button>
        {onCancel && (
          <Button type="button" variant="outline" onClick={onCancel}>
            Cancel
          </Button>
        )}
      </div>
    </motion.form>
  );
};

export default TaskForm;

