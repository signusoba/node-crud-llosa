employeeController.save = async (req, res) => {
    try {
        console.log('=== DEBUG SAVE FUNCTION ===');
        console.log('Request body:', req.body);

        const employee = new Employee({
            name: req.body.name,
            address: req.body.address || '',
            position: req.body.position,
            salary: req.body.salary ? Number(req.body.salary) : 0, // ✅ force number
            updated_at: Date.now()
        });

        console.log('Employee object before save:', employee);

        await employee.save();
        console.log("✅ Successfully created an employee.");
        console.log('Final saved employee:', employee);
        console.log('==============================');

        res.redirect("/employees/show/" + employee._id);
    } catch (err) {
        console.error("Error in save:", err);
        if (err.name === 'ValidationError') {
            const validationErrors = Object.values(err.errors).map(error => error.message);
            return res.status(400).render("employee/create", { 
                errors: validationErrors,
                employee: req.body
            });
        }
        res.status(500).send("Internal server error: " + err.message);
    }
};
