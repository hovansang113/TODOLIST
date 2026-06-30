package api.backend.todolist.service;
import org.springframework.stereotype.Service;
import api.backend.todolist.repository.ToDoRepository;
import api.backend.todolist.entity.ToDo;
import api.backend.todolist.exception.ResourceNotFoundException;
import api.backend.todolist.exception.InvalidRequestException;

import java.util.List;


@Service
public class ToDoService {
    private final ToDoRepository toDoRepository;

    public ToDoService(ToDoRepository toDoRepository) {
        this.toDoRepository = toDoRepository;
    }

    public List<ToDo> getAllToDos(){
        return toDoRepository.findAll();
    }

    public ToDo createToDo(ToDo toDo){
        if (toDo.getTitle() == null || toDo.getTitle().isBlank()) {
            throw new InvalidRequestException("Title không được để trống");
        }
        return toDoRepository.save(toDo);
    }

    public ToDo getToDoById(Long id){
        return toDoRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Todo với id " + id + " không tồn tại"));
    }

    public ToDo updateToDo(Long id, ToDo toDoDetails){
        ToDo toDo = getToDoById(id);
        if (toDoDetails.getTitle() == null || toDoDetails.getTitle().isBlank()) {
            throw new InvalidRequestException("Title không được để trống");
        }
        toDo.setTitle(toDoDetails.getTitle());
        toDo.setDescription(toDoDetails.getDescription());
        toDo.setCompleted(toDoDetails.isCompleted());
        return toDoRepository.save(toDo);
    }

    public void deleteToDo(Long id){
        if (!toDoRepository.existsById(id)) {
            throw new ResourceNotFoundException("Todo với id " + id + " không tồn tại");
        }
        toDoRepository.deleteById(id);
    }

    public ToDo toggleComplete(Long id) {
        ToDo toDo = getToDoById(id);
        toDo.setCompleted(!toDo.isCompleted());
        return toDoRepository.save(toDo);
    }


}
