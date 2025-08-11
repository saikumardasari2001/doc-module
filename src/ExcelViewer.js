import React, { useEffect, useState } from "react";
import * as XLSX from "xlsx";

export default function ExcelViewer({ id }) {
  const [data, setData] = useState([]);

  useEffect(() => {
    const fetchExcel = async () => {
      const res = await fetch(`http://localhost:8080/xlsx/${id}`);
      const arrayBuffer = await res.arrayBuffer();

      const workbook = XLSX.read(arrayBuffer, { type: "array" });
      const sheetName = workbook.SheetNames[0];
      const sheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(sheet, { header: 1 });
      setData(jsonData);
    };

    fetchExcel();
  }, [id]);

  return (
    <div style={{ overflowX: "auto" }}>
      <table border="1" cellPadding="5" style={{ borderCollapse: "collapse" }}>
        <tbody>
          {data.map((row, rowIndex) => (
            <tr key={rowIndex}>
              {row.map((cell, cellIndex) => (
                <td key={cellIndex}>{cell}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
