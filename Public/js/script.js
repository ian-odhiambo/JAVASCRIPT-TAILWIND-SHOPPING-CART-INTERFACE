 function clearAllItems() {
                if (items.length > 0) {
                    if (confirm('Are you sure you want to clear all items?')) {
                        items = [];
                        renderList();
                    }
                } else {
                    alert('Your list is already empty!');
                }
            }
            
            // javascript function that enables it 
            function saveList() {
                if (items.length === 0) {
                    alert('Your list is empty. Add some items before saving!');
                    return;
                }
                
                const listText = items.map((item, index) => `${index + 1}. ${item}`).join('\n');
                const blob = new Blob([listText], { type: 'text/plain' });
                const url = URL.createObjectURL(blob);
                const a = document.createElement('a');
                a.href = url;
                a.download = 'grocery-list.txt';
                document.body.appendChild(a);
                a.click();
                document.body.removeChild(a);
                URL.revokeObjectURL(url);
                
                alert('Your grocery list has been saved!');
            }
            
            // Events
            addButton.addEventListener('click', addItem);
            
            itemInput.addEventListener('keypress', function(e) {
                if (e.key === 'Enter') {
                    addItem();
                }
            });
            
            deleteButton.addEventListener('click', clearAllItems);
            
            saveButton.addEventListener('click', saveList);
            
            // Focus on input when page loads
            itemInput.focus();
        