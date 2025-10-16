import { useState } from "react";

const SortableTable = () => {
  const data = [
    { name: "akki", department: "HR", salary: 30000 },
    { name: "keerthi", department: "IT", salary: 200000 },
    { name: "sravya", department: "Finance", salary: 300000 },
  ];

  const [rows, setRows] = useState(data);
  const [sort, setSort] = useState({ key: "", dir: "asc" });

  const sortData = (key) => {
    const dir = sort.key === key && sort.dir === "asc" ? "desc" : "asc";
    const sorted = [...rows].sort((a, b) =>
      a[key] > b[key] ? (dir === "asc" ? 1 : -1) : (dir === "asc" ? -1 : 1)
    );
    setRows(sorted);
    setSort({ key, dir });
  };

  return (
    <table style={{ borderCollapse: "collapse", width: "100%" }}>
      <thead>
        <tr>
          {["name", "department", "salary"].map((col) => (
            <th
              key={col}
              onClick={() => sortData(col)}
              style={{
                border: "1px solid black",
                padding: "8px",
                cursor: "pointer",
                background: "#91ae37ff",
              }}
            >
              {col.toUpperCase()}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {rows.map((r, i) => (
          <tr
            key={i}
            style={{
              background: i % 2 === 0 ? "#b92020ff" : "#ee4646ff",
            }}
          >
            <td style={{ border: "1px solid black", padding: "8px" }}>{r.name}</td>
            <td style={{ border: "1px solid black", padding: "8px" }}>{r.department}</td>
            <td style={{ border: "1px solid black", padding: "8px" }}>{r.salary}</td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default SortableTable;