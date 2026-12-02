import {Component, inject, OnInit} from '@angular/core';
import {CommonModule} from '@angular/common';
import {FormsModule} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {EmployeeService} from '../employee.service';
import {AuthService} from '../auth.service';

@Component({
  standalone: true,
  imports: [CommonModule, FormsModule, RouterLink],
  selector: 'app-employees',
  styleUrl: './employees.css',
  templateUrl: './employees.html',
})
export class Employees implements OnInit{
  private service = inject(EmployeeService);
  private auth = inject(AuthService);
  private router = inject(Router);

  employees: any[] =[];
  search= '';

  ngOnInit() {
    console.log("Employee page loaded");
    this.loadEmployees();
  }
  loadEmployees(){
    console.log("calling employee API");
    this.service.getAll('').subscribe({
      next: data => {
        console.log("Employees:", data);
        this.employees = data;
        console.log("employee array after assignment", this.employees);
      },
      error: error => {console.error('Error loading employees', error);}
    });
  }

  searchEmployees(): void{
    if(!this.search.trim()){
      // this.employees = [];
      this.loadEmployees();
      return;
    }
    this.service.getAll(this.search.trim()).subscribe({
      next: (data) => {
        console.log(data);
        this.employees = data;},
      error: (err) => {
        console.error('Error searching employees', err);
      }
    });
  }
  clearSearch():void{
    this.search = '';
    this.loadEmployees();
  }

  deleteEmployee(id: number){
    if(confirm('Are you sure you want to delete this employee?')){
      this.service.delete(id).subscribe({
        next: () => {
          alert('Employee deleted successfully');
          this.loadEmployees();
        },
        error: (err) => {
          console.error(err);
          alert('Unable to delete employee');
        }
      });
    }
  }

  logout(){
    this.auth.logout();
    this.router.navigate(['/login']);
  }
}
