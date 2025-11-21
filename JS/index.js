// Our first initial object to be used as mentioned in the assignment rubric
        let employees = [
            { id: 1, name: "Alice Johnson", role: "Developer", score: 88 },
            { id: 2, name: "James Smith", role: "Designer", score: 73 },
            { id: 3, name: "Fatou Kamara", role: "Project Manager", score: 91 },
            { id: 4, name: "David Mwangi", role: "QA Engineer", score: 64 }
        ];
        let nextId = 5;
        let sortColumn = 'name';
        let sortAsc = true;
        let searchTerm = '';
        let selectedRole = 'All';

      // Paul recently made sure that this function was not having bugs
      //Paul's work
        function getUniqueRoles() {
            const roles = new Set(employees.map(e => e.role));
            return ['All', ...roles];
        }

        // This function filters and sorts the employees based on the current state
        function getFilteredAndSortedEmployees() {
            let filtered = employees.filter(e => {
                const nameOk = e.name.toLowerCase().includes(searchTerm.toLowerCase());
                const roleOk = selectedRole === 'All' || e.role === selectedRole;
                return nameOk && roleOk;
            });

            filtered.sort((a, b) => {
                let va = a[sortColumn], vb = b[sortColumn];
                if (sortColumn === 'score') { va = Number(va); vb = Number(vb); }
                else { va = va.toLowerCase(); vb = vb.toLowerCase(); }
                return (va < vb ? -1 : va > vb ? 1 : 0) * (sortAsc ? 1 : -1);
            });
            return filtered;
        }

        function getPerformanceClass(score) {
            if (score >= 85) return 'high';
            if (score >= 70) return 'medium';
            return 'low';
        }

        // This function is used to render the table as needed 
        function renderTable() {
            const table = document.createElement('table');
            const thead = document.createElement('thead');
            const tbody = document.createElement('tbody');

            // ---- HEADER ----
            const headerRow = document.createElement('tr');
            const headers = [
                { text: 'Name',   col: 'name' },
                { text: 'Role',   col: 'role' },
                { text: 'Score',  col: 'score'},
                { text: 'Actions', col: null }
            ];

            headers.forEach(h => {
                const th = document.createElement('th');
                th.textContent = h.text;

                // Only sortable columns get click handler + icon
                if (h.col) {
                    th.style.userSelect = 'none';

                    const icon = document.createElement('span');
                    icon.className = 'sort-icon';

                    // Determine which icon to show
                    if (sortColumn === h.col) {
                        icon.style.font = '5px';
                        icon.textContent = sortAsc ? '▲' : ' ▼';
                    } else {
                        icon.style.font = '5px';
                        icon.textContent = '▲ / ▼';
                    }
                    th.appendChild(icon);

                    th.addEventListener('click', () => {
                        if (sortColumn === h.col) {
                            sortAsc = !sortAsc;
                        } else {
                            sortColumn = h.col;
                            sortAsc = true;
                        }
                        renderDashboard();
                    });
                }
                headerRow.appendChild(th);
            });
            thead.appendChild(headerRow);
            table.appendChild(thead);

            // Filters by Employee's score 
            const data = getFilteredAndSortedEmployees();
            data.forEach(emp => {
                const tr = document.createElement('tr');
                tr.className = getPerformanceClass(emp.score);

                ['name','role','score'].forEach(key => {
                    const td = document.createElement('td');
                    td.textContent = emp[key];
                    tr.appendChild(td);
                });
                
                // This is the button for editing or making some updates to the table
                const tdAct = document.createElement('td');
                const editBtn = document.createElement('button');
                editBtn.textContent = 'Edit';
                editBtn.className = 'btn btn-edit';
                editBtn.onclick = () => openEditModal(emp);
                tdAct.appendChild(editBtn);

                // This is the button for deleting some updates to the table
                const delBtn = document.createElement('button');
                delBtn.textContent = 'Delete';
                delBtn.className = 'btn btn-danger';
                delBtn.onclick = () => deleteEmployee(emp.id);
                tdAct.appendChild(delBtn);

                tr.appendChild(tdAct);
                tbody.appendChild(tr);
            });

            table.appendChild(tbody);
            return table;
        }


        // This function is used to open a modal or dialog for the dashboard
        function openEditModal(emp) {
            const modal = document.getElementById('employee-modal');
            const title = document.getElementById('modal-title');
            const nameInput = document.getElementById('employee-name');
            const roleInput = document.getElementById('employee-role');
            const scoreInput = document.getElementById('employee-score');
            const errorDiv = document.getElementById('error-message');
            const form = document.getElementById('employee-form');

            title.textContent = 'Edit Employee';
            nameInput.value = emp.name;
            roleInput.value = emp.role;
            scoreInput.value = emp.score;
            nameInput.disabled = true; // Don't allow name changes when editing
            errorDiv.textContent = '';

            modal.style.display = 'flex';

            // Remove previous event listeners
            const newForm = form.cloneNode(true);
            form.parentNode.replaceChild(newForm, form);

            // Add new event listeners
            newForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const role = document.getElementById('employee-role').value.trim();
                const score = parseInt(document.getElementById('employee-score').value);
                const err = document.getElementById('error-message');
                
                if (!role) {
                    err.textContent = 'Role is required';
                    return;
                }
                if (isNaN(score) || score < 0 || score > 100) {
                    err.textContent = 'Score must be between 0 and 100';
                    return;
                }

                emp.role = role;
                emp.score = score;
                modal.style.display = 'none';
                renderDashboard();
            });

            document.getElementById('cancel-employee').onclick = () => {
                modal.style.display = 'none';
                nameInput.disabled = false;
            };
        }

        //This function is used to open up the Modal for adding new employees
        function openAddModal() {
            const modal = document.getElementById('employee-modal');
            const title = document.getElementById('modal-title');
            const nameInput = document.getElementById('employee-name');
            const roleInput = document.getElementById('employee-role');
            const scoreInput = document.getElementById('employee-score');
            const errorDiv = document.getElementById('error-message');
            const form = document.getElementById('employee-form');

            title.textContent = 'Add Employee';
            nameInput.value = '';
            roleInput.value = '';
            scoreInput.value = '';
            nameInput.disabled = false;
            errorDiv.textContent = '';

            modal.style.display = 'flex';

            // Remove previous event listeners
            const newForm = form.cloneNode(true);
            form.parentNode.replaceChild(newForm, form);

            // Add new event listeners
            newForm.addEventListener('submit', (e) => {
                e.preventDefault();
                const name = document.getElementById('employee-name').value.trim();
                const role = document.getElementById('employee-role').value.trim();
                const score = parseInt(document.getElementById('employee-score').value);
                const err = document.getElementById('error-message');
                
                if (!name || !role) {
                    err.textContent = 'Name and Role are required';
                    return;
                }
                if (isNaN(score) || score < 0 || score > 100) {
                    err.textContent = 'Score must be between 0 and 100';
                    return;
                }

                employees.push({id: nextId++, name, role, score});
                modal.style.display = 'none';
                renderDashboard();
            });

            document.getElementById('cancel-employee').onclick = () => {
                modal.style.display = 'none';
            };
        }

        // This function is used to delete an employee by id
        function deleteEmployee(id) {
            employees = employees.filter(e => e.id !== id);
            renderDashboard();
        }

        // This function contains the html div id used to render the dashboards
        function renderDashboard() {
            // Update search input
            const searchInput = document.getElementById('search');
            if (searchInput) {
                searchInput.value = searchTerm;
                searchInput.oninput = e => { 
                    searchTerm = e.target.value; 
                    renderDashboard(); 
                };
            }

            // Update role filter
            const roleFilter = document.getElementById('role-filter');
            if (roleFilter) {
                roleFilter.innerHTML = '';
                getUniqueRoles().forEach(r => {
                    const opt = document.createElement('option');
                    opt.value = r; 
                    opt.textContent = r;
                    if (r === selectedRole) opt.selected = true;
                    roleFilter.appendChild(opt);
                });
                roleFilter.onchange = e => { 
                    selectedRole = e.target.value; 
                    renderDashboard(); 
                };
            }

            // Update add button
            const addBtn = document.getElementById('add-employee-btn');
            if (addBtn) {
                addBtn.onclick = openAddModal;
            }

            // Update table
            const tableWrapper = document.getElementById('table-wrapper');
            if (tableWrapper) {
                tableWrapper.innerHTML = '';
                tableWrapper.appendChild(renderTable());
            }

            // Update summary
            updateSummary();
        }

        // Updated summary function to work with new HTML structure
        function updateSummary() {
            const filtered = getFilteredAndSortedEmployees();
            const totalEl = document.getElementById('total-employees');
            const avgEl = document.getElementById('average-score');
            const topEl = document.getElementById('top-performer');

            if (totalEl) totalEl.textContent = filtered.length;
            
            if (avgEl) {
                const avg = filtered.length ? 
                    (filtered.reduce((s,e) => s + e.score, 0) / filtered.length).toFixed(1) : 
                    '0';
                avgEl.textContent = avg;
            }
            
            if (topEl) {
                const top = filtered.length ? 
                    filtered.reduce((a,b) => a.score > b.score ? a : b) : 
                    null;
                topEl.textContent = top ? `${top.name} (${top.score})` : '-';
            }
        }

        // Initialize dashboard when page loads
        window.onload = function() {
            renderDashboard();
        };