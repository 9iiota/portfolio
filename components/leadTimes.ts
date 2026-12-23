// How long before or after the first positive bedside check the model flagged a stay.
// Three hours per bar, read from figures/lead_time_histogram.png in the capstone repo.
// Both outer bars also hold everything beyond the edge of the chart.
export const before = [
  260, 222, 190, 134, 98, 82, 72, 76, 64, 62, 58, 45, 37, 35, 34, 31, 24, 22, 22, 22, 10, 16, 18, 155,
];
export const after = [122, 228, 201, 493, 69, 156, 43, 60, 19, 31, 11, 16, 6, 11, 4, 71];
