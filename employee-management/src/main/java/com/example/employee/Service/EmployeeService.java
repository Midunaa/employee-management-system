package com.example.employee.Service;

import com.example.employee.Entity.Employee;
import com.example.employee.Repository.EmployeeRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmployeeService {
    private final EmployeeRepository repository;

    public EmployeeService(EmployeeRepository repository){this.repository = repository;}

    public List<Employee> getEmployees(String search){
        if(search == null || search.isBlank()){
            return repository.findAll();
        }
        return repository.findByNameContainingIgnoreCaseOrDepartmentContainingIgnoreCase(
                search, search);
    }
    public Employee getEmployee(Long id){
        return repository.findById(id).orElseThrow(() -> new RuntimeException("Employee not found"));
    }

    public Employee addEmployee(Employee employee){
        return repository.save(employee);
    }

    public Employee updateEmployee(Long id, Employee employee){
        Employee exist = getEmployee(id);
        exist.setName(employee.getName());
        exist.setEmail(employee.getEmail());
        exist.setDepartment(employee.getDepartment());
        exist.setSalary(employee.getSalary());
        exist.setExperience(employee.getExperience());

        return repository.save(exist);
    }

    public void deleteEMployee(Long id){
        if(!repository.existsById(id)){
            throw new RuntimeException("Employee not found");
        }
        repository.deleteById(id);
    }
}
