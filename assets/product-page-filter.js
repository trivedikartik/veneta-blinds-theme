document.addEventListener('DOMContentLoaded', function() {
  // Select filter buttons
  const filterButtons = document.querySelectorAll('.filter-btn');

  // Function to show/hide labels based on selected filter
  function filterVariants(filter) {
    const labels = document.querySelectorAll('label[data-material]');

    let firstVisibleLabelClicked = false; // Flag to track if first visible label is clicked

    labels.forEach((label, index) => {
      // If the filter matches, show the label, otherwise hide it
      if (filter === 'clear' || label.getAttribute('data-material') === filter) {
        label.style.display = 'block'; // Show the label

        // If the label is visible and not clicked yet, simulate a click on it
        if (!firstVisibleLabelClicked && label.style.display !== 'none') {
          label.click(); // Simulate a click on the first visible label after the filter is applied
          firstVisibleLabelClicked = true; // Ensure only the first visible label is clicked
        }
      } else {
        label.style.display = 'none'; // Hide the label
      }
    });
  }

  // Function to add active class to the selected filter button
  function setActiveFilter(button) {
    // Remove the active class from all filter buttons
    filterButtons.forEach(btn => btn.classList.remove('active'));
    
    // Add active class to the clicked filter button
    button.classList.add('active');
  }

  // Add event listener to each filter button
  filterButtons.forEach(button => {
    button.addEventListener('click', function() {
      const selectedFilter = this.getAttribute('data-filter');
      filterVariants(selectedFilter.toLowerCase().replace(' ', '-'));
      setActiveFilter(this); // Set the active class on clicked button
    });
  });

  // Set the default filter to 'blockout' when the page loads
  const defaultFilterButton = document.querySelector('.filter-btn[data-filter="blockout"]');
  if (defaultFilterButton) {
    filterVariants('blockout'); // Apply Blockout filter by default
    setActiveFilter(defaultFilterButton); // Set Blockout filter as active
  }
});
