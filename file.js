const fs = require('fs');

let data = fs.readFileSync('./employee.json', 'utf-8');
data = JSON.parse(data);

// Sort all employees based on their salary, from highest to lowest.
const salary = data.sort(function(a,b) {
    if(a.salary < b.salary) {
        return 1
    }
    else{
        return -1;
    } 
});

// Ignore employees who have fewer than 3 years of experience, as they are still in training.
const emp = salary.filter((x) => x.experience > 3);
console.log(emp);


// The summary list with calculated bonuses
const summary = emp.map((x) => {
    const annualBonus = x.salary * 0.10 * x.experience;

    return { name : x.name,
        department : x.department,
        annual : annualBonus,
    }
})
console.log(summary)

// total salary expenditure
const totalSalary = emp.reduce(function(acc, curr) {
    acc = acc + curr.salary;
    return acc;
}, 0)
console.log(totalSalary);