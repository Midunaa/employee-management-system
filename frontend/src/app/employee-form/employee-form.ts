import {Component, inject, OnInit} from '@angular/core';
import {FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import {ActivatedRoute, Router, RouterLink} from '@angular/router';
import {EmployeeService} from '../employee.service';
import {CommonModule} from '@angular/common';



@Component({
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink, CommonModule],
  selector: 'app-employee-form',
  styleUrl: './employee-form.css',
  templateUrl: './employee-form.html',
})
export class EmployeeForm implements OnInit{
  private fb=inject(FormBuilder);
  private service = inject(EmployeeService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  id: number | null = null;

  error ='';

  form = this.fb.nonNullable.group({
    name: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    department: ['', Validators.required],
    salary: ['', [Validators.required, Validators.min(1)]],
    experience: ['', [Validators.required, Validators.min(0)]]
  });

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');

    if(id){
      this.id = Number(id);
      this.service.getById(this.id).subscribe(employee => {
        this.form.patchValue(employee);
      });
    }
  }

  save(){
    // alert("Employee Added Successfully");
    if(this.form.invalid){
      this.form.markAllAsTouched();
      return;
    }
    const employee = this.form.getRawValue();

    const isUpdate=!!this.id
    const request = isUpdate
    ? this.service.update(<number>this.id, employee)
      : this.service.add(employee);

    request.subscribe({
      next: () => {
        alert(isUpdate? 'Employee updated successfully' : 'Employee added successfully');
        this.router.navigate(['/employees']);},
      error: error => {
        this.error = error.error?.message || `unable to ${isUpdate ? 'update' : 'add'} employee`;
      }
    });
  }
}
