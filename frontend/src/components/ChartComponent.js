import { useState, useEffect, useRef } from "react";
import './ChartComponent.css';

import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
} from "chart.js";

import { Bar } from "react-chartjs-2";

import jsPDF from "jspdf";
import html2canvas from "html2canvas";
import autoTable from "jspdf-autotable";

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

function ChartComponent() {

    const [students, setStudents] = useState([]);
    const chartRef = useRef();

    // ✅ Fetch Students
    const fetchStudent = async () => {
        try {
            const response = await fetch("http://localhost:8080/api/student/search");

            if (response.ok) {
                const data = await response.json();

                if (Array.isArray(data)) {
                    setStudents(data);
                } else {
                    setStudents([data]);
                }
            }
        } catch (error) {
            console.log(error);
            alert("Server Error");
        }
    };

    useEffect(() => {
        fetchStudent();
    }, []);

    
    const total = students.length;
    const avgTamil =
        students.reduce((sum, s) => sum + Number(s.tmark), 0) / total;

    const avgEnglish =
        students.reduce((sum, s) => sum + Number(s.emark), 0) / total;

    const avgMaths =
        students.reduce((sum, s) => sum + Number(s.mmark), 0) / total;

    const avgScience =
        students.reduce((sum, s) => sum + Number(s.smark), 0) / total;

    const avgComputer =
        students.reduce((sum, s) => sum + Number(s.cmark), 0) / total;

    const data = {
        labels: ["Tamil", "English", "Maths", "Science", "Computer"],
        datasets: [
            {
                label: "Average Marks",
                data: [
                    avgTamil,
                    avgEnglish,
                    avgMaths,
                    avgScience,
                    avgComputer
                ],
                backgroundColor: [
                    "rgba(255,99,132,0.6)",
                    "rgba(54,162,235,0.6)",
                    "rgba(255,206,86,0.6)",
                    "rgba(75,192,192,0.6)",
                    "rgba(153,102,255,0.6)"
                ]
            }
        ]
    };

    const downloadPDF = async () => {

        const pdf = new jsPDF("p", "mm", "a4");

        pdf.setFontSize(18);
        pdf.text("Student Marks Full Report", 20, 20);

        pdf.setFontSize(12);
        pdf.text(`Tamil Average: ${avgTamil.toFixed(2)}`, 20, 35);
        pdf.text(`English Average: ${avgEnglish.toFixed(2)}`, 20, 42);
        pdf.text(`Maths Average: ${avgMaths.toFixed(2)}`, 20, 49);
        pdf.text(`Science Average: ${avgScience.toFixed(2)}`, 20, 56);
        pdf.text(`Computer Average: ${avgComputer.toFixed(2)}`, 20, 63);

        // 🔹 Capture Chart Image
        const canvas = await html2canvas(chartRef.current);
        const imgData = canvas.toDataURL("image/png");

        pdf.addImage(imgData, "PNG", 15, 75, 180, 90);

        // 🔹 Add New Page for Table
        pdf.addPage();

        pdf.setFontSize(16);
        pdf.text("Student Individual Details", 20, 20);

        const tableColumn = [
            "Reg No",
            "Name",
            "Email",
            "Tamil",
            "English",
            "Maths",
            "Science",
            "Computer"
        ];

        const tableRows = students.map(student => [
            student.reg,
            student.name,
            student.email,
            student.tmark,
            student.emark,
            student.mmark,
            student.smark,
            student.cmark
        ]);

        autoTable(pdf, {
            head: [tableColumn],
            body: tableRows,
            startY: 30,
            styles: { fontSize: 12}
        });

        pdf.save("Student_Full_Report.pdf");
    };

    return (
        <div className="bbody">
            <div ref={chartRef}>
                <div className="head">
                    <h2>Student Chart Details</h2>
                </div>

                <div className="ccchart">
                    <Bar data={data} />
                </div>
            </div>

            <div className="ccbutton">
                <button onClick={downloadPDF}>
                    Download Full Report PDF
                </button>
            </div>

        </div>
    );
}

export default ChartComponent;