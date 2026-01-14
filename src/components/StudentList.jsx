import listOfStudent from "../data/listOfStudent";
import Student from "./student";
import About from "./About";

import Container from "react-bootstrap/Container";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";

function StudentList() {
  return (
    <Container>
      <About />

      <Row>
        {listOfStudent.map((student) => (
          <Col key={student.id} md={3} className="mb-4">
            <Student student={student} />
          </Col>
        ))}
      </Row>
    </Container>
  );
}

export default StudentList;
