
        // Initialize health chart
        document.addEventListener('DOMContentLoaded', function() {
            const chartDom = document.getElementById('health-chart');
            if (chartDom) {
                const myChart = echarts.init(chartDom);
                const option = {
                    title: {
                        text: 'Pet Health Metrics',
                        textStyle: { color: '#8B4513' }
                    },
                    tooltip: {
                        trigger: 'axis'
                    },
                    legend: {
                        data: ['Buddy', 'Whiskers'],
                        textStyle: { color: '#8B4513' }
                    },
                    xAxis: {
                        type: 'category',
                        data: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                        axisLabel: { color: '#8B4513' }
                    },
                    yAxis: {
                        type: 'value',
                        axisLabel: { color: '#8B4513' }
                    },
                    series: [
                        {
                            name: 'Buddy',
                            type: 'line',
                            data: [85, 88, 92, 89, 94, 96],
                            itemStyle: { color: '#DAA520' },
                            smooth: true
                        },
                        {
                            name: 'Whiskers',
                            type: 'line',
                            data: [78, 82, 85, 88, 91, 94],
                            itemStyle: { color: '#9CAF88' },
                            smooth: true
                        }
                    ]
                };
                myChart.setOption(option);
            }

            // Appointment form submission
            document.getElementById('appointment-form').addEventListener('submit', function(e) {
                e.preventDefault();
                alert('Appointment request submitted! We will contact you within 24 hours to confirm your appointment.');
            });

            // Time slot selection
            document.querySelectorAll('.appointment-slot').forEach(slot => {
                slot.addEventListener('click', function() {
                    document.querySelectorAll('.appointment-slot').forEach(s => s.classList.remove('bg-amber-600', 'text-white'));
                    this.classList.add('bg-amber-600', 'text-white');
                });
            });
        });

        function showHealthDetails(petName) {
            alert(`Detailed health records for ${petName} will be displayed here. This includes complete vaccination history, medical records, and health notes.`);
        }

        function addVaccinationRecord() {
            alert('Vaccination record form will open here. You can add new vaccination dates and types for your pets.');
        }

        function addMedication() {
            alert('Medication addition form will open here. You can add new medications with dosage and frequency information.');
        }

        function markMedicationTaken(medicationType) {
            alert(`${medicationType} medication marked as taken! Next reminder will be set accordingly.`);
        }
    