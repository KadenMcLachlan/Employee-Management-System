class Employee {
  constructor(name, department) {
    this.name = name;
    this.department = department;
  }
  describe() {
    return `${this.name} works in the ${this.department} department.`;
  }
}
class Manager extends Employee {
  constructor(name, department, teamSize) {
    super(name, department);
    this.teamSize = teamSize;
  }
  describe() {
    return `${this.name} manages the ${this.department} department and has a team of ${this.teamSize} employees.`;
  }
}
class Company {
  constructor() {
    this.employees = [];
  }
  addEmployee(employee) {
    this.employees.push(employee);
  }
  listEmployees() {
    this.employees.forEach(function(employee) {
      console.log(employee.describe());
    });
  }
}
const employee1 = new Employee("Bob Smith", "Sales");
const employee2 = new Employee("Susan Johnson", "Marketing");
const employee3 = new Employee("Mike Brown", "Accounting");
const manager1 = new Manager("Emily Davis", "Sales", 5);
const manager2 = new Manager("Robert Wilson", "Marketing", 8);
const company = new Company();
company.addEmployee(employee1);
company.addEmployee(employee2);
company.addEmployee(employee3);
company.addEmployee(manager1);
company.addEmployee(manager2);

company.listEmployees();
