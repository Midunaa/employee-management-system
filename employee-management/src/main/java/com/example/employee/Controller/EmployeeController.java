package com.example.employee.Controller;

import com.example.employee.Entity.Employee;
import com.example.employee.Service.EmployeeService;
import jakarta.validation.Valid;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/employee")
@CrossOrigin(origins = "http://localhost:4200")
public class EmployeeController {
    private final EmployeeService service;
    public EmployeeController(EmployeeService service){this.service = service;}

    @GetMapping
    public List<Employee> getEmployees(@RequestParam(required = false) String search){
        if(search == null || search.trim().isEmpty()){
            return service.getEmployees(search);
        }
        return service.getEmployees(search);
    }

    @GetMapping("/{id}")
    public Employee getEmployee(@PathVariable Long id){
        return service.getEmployee(id);
    }

    @PostMapping
    public Employee addEmployee(@Valid @RequestBody Employee employee){
        return service.addEmployee(employee);
    }

    @PutMapping("/{id}")
    public Employee updateEmployee(@PathVariable Long id, @Valid @RequestBody Employee employee){
        return service.updateEmployee(id, employee);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteEmlpoyee(@PathVariable Long id){
        service.deleteEMployee(id);
        return ResponseEntity.noContent().build();
    }
}
