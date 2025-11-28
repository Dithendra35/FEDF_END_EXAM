export default function DepartmentPage() {
  const dept = {
    college: "KL University",
    department: "Computer Science & Engineering (CSE)",
    description: "The CSE department at KL University offers quality education in computing and technology.",
    faculty: ["Dr. Ramesh", "Dr. Kavitha", "Prof. Shankar", "Prof. Meena"],
    contact: {
      email: "cse@kluniversity.in",
      phone: "+91 9876543210"
    }
  };

  return (
    <div style={{ fontFamily: "Arial", padding: "25px" }}>
      <h1>{dept.college}</h1>
      <h2>{dept.department}</h2>
      <p>{dept.description}</p>

      <h3>Faculty:</h3>
      <ul>
        {dept.faculty.map((name, i) => <li key={i}>{name}</li>)}
      </ul>

      <h3>Contact:</h3>
      <p><b>Email: </b>{dept.contact.email}</p>
      <p><b>Phone: </b>{dept.contact.phone}</p>
    </div>
  );
}
