// models/Employee.js - Updated with debug info
const mongoose = require('mongoose');

console.log('Loading Employee model...');
console.log('Mongoose connection state:', mongoose.connection.readyState);

const employeeSchema = new mongoose.Schema({
    name: {
        type: String,
        required: [true, 'Name is required']
    },
    address: {
        type: String,
        required: [true, 'Address is required']
    },
    position: {
        type: String,
        required: [true, 'Position is required']
    },
    salary: {
        type: Number,
        required: [true, 'Salary is required']
    },
    updated_at: { 
        type: Date, 
        default: Date.now
    }
}, {
    timestamps: true // This adds createdAt and updatedAt automatically
});

// Debug middleware to see what's being saved
employeeSchema.pre('save', function(next) {
    console.log('=== SAVING EMPLOYEE ===');
    console.log('Name:', this.name);
    console.log('Address:', this.address);
    console.log('Position:', this.position);
    console.log('Salary:', this.salary);
    console.log('=======================');
    this.updated_at = Date.now();
    next();
});

// Debug middleware for updates
employeeSchema.pre('findOneAndUpdate', function(next) {
    console.log('=== UPDATING EMPLOYEE ===');
    console.log('Update data:', this.getUpdate());
    console.log('=========================');
    this.set({ updated_at: Date.now() });
    next();
});

// Prevent OverwriteModelError
let Employee;
try {
    // Try to get existing model first
    Employee = mongoose.model('Employee');
    console.log('Using existing Employee model');
} catch (error) {
    // Model doesn't exist, create it
    Employee = mongoose.model('Employee', employeeSchema);
    console.log('Created new Employee model');
}

console.log('Employee model ready. Type:', typeof Employee);
console.log('Employee.find available:', typeof Employee.find);

module.exports = Employee;